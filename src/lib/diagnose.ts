import { DISEASES, getDiseaseById } from "./diseases";
import type { DiagnosisResult, DiseaseInfo } from "./types";

/**
 * Mock diagnosis engine.
 *
 * Used as a deterministic fallback when no real vision API is configured.
 * Picks a disease based on a simple hash of the image bytes so the same image
 * always returns the same diagnosis.
 */

function hashBytes(bytes: Uint8Array): number {
  let h = 2166136261;
  const step = Math.max(1, Math.floor(bytes.length / 1024));
  for (let i = 0; i < bytes.length; i += step) {
    h ^= bytes[i];
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pseudoConfidence(seed: number, index: number): number {
  const x = Math.sin(seed * 9301 + index * 49297) * 233280;
  const frac = x - Math.floor(x);
  return Math.round((0.55 + frac * 0.4) * 100) / 100;
}

export function mockDiagnose(bytes: Uint8Array): DiagnosisResult {
  const seed = hashBytes(bytes);

  const candidates = DISEASES.filter((d) => d.category !== "healthy");
  const healthy = DISEASES.find((d) => d.category === "healthy")!;

  const isHealthy = seed % 7 === 0;
  let primary: DiseaseInfo;
  let primaryConfidence: number;
  let alternatives: Array<{ disease: DiseaseInfo; confidence: number }>;

  if (isHealthy) {
    primary = healthy;
    primaryConfidence = 0.82 + (seed % 13) / 100;
    alternatives = [];
  } else {
    const primaryIdx = seed % candidates.length;
    primary = candidates[primaryIdx];
    primaryConfidence = pseudoConfidence(seed, 0);

    const altIndices = new Set<number>();
    let cursor = (primaryIdx + 1) % candidates.length;
    while (altIndices.size < 2 && altIndices.size < candidates.length - 1) {
      if (cursor !== primaryIdx) altIndices.add(cursor);
      cursor = (cursor + 1 + (seed % 3)) % candidates.length;
    }
    alternatives = Array.from(altIndices).map((idx, i) => ({
      disease: candidates[idx],
      confidence: Math.min(
        primaryConfidence - 0.1 - i * 0.08,
        pseudoConfidence(seed, i + 1),
      ),
    }));
  }

  return {
    primary: { disease: primary, confidence: primaryConfidence },
    alternatives,
    diagnosedAt: new Date().toISOString(),
    imageHash: seed.toString(16),
    source: "mock",
  };
}

/**
 * Real diagnosis using OpenAI Vision (GPT-4o-mini).
 *
 * The model is asked to identify the most likely disease/pest from the
 * built-in catalogue and return JSON. We then resolve the IDs back to the
 * full DiseaseInfo records (so the user always gets the curated treatment
 * recommendations and not whatever the LLM hallucinates).
 */
export async function openaiDiagnose(
  bytes: Uint8Array,
  mime: string,
): Promise<DiagnosisResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY not set");

  const systemPrompt = buildCataloguePrompt();
  const b64 = Buffer.from(bytes).toString("base64");
  const dataUrl = `data:${mime};base64,${b64}`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      response_format: { type: "json_object" },
      temperature: 0.2,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: "Diagnose this plant photo." },
            { type: "image_url", image_url: { url: dataUrl } },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${errBody.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenAI response missing content");

  const parsed = JSON.parse(content) as ParsedDiagnosis;
  return buildResultFromParsed(parsed, bytes, "openai");
}

function clampConfidence(n: unknown): number {
  if (typeof n !== "number" || Number.isNaN(n)) return 0.7;
  return Math.max(0, Math.min(1, n));
}

function buildCataloguePrompt(): string {
  const catalogue = DISEASES.map((d) => ({
    id: d.id,
    name: d.name,
    category: d.category,
    affects: d.affectedPlants,
    description: d.description,
  }));

  return [
    "You are a plant pathology assistant.",
    "Given a photo of a plant (leaf, fruit, stem, or whole plant), identify the most likely pest, disease, or nutrient deficiency from the supplied catalogue.",
    "Reply ONLY with strict JSON matching:",
    "{",
    '  "primaryId": "<id from catalogue>",',
    '  "primaryConfidence": <number between 0 and 1>,',
    '  "alternatives": [{ "id": "<id>", "confidence": <0..1> }, ...],',
    '  "reasoning": "<short string, max 1 sentence>"',
    "}",
    "Pick from these IDs only. If the plant looks healthy, use id 'healthy'.",
    "Catalogue:",
    JSON.stringify(catalogue),
  ].join("\n");
}

interface ParsedDiagnosis {
  primaryId?: string;
  primaryConfidence?: number;
  alternatives?: Array<{ id?: string; confidence?: number }>;
}

function buildResultFromParsed(
  parsed: ParsedDiagnosis,
  bytes: Uint8Array,
  source: "openai" | "gemini",
): DiagnosisResult {
  const primary = getDiseaseById(parsed.primaryId ?? "");
  if (!primary) {
    throw new Error(
      `Model returned unknown disease id: ${parsed.primaryId ?? "<none>"}`,
    );
  }

  const alternatives = (parsed.alternatives ?? [])
    .map((a) => {
      const d = getDiseaseById(a.id ?? "");
      if (!d || d.id === primary.id) return null;
      return { disease: d, confidence: clampConfidence(a.confidence) };
    })
    .filter((x): x is { disease: DiseaseInfo; confidence: number } => !!x)
    .slice(0, 3);

  return {
    primary: {
      disease: primary,
      confidence: clampConfidence(parsed.primaryConfidence),
    },
    alternatives,
    diagnosedAt: new Date().toISOString(),
    imageHash: hashBytes(bytes).toString(16),
    source,
  };
}

/**
 * Real diagnosis using Google Gemini Vision (gemini-1.5-flash by default).
 *
 * Free tier offers 15 RPM / 1500 RPD on Gemini 1.5 Flash, no card required.
 * Get a key at https://aistudio.google.com/app/apikey.
 */
export async function geminiDiagnose(
  bytes: Uint8Array,
  mime: string,
): Promise<DiagnosisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not set");

  const model = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";
  const prompt = buildCataloguePrompt();
  const b64 = Buffer.from(bytes).toString("base64");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { text: "Diagnose this plant photo." },
            { inline_data: { mime_type: mime, data: b64 } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errBody.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("");
  if (!text) throw new Error("Gemini response missing text");

  const parsed = JSON.parse(text) as ParsedDiagnosis;
  return buildResultFromParsed(parsed, bytes, "gemini");
}

/**
 * Top-level entry point. Tries providers in order:
 *   1. Gemini (free tier) — when GEMINI_API_KEY is set
 *   2. OpenAI — when OPENAI_API_KEY is set
 *   3. Deterministic mock — always available
 *
 * If a real-AI call fails (network, quota, auth) the next provider is tried,
 * eventually falling back to the mock so the user never sees an error.
 */
export async function diagnose(
  bytes: Uint8Array,
  mime: string,
): Promise<DiagnosisResult> {
  if (process.env.GEMINI_API_KEY) {
    try {
      return await geminiDiagnose(bytes, mime);
    } catch (err) {
      console.error(
        "[diagnose] Gemini call failed, trying next provider:",
        err,
      );
    }
  }
  if (process.env.OPENAI_API_KEY) {
    try {
      return await openaiDiagnose(bytes, mime);
    } catch (err) {
      console.error(
        "[diagnose] OpenAI call failed, falling back to mock:",
        err,
      );
    }
  }
  return mockDiagnose(bytes);
}

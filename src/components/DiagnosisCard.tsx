"use client";

import { useState } from "react";
import type { DiagnosisResult, DiseaseInfo } from "@/lib/types";

interface Props {
  result: DiagnosisResult;
  imageDataUrl: string;
  onSaveLog: (note: string, treatment: string) => void;
}

const SEVERITY_COLOR: Record<string, string> = {
  mild: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  moderate: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  severe: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
};

const CATEGORY_LABEL: Record<string, string> = {
  pest: "Pest",
  disease: "Disease",
  deficiency: "Nutrient deficiency",
  healthy: "Healthy",
};

function ConfidenceBar({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  return (
    <div
      className="flex items-center gap-2"
      aria-label={`Confidence ${pct} percent`}
    >
      <div className="flex-1 h-2 bg-[var(--border)] rounded-full overflow-hidden">
        <div className="h-full bg-[var(--primary)]" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs tabular-nums text-[var(--muted)] w-10 text-right">
        {pct}%
      </span>
    </div>
  );
}

function DiseaseDetail({ disease }: { disease: DiseaseInfo }) {
  return (
    <div className="space-y-4 text-sm">
      <p className="text-[var(--muted)]">{disease.description}</p>

      {disease.symptoms.length > 0 && (
        <div>
          <h4 className="font-semibold mb-1">Symptoms</h4>
          <ul className="list-disc pl-5 space-y-1">
            {disease.symptoms.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <h4 className="font-semibold mb-1 text-emerald-700 dark:text-emerald-300">
            🌿 Organic treatment
          </h4>
          <ul className="list-disc pl-5 space-y-1">
            {disease.treatment.organic.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-blue-700 dark:text-blue-300">
            🧪 Chemical treatment
          </h4>
          <ul className="list-disc pl-5 space-y-1">
            {disease.treatment.chemical.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-1">Prevention</h4>
        <ul className="list-disc pl-5 space-y-1">
          {disease.treatment.prevention.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      {disease.affectedPlants.length > 0 && (
        <div className="text-xs text-[var(--muted)]">
          <span className="font-medium text-[var(--foreground)]">
            Susceptible plants:
          </span>{" "}
          {disease.affectedPlants.join(", ")}
        </div>
      )}
    </div>
  );
}

export function DiagnosisCard({ result, imageDataUrl, onSaveLog }: Props) {
  const { primary, alternatives } = result;
  const { disease, confidence } = primary;
  const [note, setNote] = useState("");
  const [treatment, setTreatment] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <div className="card p-6 space-y-6" data-testid="diagnosis-card">
      <div className="flex flex-col md:flex-row gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageDataUrl}
          alt="Diagnosed plant"
          className="w-full md:w-48 h-48 object-cover rounded-lg border border-[var(--border)]"
        />
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                SEVERITY_COLOR[disease.severity] ?? ""
              }`}
            >
              Severity: {disease.severity}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--border)]/60">
              {CATEGORY_LABEL[disease.category] ?? disease.category}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                result.source === "mock"
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
              }`}
            >
              {result.source === "gemini"
                ? "AI (Gemini)"
                : result.source === "openai"
                  ? "AI (OpenAI)"
                  : "Demo mode"}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{disease.name}</h2>
            {disease.scientificName && (
              <p className="text-sm italic text-[var(--muted)]">
                {disease.scientificName}
              </p>
            )}
          </div>
          <div>
            <p className="text-xs text-[var(--muted)] mb-1">Confidence</p>
            <ConfidenceBar value={confidence} />
          </div>
        </div>
      </div>

      <DiseaseDetail disease={disease} />

      {alternatives.length > 0 && (
        <details className="border-t border-[var(--border)] pt-4">
          <summary className="cursor-pointer font-semibold text-sm">
            Other possibilities ({alternatives.length})
          </summary>
          <div className="mt-3 space-y-3">
            {alternatives.map((alt) => (
              <div
                key={alt.disease.id}
                className="p-3 rounded-lg border border-[var(--border)]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{alt.disease.name}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {CATEGORY_LABEL[alt.disease.category]}
                    </p>
                  </div>
                  <div className="w-32">
                    <ConfidenceBar value={alt.confidence} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </details>
      )}

      <div className="border-t border-[var(--border)] pt-4 space-y-3">
        <h3 className="font-semibold">📝 Save to care log</h3>
        <input
          type="text"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          placeholder="Treatment applied or planned…"
          className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-transparent"
        />
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Notes (plant condition, location, etc.)…"
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-transparent"
        />
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            onSaveLog(note, treatment);
            setSaved(true);
            setNote("");
            setTreatment("");
          }}
        >
          {saved ? "✓ Saved — save again" : "Save to log"}
        </button>
      </div>
    </div>
  );
}

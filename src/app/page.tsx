"use client";

import { useState } from "react";
import { UploadForm } from "@/components/UploadForm";
import { DiagnosisCard } from "@/components/DiagnosisCard";
import { addCareLog } from "@/lib/storage";
import type { DiagnosisResult } from "@/lib/types";

export default function HomePage() {
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <section className="text-center space-y-3 pt-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
          Diagnose Plant Pests &amp; Diseases
        </h1>
        <p className="text-[var(--muted)] max-w-2xl mx-auto text-balance">
          Upload a photo of a leaf or fruit and get likely pests, diseases, or
          deficiencies — with organic and chemical treatment suggestions.
        </p>
      </section>

      <UploadForm
        onResult={(r, img) => {
          setResult(r);
          setImageDataUrl(img);
          setError(null);
        }}
        onError={(msg) => {
          setError(msg);
        }}
      />

      {error && (
        <div className="card p-4 border-rose-300 text-rose-800 dark:text-rose-200">
          ⚠️ {error}
        </div>
      )}

      {result && imageDataUrl && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Diagnosis</h2>
          <DiagnosisCard
            result={result}
            imageDataUrl={imageDataUrl}
            onSaveLog={(note, treatment) => {
              addCareLog({
                id:
                  typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random()}`,
                plantName: result.primary.disease.affectedPlants[0] ?? "Plant",
                imageDataUrl,
                diagnosisId: result.primary.disease.id,
                diseaseName: result.primary.disease.name,
                notes: note,
                treatmentApplied: treatment,
                createdAt: new Date().toISOString(),
              });
            }}
          />
        </section>
      )}

      {!result && (
        <section className="grid md:grid-cols-3 gap-4">
          <FeatureCard
            icon="📷"
            title="Upload a photo"
            desc="Snap a leaf or fruit photo straight from camera or gallery."
          />
          <FeatureCard
            icon="🔍"
            title="Quick diagnosis"
            desc="Get likely pests/diseases with confidence scores and alternatives."
          />
          <FeatureCard
            icon="🌿"
            title="Treatment advice"
            desc="Organic and chemical treatment options plus prevention tips."
          />
        </section>
      )}
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="card p-5">
      <div className="text-3xl mb-2" aria-hidden>
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-[var(--muted)]">{desc}</p>
    </div>
  );
}

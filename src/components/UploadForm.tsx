"use client";

import { useCallback, useRef, useState } from "react";
import type { DiagnosisResult } from "@/lib/types";

interface Props {
  onResult: (result: DiagnosisResult, imageDataUrl: string) => void;
  onError: (msg: string) => void;
}

export function UploadForm({ onResult, onError }: Props) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (selected: File | null | undefined) => {
      if (!selected) return;
      if (!selected.type.startsWith("image/")) {
        onError("File must be an image (JPG / PNG / WebP).");
        return;
      }
      if (selected.size > 8 * 1024 * 1024) {
        onError("Image must be 8 MB or smaller.");
        return;
      }
      setFile(selected);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
    },
    [onError],
  );

  const onSubmit = useCallback(async () => {
    if (!file || !preview) return;
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const res = await fetch("/api/diagnose", { method: "POST", body: fd });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as DiagnosisResult;
      onResult(data, preview);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Diagnosis failed");
    } finally {
      setLoading(false);
    }
  }, [file, preview, onResult, onError]);

  return (
    <div className="card p-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          dragOver
            ? "border-[var(--primary)] bg-[var(--primary)]/5"
            : "border-[var(--border)] hover:border-[var(--primary)]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
          data-testid="file-input"
        />
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="Plant preview"
            className="mx-auto max-h-72 rounded-lg object-contain"
          />
        ) : (
          <div className="space-y-2">
            <div className="text-5xl" aria-hidden>
              🌿
            </div>
            <p className="font-medium">
              Click or drag a leaf/fruit photo here
            </p>
            <p className="text-sm text-[var(--muted)]">
              JPG, PNG, or WebP — up to 8 MB
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button
          type="button"
          className="btn-primary"
          onClick={onSubmit}
          disabled={!file || loading}
          data-testid="diagnose-btn"
        >
          {loading ? "Diagnosing…" : "Diagnose Plant"}
        </button>
        {preview && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setPreview(null);
              setFile(null);
              if (inputRef.current) inputRef.current.value = "";
            }}
            disabled={loading}
          >
            Replace Photo
          </button>
        )}
      </div>
    </div>
  );
}

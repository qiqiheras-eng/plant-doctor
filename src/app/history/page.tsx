"use client";

import { useEffect, useState } from "react";
import { deleteCareLog, getCareLog, clearCareLog } from "@/lib/storage";
import type { CareLogEntry } from "@/lib/types";

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function HistoryPage() {
  const [entries, setEntries] = useState<CareLogEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setEntries(getCareLog());
    setLoaded(true);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Plant care log</h1>
          <p className="text-sm text-[var(--muted)]">
            Diagnosis and care history saved locally in your browser.
          </p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              if (confirm("Delete all care log entries?")) {
                clearCareLog();
                setEntries([]);
              }
            }}
          >
            Clear all
          </button>
        )}
      </div>

      {loaded && entries.length === 0 && (
        <div className="card p-10 text-center text-[var(--muted)]">
          <div className="text-5xl mb-3" aria-hidden>
            🌱
          </div>
          <p className="font-medium text-[var(--foreground)]">
            No care log entries yet
          </p>
          <p className="text-sm mt-1">
            Diagnose a plant on the home page, then save the result to your log.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {entries.map((e) => (
          <div key={e.id} className="card p-4 flex gap-4">
            {e.imageDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={e.imageDataUrl}
                alt={e.diseaseName ?? e.plantName}
                className="w-24 h-24 object-cover rounded-lg border border-[var(--border)]"
              />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold truncate">
                    {e.diseaseName ?? "Diagnosis"}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {fmtDate(e.createdAt)} · {e.plantName}
                  </p>
                </div>
                <button
                  type="button"
                  className="text-xs text-rose-600 hover:underline"
                  onClick={() => setEntries(deleteCareLog(e.id))}
                >
                  Delete
                </button>
              </div>
              {e.treatmentApplied && (
                <p className="text-sm mt-2">
                  <span className="font-medium">Treatment:</span>{" "}
                  {e.treatmentApplied}
                </p>
              )}
              {e.notes && (
                <p className="text-sm text-[var(--muted)] mt-1">{e.notes}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

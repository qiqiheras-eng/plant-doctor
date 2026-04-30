import type { CareLogEntry } from "./types";

const KEY = "plant-doctor:care-log:v1";

export function getCareLog(): CareLogEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CareLogEntry[]) : [];
  } catch {
    return [];
  }
}

export function addCareLog(entry: CareLogEntry): CareLogEntry[] {
  const current = getCareLog();
  const next = [entry, ...current].slice(0, 100);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function deleteCareLog(id: string): CareLogEntry[] {
  const current = getCareLog();
  const next = current.filter((e) => e.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearCareLog() {
  window.localStorage.removeItem(KEY);
}

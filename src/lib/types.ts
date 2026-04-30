export type Severity = "mild" | "moderate" | "severe";

export interface Treatment {
  organic: string[];
  chemical: string[];
  prevention: string[];
}

export interface DiseaseInfo {
  id: string;
  name: string;
  scientificName?: string;
  category: "pest" | "disease" | "deficiency" | "healthy";
  description: string;
  symptoms: string[];
  affectedPlants: string[];
  severity: Severity;
  treatment: Treatment;
}

export interface DiagnosisResult {
  primary: {
    disease: DiseaseInfo;
    confidence: number;
  };
  alternatives: Array<{
    disease: DiseaseInfo;
    confidence: number;
  }>;
  diagnosedAt: string;
  imageHash: string;
  source: "openai" | "gemini" | "mock";
}

export interface CareLogEntry {
  id: string;
  plantName: string;
  imageDataUrl?: string;
  diagnosisId?: string;
  diseaseName?: string;
  notes: string;
  treatmentApplied?: string;
  createdAt: string;
}

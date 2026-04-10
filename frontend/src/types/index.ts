export type AgeGroup = "0-2" | "3-5" | "5-8";
export type Language = "en" | "zh" | "fa";
export type Mode = "ollama" | "api";

export interface ExplainRequest {
  question: string;
  age_group: AgeGroup;
  language: Language;
  mode: Mode;
}

export interface ExplainResponse {
  explanation: string;
  question: string;
  age_group: AgeGroup;
  language: Language;
  mode: Mode;
}

export type MatchLevel = "Low" | "Moderate" | "Strong" | "Excellent";

export interface AnalysisResult {
  /** 0–100 estimated match score */
  score: number;
  matchLevel: MatchLevel;
  strengths: string[];
  missingKeywords: string[];
  improvements: string[];
  rewrittenSummary: string;
}

export interface AnalyzeErrorResponse {
  error: string;
}

export type AnalyzeResponse = AnalysisResult | AnalyzeErrorResponse;

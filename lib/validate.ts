import type { AnalysisResult, MatchLevel } from "@/types/analysis";
import { matchLevelFromScore } from "@/utils/format";

const MATCH_LEVELS: MatchLevel[] = ["Low", "Moderate", "Strong", "Excellent"];

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
    .filter((item) => item.length > 0);
}

/**
 * Validate and normalize the raw model output into a safe {@link AnalysisResult}.
 * Throws if the payload is not a usable object.
 */
export function parseAnalysis(raw: string): AnalysisResult {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error("Model did not return valid JSON.");
  }

  if (typeof data !== "object" || data === null) {
    throw new Error("Model returned an unexpected response.");
  }

  const obj = data as Record<string, unknown>;

  const rawScore = Number(obj.score);
  const score = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 0;

  const matchLevel: MatchLevel = MATCH_LEVELS.includes(obj.matchLevel as MatchLevel)
    ? (obj.matchLevel as MatchLevel)
    : matchLevelFromScore(score);

  const rewrittenSummary =
    typeof obj.rewrittenSummary === "string" ? obj.rewrittenSummary.trim() : "";

  return {
    score,
    matchLevel,
    strengths: toStringArray(obj.strengths),
    missingKeywords: toStringArray(obj.missingKeywords),
    improvements: toStringArray(obj.improvements),
    rewrittenSummary,
  };
}

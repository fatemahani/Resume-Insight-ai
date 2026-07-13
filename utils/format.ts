import type { MatchLevel } from "@/types/analysis";

/** Human-readable file size, e.g. 1536 -> "1.5 KB". */
export function formatBytes(bytes: number): string {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

/** Derive a qualitative match level from a 0–100 score (fallback if the model omits it). */
export function matchLevelFromScore(score: number): MatchLevel {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Strong";
  if (score >= 50) return "Moderate";
  return "Low";
}

/**
 * Palette-only classes for the progress bar / badge, keyed by match level.
 * The design is limited to #000C22, #818CF8, #8AFFF5, #F5F5F5 with no gradients,
 * so levels are distinguished by the two accents plus neutral white.
 */
export function matchLevelStyles(level: MatchLevel): {
  bar: string;
  text: string;
  badge: string;
} {
  switch (level) {
    case "Excellent":
      return {
        bar: "bg-[#8AFFF5]",
        text: "text-[#8AFFF5]",
        badge: "border-[#8AFFF5]/30 bg-[#8AFFF5]/10 text-[#8AFFF5]",
      };
    case "Strong":
      return {
        bar: "bg-[#818CF8]",
        text: "text-[#818CF8]",
        badge: "border-[#818CF8]/30 bg-[#818CF8]/10 text-[#818CF8]",
      };
    case "Moderate":
      return {
        bar: "bg-[#8AFFF5]",
        text: "text-[#8AFFF5]",
        badge: "border-[#8AFFF5]/30 bg-[#8AFFF5]/10 text-[#8AFFF5]",
      };
    default:
      return {
        bar: "bg-[#F5F5F5]/60",
        text: "text-[#F5F5F5]/70",
        badge: "border-[#F5F5F5]/25 bg-[#F5F5F5]/10 text-[#F5F5F5]/80",
      };
  }
}

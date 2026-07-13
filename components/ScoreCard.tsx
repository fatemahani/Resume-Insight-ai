import type { MatchLevel } from "@/types/analysis";
import { matchLevelStyles } from "@/utils/format";

interface ScoreCardProps {
  score: number;
  matchLevel: MatchLevel;
}

export default function ScoreCard({ score, matchLevel }: ScoreCardProps) {
  const styles = matchLevelStyles(matchLevel);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.04] p-8 backdrop-blur-xl">
      <div className="relative">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#F5F5F5]/50">
          Estimated Match Score
        </p>

        <div className="mt-4 flex items-end gap-4">
          <span className="text-7xl font-bold leading-none tracking-tight text-[#F5F5F5]">
            {score}
            <span className="text-3xl">%</span>
          </span>
          <span
            className={`mb-2 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-xl ${styles.badge}`}
          >
            {matchLevel} match
          </span>
        </div>

        <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-[#F5F5F5]/10">
          <div
            className={`h-full rounded-full transition-[width] duration-1000 ease-out ${styles.bar}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
}

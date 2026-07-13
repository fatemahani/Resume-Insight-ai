import type { AnalysisResult } from "@/types/analysis";
import ImprovementsSection from "@/components/ImprovementsSection";
import KeywordsSection from "@/components/KeywordsSection";
import ScoreCard from "@/components/ScoreCard";
import StrengthsSection from "@/components/StrengthsSection";
import SummaryCard from "@/components/SummaryCard";

export default function Dashboard({ result }: { result: AnalysisResult }) {
  return (
    <div className="space-y-10">
      <ScoreCard score={result.score} matchLevel={result.matchLevel} />
      <StrengthsSection strengths={result.strengths} />
      <KeywordsSection keywords={result.missingKeywords} />
      <ImprovementsSection improvements={result.improvements} />
      <SummaryCard summary={result.rewrittenSummary} />
    </div>
  );
}

import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function StrengthsSection({ strengths }: { strengths: string[] }) {
  if (strengths.length === 0) return null;

  return (
    <section>
      <SectionHeading title="Resume Strengths" subtitle="What's working in your favor" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {strengths.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.03] p-5 backdrop-blur-xl transition hover:border-[#8AFFF5]/30 hover:bg-[#F5F5F5]/[0.05]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8AFFF5]" />
            <p className="text-sm leading-6 text-[#F5F5F5]/90">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

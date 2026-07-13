import SectionHeading from "@/components/SectionHeading";

export default function KeywordsSection({ keywords }: { keywords: string[] }) {
  if (keywords.length === 0) return null;

  return (
    <section>
      <SectionHeading
        title="Missing Keywords"
        subtitle="Skills from the job description to weave into your resume"
      />
      <div className="mt-4 flex flex-wrap gap-2.5">
        {keywords.map((keyword, i) => (
          <span
            key={i}
            className="rounded-full border border-[#8AFFF5]/30 bg-[#8AFFF5]/10 px-3.5 py-1.5 text-sm font-medium text-[#8AFFF5] backdrop-blur-xl transition hover:bg-[#8AFFF5]/20"
          >
            {keyword}
          </span>
        ))}
      </div>
    </section>
  );
}

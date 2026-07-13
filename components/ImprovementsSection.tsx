import SectionHeading from "@/components/SectionHeading";

export default function ImprovementsSection({ improvements }: { improvements: string[] }) {
  if (improvements.length === 0) return null;

  return (
    <section>
      <SectionHeading
        title="Recommended Improvements"
        subtitle="Prioritized changes to raise your match"
      />
      <ol className="mt-4 space-y-3">
        {improvements.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-4 rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.03] p-5 backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#818CF8] text-sm font-semibold text-[#000C22]">
              {i + 1}
            </span>
            <p className="pt-1 text-sm leading-6 text-[#F5F5F5]/90">{item}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

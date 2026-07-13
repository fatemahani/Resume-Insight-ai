"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";

export default function SummaryCard({ summary }: { summary: string }) {
  const [copied, setCopied] = useState(false);

  if (!summary) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <section>
      <SectionHeading
        title="Suggested Professional Summary"
        subtitle="A polished summary tailored to this role"
      />
      <div className="mt-4 rounded-3xl border border-[#818CF8]/20 bg-[#818CF8]/[0.06] p-6 backdrop-blur-xl">
        <p className="text-[15px] leading-7 text-[#F5F5F5]">{summary}</p>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-[#F5F5F5]/15 bg-[#F5F5F5]/10 px-4 py-2 text-sm font-semibold text-[#F5F5F5] backdrop-blur-xl transition hover:bg-[#F5F5F5]/15"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#8AFFF5]" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy summary
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

import { FileText, Sparkles, Target } from "lucide-react";

const FEATURES = [
  {
    icon: FileText,
    title: "Upload your resume",
    body: "Drop in a PDF and we extract every detail in seconds.",
  },
  {
    icon: Target,
    title: "Compare to the job",
    body: "Paste any job description to see how closely you match.",
  },
  {
    icon: Sparkles,
    title: "Get AI feedback",
    body: "Actionable fixes, missing keywords, and a rewritten summary.",
  },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-20 text-center sm:px-8 sm:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8AFFF5]/30 bg-[#8AFFF5]/10 px-4 py-1.5 text-xs font-medium text-[#8AFFF5] backdrop-blur-xl">
          <Sparkles className="h-3.5 w-3.5" />
          AI-powered resume analysis
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
          Match your resume to the job you want
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#F5F5F5]/70">
          Upload your resume and compare it with any job description using AI.
        </p>

        <div className="mt-8 flex items-center justify-center">
          <a
            href="#analyze"
            className="rounded-full bg-[#818CF8] px-7 py-3 text-sm font-semibold text-[#000C22] transition hover:bg-[#818CF8]/90"
          >
            Analyze my resume
          </a>
        </div>

        <div id="how" className="mt-20 grid gap-5 sm:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.04] p-6 text-left backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#818CF8]/30 hover:bg-[#F5F5F5]/[0.07]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#818CF8]/15 text-[#818CF8] ring-1 ring-inset ring-[#818CF8]/25">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#F5F5F5]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#F5F5F5]/60">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

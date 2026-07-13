"use client";

import { AlertCircle, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import ResumeUploader from "@/components/ResumeUploader";
import type { AnalysisResult, AnalyzeErrorResponse } from "@/types/analysis";

const MIN_JD_LENGTH = 30;

export default function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const canAnalyze = !!file && jobDescription.trim().length >= MIN_JD_LENGTH && !loading;

  async function handleAnalyze() {
    if (!file || !canAnalyze) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription.trim());

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data: AnalysisResult | AnalyzeErrorResponse = await res.json();

      if (!res.ok) {
        setError((data as AnalyzeErrorResponse).error || "Something went wrong.");
        return;
      }
      setResult(data as AnalysisResult);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="analyze" className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="rounded-[2rem] border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.03] p-6 backdrop-blur-xl sm:p-8">
        <div className="space-y-7">
          <div>
            <label className="mb-3 block text-sm font-semibold text-[#F5F5F5]">
              1. Upload your resume
            </label>
            <ResumeUploader file={file} onFileChange={setFile} disabled={loading} />
          </div>

          <div>
            <label className="mb-3 block text-sm font-semibold text-[#F5F5F5]">
              2. Paste the job description
            </label>
            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              disabled={loading}
            />
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={!canAnalyze}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#818CF8] px-6 py-4 text-base font-semibold text-[#000C22] transition hover:bg-[#818CF8]/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Analyze Resume
              </>
            )}
          </button>

          {error && (
            <div className="flex items-start gap-3 rounded-2xl border border-[#8AFFF5]/30 bg-[#8AFFF5]/10 p-4 text-sm text-[#8AFFF5] backdrop-blur-xl">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#8AFFF5]" />
              <p>{error}</p>
            </div>
          )}
        </div>
      </div>

      {(loading || result) && (
        <div className="mt-12">
          {loading ? <LoadingSkeleton /> : result ? <Dashboard result={result} /> : null}
        </div>
      )}
    </section>
  );
}

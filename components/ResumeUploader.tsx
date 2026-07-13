"use client";

import { FileText, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";
import { ACCEPTED_EXTENSION, ACCEPTED_MIME_TYPE, MAX_FILE_SIZE } from "@/utils/constants";
import { formatBytes } from "@/utils/format";

interface ResumeUploaderProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  disabled?: boolean;
}

export default function ResumeUploader({ file, onFileChange, disabled }: ResumeUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validateAndSet(selected: File | undefined | null) {
    if (!selected) return;
    if (selected.type !== ACCEPTED_MIME_TYPE) {
      setError("Only PDF files are supported.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setError("File is larger than 5MB.");
      return;
    }
    setError(null);
    onFileChange(selected);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    validateAndSet(e.dataTransfer.files?.[0]);
  }

  function removeFile(e: React.MouseEvent) {
    e.stopPropagation();
    onFileChange(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      {file ? (
        <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.04] p-4 backdrop-blur-xl">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#818CF8]/15 text-[#818CF8] ring-1 ring-inset ring-[#818CF8]/25">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F5F5F5]">{file.name}</p>
              <p className="text-xs text-[#F5F5F5]/50">{formatBytes(file.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={removeFile}
            disabled={disabled}
            aria-label="Remove file"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#F5F5F5]/50 transition hover:bg-[#F5F5F5]/10 hover:text-[#F5F5F5] disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) inputRef.current?.click();
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setDragging(false);
          }}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-12 text-center backdrop-blur-xl transition ${
            disabled ? "cursor-not-allowed opacity-60" : ""
          } ${
            dragging
              ? "border-[#818CF8] bg-[#818CF8]/10"
              : "border-[#F5F5F5]/15 bg-[#F5F5F5]/[0.02] hover:border-[#818CF8]/60 hover:bg-[#F5F5F5]/[0.04]"
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#818CF8]/15 text-[#818CF8] ring-1 ring-inset ring-[#F5F5F5]/10">
            <UploadCloud className="h-7 w-7" />
          </span>
          <p className="mt-4 text-sm font-semibold text-[#F5F5F5]">
            Drag &amp; drop your resume here
          </p>
          <p className="mt-1 text-xs text-[#F5F5F5]/50">
            or <span className="text-[#818CF8]">browse</span> — PDF only, up to 5MB
          </p>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSION}
        className="hidden"
        onChange={(e) => validateAndSet(e.target.files?.[0])}
      />

      {error && <p className="mt-2 text-xs font-medium text-[#8AFFF5]">{error}</p>}
    </div>
  );
}

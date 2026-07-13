"use client";

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function JobDescriptionInput({
  value,
  onChange,
  disabled,
}: JobDescriptionInputProps) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        rows={10}
        placeholder="Paste the complete job description here..."
        className="w-full resize-y rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.03] p-5 text-sm leading-6 text-[#F5F5F5] placeholder:text-[#F5F5F5]/40 backdrop-blur-xl outline-none transition focus:border-[#818CF8]/60 focus:ring-2 focus:ring-[#818CF8]/30 disabled:opacity-60"
      />
      <p className="mt-2 text-right text-xs text-[#F5F5F5]/40">
        {value.trim().length} characters
      </p>
    </div>
  );
}

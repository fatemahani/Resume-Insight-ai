function Block({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-[#F5F5F5]/[0.06] ${className}`} />;
}

export default function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      {/* Score card skeleton */}
      <div className="rounded-3xl border border-[#F5F5F5]/10 bg-[#F5F5F5]/[0.04] p-8 backdrop-blur-xl">
        <Block className="h-4 w-40" />
        <Block className="mt-5 h-16 w-48" />
        <Block className="mt-6 h-3 w-full" />
      </div>

      {/* Strengths skeleton */}
      <div>
        <Block className="h-6 w-48" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Block key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>

      {/* Keywords skeleton */}
      <div>
        <Block className="h-6 w-44" />
        <div className="mt-4 flex flex-wrap gap-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Block key={i} className="h-8 w-24" />
          ))}
        </div>
      </div>

      {/* Summary skeleton */}
      <div>
        <Block className="h-6 w-64" />
        <Block className="mt-4 h-32 w-full" />
      </div>
    </div>
  );
}

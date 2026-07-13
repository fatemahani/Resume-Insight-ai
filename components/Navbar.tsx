export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F5F5F5]/10 bg-[#000C22]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-[family-name:var(--font-brand)] text-xl font-bold tracking-tight text-[#F5F5F5]"
        >
          Resume<span className="text-[#818CF8]">Insight</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#F5F5F5]/70 md:flex">
          <a href="#how" className="transition hover:text-[#F5F5F5]">How it works</a>
          <a href="#analyze" className="transition hover:text-[#F5F5F5]">Analyze</a>
        </nav>
        <a
          href="#analyze"
          className="rounded-full border border-[#F5F5F5]/15 bg-[#F5F5F5]/5 px-4 py-2 text-sm font-semibold text-[#F5F5F5] backdrop-blur-xl transition hover:bg-[#F5F5F5]/10"
        >
          Get started
        </a>
      </div>
    </header>
  );
}

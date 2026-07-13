import Analyzer from "@/components/Analyzer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#000C22] text-[#F5F5F5]">
      <Navbar />
      <Hero />
      <Analyzer />
      <footer className="border-t border-[#F5F5F5]/10 py-8 text-center text-sm text-[#F5F5F5]/40">
        Built with Next.js &amp; AI · ResumeInsight
      </footer>
    </main>
  );
}

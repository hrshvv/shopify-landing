import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionBarrier } from "@/components/SectionBarrier";
import { EditorialStatement } from "@/components/EditorialStatement";
import { HowItWorks } from "@/components/HowItWorks";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { MarginDots } from "@/components/layout/MarginDots";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-white text-[#0A0A0A]">
      <MarginDots side="left" />
      <MarginDots side="right" />

      <Navbar />
      <main>
        <Hero />
        <SectionBarrier />
        <EditorialStatement />
        <SectionBarrier flip />
        <HowItWorks />
        <SectionBarrier />
        <ComparisonSection />
        <SectionBarrier flip />
        <FaqSection />
        <SectionBarrier />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

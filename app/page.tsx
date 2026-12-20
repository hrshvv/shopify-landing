import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Comparison } from "@/components/Comparison";
import { Features } from "@/components/Features";
import { Preview } from "@/components/Preview";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Comparison />
        <Features />
        <Preview />
      </main>
      <Footer />
    </div>
  );
}

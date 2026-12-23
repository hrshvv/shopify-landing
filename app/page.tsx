import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionBarrier } from "@/components/SectionBarrier";
import { EditorialStatement } from "@/components/EditorialStatement";

function MarginDots({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 ${
        side === "left" ? "left-0" : "right-0"
      } z-60 w-3 opacity-55 sm:w-3.5 lg:w-4`}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={`margin-dots-${side}`}
            width="8"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2.5" r="0.9" fill="#9CA69C" />
            <circle cx="6" cy="7.5" r="0.9" fill="#9CA69C" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#margin-dots-${side})`} />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-[#0A0A0A]">
      <MarginDots side="left" />
      <MarginDots side="right" />

      <Navbar />
      <main>
        <Hero />
        <SectionBarrier />
        <EditorialStatement />
        <SectionBarrier flip />
      </main>
    </div>
  );
}

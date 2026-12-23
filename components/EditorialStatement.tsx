"use client";

import React, { useEffect, useRef, useState } from "react";

const STATEMENT_TEXT =
  "Scale beyond Shopify themes with a storefront that is truly yours: components you own, layouts you can control, and the freedom to customise every page with simple JSON. Built for performance and reliability, with tools that work as an extension of your team.";

const WORDS = STATEMENT_TEXT.split(" ");

/** Large editorial statement block with scroll-scrubbed word-by-word reveal. */
export function EditorialStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.85;
      const endY = vh * 0.2;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const totalWords = WORDS.length;

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-8 py-8 sm:px-12 sm:py-10 lg:px-16 lg:py-12"
    >
      <div className="w-full">
        <p className="font-satoshi text-justify text-[28px] font-normal leading-[1.16] tracking-[-0.025em] text-[#0A0A0A] sm:text-[40px] lg:indent-[25%] lg:text-[48px] xl:text-[56px]">
          {WORDS.map((word, idx) => {
            const wordStart = (idx / totalWords) * 0.85;
            const wordProgress = Math.max(
              0,
              Math.min(1, (scrollProgress - wordStart) / 0.15),
            );
            const opacity = 0.22 + 0.78 * wordProgress;

            return (
              <React.Fragment key={idx}>
                <span
                  style={{ opacity }}
                  className="transition-opacity duration-75"
                >
                  {word}
                </span>
                {idx < totalWords - 1 ? " " : ""}
              </React.Fragment>
            );
          })}
        </p>
      </div>
    </section>
  );
}

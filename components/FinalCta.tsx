import React from "react";

/** Centered final call-to-action section placed between the FAQs and footer. */
export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="w-full bg-white px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 bg-[#00A854] px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#0A0A0A] uppercase">
          <span aria-hidden="true" className="text-[10px] tracking-tight">
            ::
          </span>
          <span>Get Started</span>
        </span>

        <h2
          id="final-cta-heading"
          className="font-heading mt-7 text-[40px] font-[450] leading-[1.06] tracking-tight text-[#0A0A0A] sm:text-[54px] lg:text-[64px]"
        >
          Built to scale.
          <br />
          Ready to sell.
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#get-started"
            className="group inline-flex min-w-44 items-center justify-between gap-4 bg-[#0A0A0A] px-5.5 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#00A854] hover:text-[#0A0A0A]"
          >
            <span>Start building</span>
            <span
              aria-hidden="true"
              className="text-[11px] transition-transform group-hover:translate-x-0.5"
            >
              ▶
            </span>
          </a>

          <a
            href="#live-demo"
            className="group inline-flex min-w-44 items-center justify-between gap-4 border border-[#00A854] bg-white px-5.5 py-3.5 text-[15px] font-medium text-[#0A0A0A] transition-colors hover:border-[#008F47] hover:bg-[#00A854]/5"
          >
            <span>Try live demo</span>
            <span
              aria-hidden="true"
              className="text-[11px] text-zinc-700 transition-transform group-hover:translate-x-0.5"
            >
              ▶
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

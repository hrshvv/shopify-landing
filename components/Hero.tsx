"use client";

import React from "react";
import { useHeroModes } from "./hero/useHeroModes";
import { IsometricGrid } from "./hero/IsometricGrid";
import { HeroModuleDock } from "./hero/HeroModuleDock";

export function Hero() {
  const {
    modes,
    activeIdx,
    mode,
    formattedMetric,
    blockProgress,
    isZoomedOut,
    selectMode,
  } = useHeroModes();

  return (
    <section className="relative flex flex-col overflow-hidden bg-white pt-4 pb-0 sm:pt-5 lg:h-[calc(100vh-4.375rem)] lg:min-h-160 lg:pt-6">
      {/* Top Headline Row */}
      <div className="w-full shrink-0 px-4 sm:px-5 lg:px-6">
        <h1 className="font-heading max-w-6xl text-[48px] font-[450] leading-[1.02] tracking-[-0.035em] text-[#0A0A0A] sm:text-[68px] lg:text-[86px] xl:text-[96px]">
          Your{" "}
          <span className="inline-flex items-baseline gap-2 sm:gap-3">
            <svg
              viewBox="0 0 110 126"
              aria-hidden="true"
              className="inline-block h-[0.78em] w-auto self-center"
            >
              {/* Back handle */}
              <path
                d="M44 33C44 16 51 6 59 6C65 6 69 13 70 25"
                fill="none"
                stroke="#5E8E3E"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Front handle */}
              <path
                d="M27 35C28 15 38 4 48 4C57 4 63 14 64 28"
                fill="none"
                stroke="#95BF47"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {/* Main front bag body */}
              <polygon
                points="11,36 75,30 75,124 2,109"
                fill="#95BF47"
              />
              {/* Right side gusset */}
              <polygon
                points="75,30 94,32 108,115 75,124"
                fill="#5E8E3E"
              />
              {/* Centered white italic S */}
              <path
                d="M52.5 57.5c-2.2-1.1-4.8-1.9-7.8-2.2-5.6-.5-9.2 2.4-9.6 6.2-.5 4.8 3.8 7.5 8.8 9.8 6.2 2.8 11 6.8 10.2 14.8-1 9.6-8.9 15.2-18.8 14.3-5.4-.5-10.2-2.4-13.2-4.6l3.4-8.4c2.9 2 6.8 3.6 10.8 4 4.2.4 7.3-1.5 7.6-4.9.4-4-2.6-6.2-8.2-8.8-7.1-3.3-11.2-7.4-10.5-14.6.9-8.8 8.4-14.6 18.4-13.7 4.8.4 8.6 1.9 11.1 3.5l-2.2 5z"
                fill="#FFFFFF"
              />
            </svg>
            <span className="font-medium italic tracking-tight text-[#0A0A0A]">
              shopify
            </span>
          </span>{" "}
          store,
          <br />
          rebuilt in React.
        </h1>
      </div>

      {/* Asymmetric L-Shaped Cutout Stage */}
      <div className="relative mt-5 flex w-full flex-1 flex-col px-4 sm:mt-6 sm:px-5 lg:px-6">
        {/* Left White Content Block */}
        <div className="relative z-20 shrink-0 bg-white pt-1 pb-7 sm:pb-9 lg:w-106.25 lg:pr-9 xl:w-113.75">
          <p className="text-[15px] leading-[1.55] text-zinc-700 sm:text-base">
            MakeMyShop turns your Shopify storefront into fast, flexible React components using simple JSON, so you can customise everything without starting over.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#get-started"
              className="group inline-flex min-w-44 items-center justify-between gap-4 bg-[#0A0A0A] px-5.5 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#00A854]"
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
              className="group inline-flex min-w-47 items-center justify-between gap-4 border border-zinc-200 bg-white px-5.5 py-3.5 text-[15px] font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-zinc-50"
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

        {/* Full-Bleed Isometric 3D Canvas */}
        <div className="relative h-90 w-full overflow-hidden border-t border-zinc-200/80 bg-zinc-50 sm:h-105 lg:absolute lg:inset-x-6 lg:inset-y-0 lg:h-auto lg:w-auto">
          <div
            style={{
              transformOrigin: "62% 52%",
              transform: isZoomedOut ? "scale(1)" : "scale(1.08)",
              transition: isZoomedOut
                ? "transform 280ms cubic-bezier(0.4, 0, 0.2, 1)"
                : "transform 520ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="h-full w-full"
          >
            <IsometricGrid
              mode={mode}
              formattedMetric={formattedMetric}
              blockProgress={blockProgress}
            />
          </div>
          <HeroModuleDock
            modes={modes}
            activeIdx={activeIdx}
            onSelect={selectMode}
          />
        </div>
      </div>
    </section>
  );
}

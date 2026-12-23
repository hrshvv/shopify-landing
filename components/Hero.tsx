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
        <h1 className="font-heading max-w-6xl text-[44px] font-[450] leading-[1.03] tracking-[-0.035em] text-[#0A0A0A] sm:text-[64px] lg:text-[80px] xl:text-[90px]">
          Custom Shopify storefronts
          <br />
          built on MakeMyShop
        </h1>
      </div>

      {/* Asymmetric L-Shaped Cutout Stage */}
      <div className="relative mt-5 flex w-full flex-1 flex-col sm:mt-6">
        {/* Left White Content Block */}
        <div className="relative z-20 shrink-0 bg-white px-4 pt-1 pb-7 sm:px-5 sm:pb-9 lg:w-[450px] lg:pr-9 lg:pl-6 xl:w-121">
          <p className="text-[15px] leading-[1.55] text-zinc-700 sm:text-base">
            MakeMyShop brings visual page building, real-time Shopify catalog
            sync, and sub-second edge delivery together on one platform—without
            touching theme code.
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
              className="group inline-flex min-w-[188px] items-center justify-between gap-4 border border-zinc-200 bg-white px-5.5 py-3.5 text-[15px] font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-zinc-50"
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
        <div className="relative h-90 w-full overflow-hidden border-t border-zinc-200/80 bg-zinc-50 sm:h-105 lg:absolute lg:inset-0 lg:h-auto">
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

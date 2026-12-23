import React from "react";

interface SectionBarrierProps {
  flip?: boolean;
}

/** Architectural dotted band divider connected to both side margin dot strips. */
export function SectionBarrier({ flip = false }: SectionBarrierProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full bg-white ${flip ? "pb-2 sm:pb-3" : "pt-6 sm:pt-8"}`}
    >
      <div
        className={`relative h-20 w-full overflow-hidden sm:h-24 ${
          flip ? "-scale-y-100" : ""
        }`}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={flip ? "barrier-dots-flip" : "barrier-dots"}
              width="6"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1.5" cy="2.5" r="0.7" fill="#9CA69C" opacity="0.75" />
            </pattern>
          </defs>

          {/* Base horizontal dotted matrix */}
          <rect
            width="100%"
            height="100%"
            fill={`url(#${flip ? "barrier-dots-flip" : "barrier-dots"})`}
          />

          {/* Architectural stepped white cutouts */}
          <rect x="0%" y="18%" width="9.2%" height="44%" fill="#FFFFFF" />
          <rect x="9.2%" y="0%" width="8%" height="18%" fill="#FFFFFF" />
          <rect x="19.5%" y="18%" width="6%" height="36%" fill="#FFFFFF" />
          <rect x="25.5%" y="0%" width="0.6%" height="18%" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
}

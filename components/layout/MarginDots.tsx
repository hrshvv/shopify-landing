import React from "react";

interface MarginDotsProps {
  side: "left" | "right";
}

/** Staggered halftone dot strip rendered along the outer page margins. */
export function MarginDots({ side }: MarginDotsProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      } z-60 w-3 opacity-55 sm:w-4`}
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

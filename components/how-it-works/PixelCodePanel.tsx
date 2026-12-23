import React from "react";
import type { HowItWorksStep } from "./steps-data";

interface PixelCodePanelProps {
  steps: HowItWorksStep[];
  activeStepIdx: number;
  copied: boolean;
  onCopy: () => void;
}

const PIXEL_COLS = 18;
const PIXEL_ROWS = 18;
const PIXEL_COLORS = [
  "#60A5FA",
  "#4F46E5",
  "#3B82F6",
  "#2563EB",
  "#1D4ED8",
  "#3730A3",
  "#6366F1",
  "#818CF8",
  "#93C5FD",
  "#C7D2FE",
];

function getPixelColor(r: number, c: number): string {
  const distBottomRight = Math.hypot(PIXEL_ROWS - 1 - r, PIXEL_COLS - 3 - c);
  if (distBottomRight < 4.5 && (r + c) % 3 !== 0) {
    return (r + c) % 2 === 0 ? "#DBEAFE" : "#93C5FD";
  }
  const distTopLeft = Math.hypot(r, c);
  if (distTopLeft < 5 && (r * 3 + c) % 2 === 0) {
    return "#818CF8";
  }
  const idx = (r * 7 + c * 11 + r * c) % PIXEL_COLORS.length;
  return PIXEL_COLORS[idx];
}

/** Right-column pixel mosaic backdrop with cross-fading syntax-highlighted code window. */
export function PixelCodePanel({
  steps,
  activeStepIdx,
  copied,
  onCopy,
}: PixelCodePanelProps) {
  return (
    <div className="relative flex min-h-110 w-full items-center justify-end overflow-hidden p-5 sm:min-h-130 sm:p-8 lg:h-full lg:min-h-0 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-18 grid-rows-18"
      >
        {Array.from({ length: PIXEL_ROWS }).map((_, r) =>
          Array.from({ length: PIXEL_COLS }).map((__, c) => (
            <div
              key={`${r}-${c}`}
              style={{ backgroundColor: getPixelColor(r, c) }}
            />
          )),
        )}
      </div>

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#0A0D0B] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            </div>
            <div className="grid">
              {steps.map((step, idx) => (
                <span
                  key={step.number}
                  className={`col-start-1 row-start-1 font-mono text-xs text-zinc-400 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeStepIdx
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  {step.filename}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onCopy}
            className="cursor-pointer font-mono text-xs text-zinc-400 transition-colors hover:text-white"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="grid min-h-92 overflow-hidden">
          {steps.map((step, idx) => {
            const isCurrent = idx === activeStepIdx;
            return (
              <pre
                key={step.number}
                aria-hidden={!isCurrent}
                className={`col-start-1 row-start-1 p-5 font-mono text-[12.5px] leading-[1.65] transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 sm:text-[13px] ${
                  isCurrent
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <code>
                  {step.lines.map((line, lineIdx) => (
                    <div key={lineIdx} className="min-h-[1.65em]">
                      {line.map((token, tokIdx) => (
                        <span key={tokIdx} style={{ color: token.color }}>
                          {token.text}
                        </span>
                      ))}
                    </div>
                  ))}
                </code>
              </pre>
            );
          })}
        </div>
      </div>
    </div>
  );
}

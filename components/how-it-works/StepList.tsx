import React from "react";
import type { HowItWorksStep } from "./steps-data";

interface StepListProps {
  steps: HowItWorksStep[];
  activeStepIdx: number;
  isPaused: boolean;
  onSelectStep: (idx: number) => void;
  onTogglePause: () => void;
  onHoverListChange: (hovering: boolean) => void;
}

/** Left-column interactive 5-step hover/click accordion with pause/play control. */
export function StepList({
  steps,
  activeStepIdx,
  isPaused,
  onSelectStep,
  onTogglePause,
  onHoverListChange,
}: StepListProps) {
  return (
    <div
      onMouseEnter={() => onHoverListChange(true)}
      onMouseLeave={() => onHoverListChange(false)}
      className="mt-10 divide-y divide-zinc-200 border-b border-zinc-200"
    >
      {steps.map((step, idx) => {
        const isActive = idx === activeStepIdx;
        return (
          <div
            key={step.number}
            onMouseEnter={() => onSelectStep(idx)}
            className="relative py-5 transition-colors duration-200"
          >
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectStep(idx)}
                className="flex flex-1 cursor-pointer items-center gap-3.5 text-left"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs font-semibold transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "scale-105 bg-[#00A854] text-[#0A0A0A]"
                      : "bg-zinc-500 text-white"
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`font-heading text-[18px] font-normal tracking-tight transition-colors duration-400 ease-out sm:text-[20px] ${
                    isActive
                      ? "text-[#0A0A0A]"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  {step.title}
                </span>
              </button>

              <button
                type="button"
                onClick={onTogglePause}
                aria-label={isPaused ? "Play steps" : "Pause steps"}
                title={isPaused ? "Play" : "Pause"}
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center bg-[#F4F5F0] text-xs text-[#0A0A0A] transition-all duration-300 ease-out hover:bg-zinc-200 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {isPaused ? "▶" : "❚❚"}
              </button>
            </div>

            <div
              className={`grid transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "mt-3 grid-rows-[1fr] opacity-100"
                  : "mt-0 grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-lg pr-2 text-[14.5px] leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { HOW_IT_WORKS_STEPS } from "./how-it-works/steps-data";
import { StepList } from "./how-it-works/StepList";
import { PixelCodePanel } from "./how-it-works/PixelCodePanel";

const STEP_DURATION_MS = 5500;

export function HowItWorks() {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHoveringList, setIsHoveringList] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused || isHoveringList) return;
    const id = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
    }, STEP_DURATION_MS);
    return () => clearInterval(id);
  }, [isPaused, isHoveringList, activeStepIdx]);

  const activeStep = HOW_IT_WORKS_STEPS[activeStepIdx];

  const handleSelectStep = (idx: number) => {
    setActiveStepIdx(idx);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeStep.rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="how-it-works"
      className="w-full bg-white px-6 pt-4 pb-14 sm:px-8 sm:pt-6 sm:pb-16 lg:px-10 lg:pt-8 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 bg-[#00A854] px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#0A0A0A] uppercase">
            <span aria-hidden="true" className="text-[10px] tracking-tight">
              ::
            </span>
            <span>Get Started</span>
          </span>

          <h2 className="font-heading mt-6 max-w-2xl text-[36px] font-[450] leading-[1.08] tracking-tight text-[#0A0A0A] sm:text-[44px] lg:text-[48px] xl:text-[52px]">
            How to rebuild your Shopify <br className="hidden lg:inline" />
            store on MakeMyShop.
          </h2>

          <StepList
            steps={HOW_IT_WORKS_STEPS}
            activeStepIdx={activeStepIdx}
            isPaused={isPaused}
            onSelectStep={handleSelectStep}
            onTogglePause={() => setIsPaused((p) => !p)}
            onHoverListChange={setIsHoveringList}
          />
        </div>

        <div className="lg:col-span-6 lg:flex">
          <PixelCodePanel
            steps={HOW_IT_WORKS_STEPS}
            activeStepIdx={activeStepIdx}
            copied={copied}
            onCopy={handleCopy}
          />
        </div>
      </div>
    </section>
  );
}

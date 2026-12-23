"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_MODES } from "./hero-modes";

const AUTO_CYCLE_MS = 4800;
const COLLAPSE_DURATION_MS = 280;
const RISE_DURATION_MS = 480;
const STAGGER_MS = [0, 45, 90, 130];
const TICK_MS = 1100;

export type BlockProgress = [number, number, number, number];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t: number): number {
  return t * t * t;
}

/** Manages active hero mode cycling, 60fps staggered 3D extrusion, and live metric ticks. */
export function useHeroModes() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [blockProgress, setBlockProgress] = useState<BlockProgress>([
    1, 1, 1, 1,
  ]);
  const [isZoomedOut, setIsZoomedOut] = useState<boolean>(false);
  const [tick, setTick] = useState<number>(0);

  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rafRef = useRef<number | null>(null);
  const activeIdxRef = useRef<number>(0);

  const animatePhase = useCallback(
    (
      direction: "collapse" | "rise",
      onComplete?: () => void,
    ) => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

      const start = performance.now();
      const duration =
        direction === "collapse" ? COLLAPSE_DURATION_MS : RISE_DURATION_MS;
      const maxStagger = STAGGER_MS[STAGGER_MS.length - 1];

      const step = (now: number) => {
        const elapsed = now - start;
        const nextProgress = STAGGER_MS.map((delay) => {
          const local = Math.max(0, Math.min(1, (elapsed - delay) / duration));
          return direction === "collapse"
            ? 1 - easeInCubic(local)
            : easeOutCubic(local);
        }) as BlockProgress;

        setBlockProgress(nextProgress);

        if (elapsed < duration + maxStagger) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          setBlockProgress(direction === "collapse" ? [0, 0, 0, 0] : [1, 1, 1, 1]);
          onComplete?.();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [],
  );

  const triggerTransition = useCallback(
    (nextIdx: number) => {
      activeIdxRef.current = nextIdx;
      setIsZoomedOut(true);
      animatePhase("collapse", () => {
        setActiveIdx(nextIdx);
        setIsZoomedOut(false);
        animatePhase("rise");
      });
    },
    [animatePhase],
  );

  const startAutoCycle = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      const next = (activeIdxRef.current + 1) % HERO_MODES.length;
      triggerTransition(next);
    }, AUTO_CYCLE_MS);
  }, [triggerTransition]);

  useEffect(() => {
    startAutoCycle();
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [startAutoCycle]);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 4);
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  const selectMode = useCallback(
    (idx: number) => {
      if (idx === activeIdxRef.current) return;
      startAutoCycle();
      triggerTransition(idx);
    },
    [startAutoCycle, triggerTransition],
  );

  const mode = HERO_MODES[activeIdx];
  const delta = [0, 0.2, -0.1, 0.3][tick];
  const computedValue =
    mode.block2.baseNumber >= 100
      ? Math.round(mode.block2.baseNumber + delta * 3)
      : Number((mode.block2.baseNumber + delta).toFixed(1));
  const formattedMetric = `${mode.block2.prefix ?? ""}${computedValue}${mode.block2.suffix}`;

  return {
    modes: HERO_MODES,
    activeIdx,
    mode,
    formattedMetric,
    blockProgress,
    isZoomedOut,
    selectMode,
  };
}

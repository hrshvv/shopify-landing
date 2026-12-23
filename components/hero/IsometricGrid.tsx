import React from "react";
import type { HeroMode } from "./hero-modes";
import { IsometricFloor } from "./IsometricFloor";
import { IsometricBlocks } from "./IsometricBlocks";
import type { BlockProgress } from "./useHeroModes";

interface IsometricGridProps {
  mode: HeroMode;
  formattedMetric: string;
  blockProgress: BlockProgress;
}

/** SVG stage combining isometric floor tiles and animated 3D blocks. */
export function IsometricGrid({
  mode,
  formattedMetric,
  blockProgress,
}: IsometricGridProps) {
  const { palette } = mode;

  return (
    <svg
      viewBox="60 15 1320 420"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label="Interactive isometric illustration of MakeMyShop storefront capabilities"
    >
      <defs>
        <linearGradient id="isoFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.frontStart} />
          <stop offset="100%" stopColor={palette.frontEnd} />
        </linearGradient>
        <linearGradient id="isoSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.sideStart} />
          <stop offset="100%" stopColor={palette.sideEnd} />
        </linearGradient>
        <linearGradient id="isoTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.topStart} />
          <stop offset="100%" stopColor={palette.topEnd} />
        </linearGradient>
      </defs>

      <IsometricFloor palette={palette} />
      <IsometricBlocks
        mode={mode}
        formattedMetric={formattedMetric}
        blockProgress={blockProgress}
      />
    </svg>
  );
}

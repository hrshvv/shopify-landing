import React from "react";
import type { HeroMode } from "./hero-modes";
import { buildIsoPrism } from "./iso-math";
import type { BlockProgress } from "./useHeroModes";

interface IsometricBlocksProps {
  mode: HeroMode;
  formattedMetric: string;
  blockProgress: BlockProgress;
}

/** Renders the four 3D isometric blocks extruding straight up from their grid rectangles. */
export function IsometricBlocks({
  mode,
  formattedMetric,
  blockProgress,
}: IsometricBlocksProps) {
  const { palette, layout } = mode;
  const [p1, p2, p3, p4] = blockProgress;
  const [l1, l2, l3, l4] = layout;

  const b1 = buildIsoPrism(l1.c, l1.r, l1.w, l1.h, l1.height * p1);
  const b2 = buildIsoPrism(l2.c, l2.r, l2.w, l2.h, l2.height * p2);
  const b3 = buildIsoPrism(l3.c, l3.r, l3.w, l3.h, l3.height * p3);
  const b4 = buildIsoPrism(l4.c, l4.r, l4.w, l4.h, l4.height * p4);

  return (
    <g>
      <defs>
        <clipPath id="b1-left-clip">
          <polygon points={b1.left} />
        </clipPath>
        <clipPath id="b2-left-clip">
          <polygon points={b2.left} />
        </clipPath>
        <clipPath id="b2-right-clip">
          <polygon points={b2.right} />
        </clipPath>
        <clipPath id="b3-right-clip">
          <polygon points={b3.right} />
        </clipPath>
        <clipPath id="b4-right-clip">
          <polygon points={b4.right} />
        </clipPath>
      </defs>

      {/* BLOCK 1 (Back-Left) */}
      {p1 > 0.01 && (
        <g opacity={Math.min(1, p1 * 3)}>
          <polygon points={b1.top} fill="url(#isoTop)" />
          <polygon points={b1.left} fill="url(#isoFront)" />
          <polygon points={b1.right} fill="url(#isoSide)" />

          <g clipPath="url(#b1-left-clip)">
            <g
              transform={`matrix(0.866, 0.5, 0, 1, ${b1.tLeft.x + 6}, ${b1.tLeft.y + 22})`}
            >
              <text
                fill={palette.inkDark}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {mode.block1.tag}
              </text>
              <text
                y="12"
                fill={palette.inkMuted}
                fontSize="8"
                fontFamily="monospace"
              >
                {mode.block1.subtag}
              </text>
              <polyline
                points="0,30 10,25 20,27 30,19 38,21"
                fill="none"
                stroke={palette.lineColor}
                strokeWidth="1.4"
              />
            </g>
          </g>

          <g
            transform={`matrix(0.866, -0.5, 0.866, 0.5, ${b1.tLeft.x + 28}, ${b1.tLeft.y + 4})`}
          >
            <text
              fill={palette.inkDark}
              fontSize="16"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {mode.block1.topMetric}
            </text>
          </g>
        </g>
      )}

      {/* BLOCK 2 (Centerpiece Tall) */}
      {p2 > 0.01 && (
        <g opacity={Math.min(1, p2 * 3)}>
          <polygon points={b2.top} fill="url(#isoTop)" />
          <polygon points={b2.left} fill="url(#isoFront)" />
          <polygon points={b2.right} fill="url(#isoSide)" />

          {/* Geometric Emblem on Left Face */}
          <g clipPath="url(#b2-left-clip)">
            <g
              transform={`matrix(0.866, 0.5, 0, 1, ${b2.tLeft.x + 9}, ${b2.tLeft.y + 38})`}
            >
              <rect width="28" height="28" fill={palette.inkDark} />
              <rect
                x="8"
                y="8"
                width="12"
                height="12"
                fill={palette.topStart}
              />
            </g>
          </g>

          {/* Top Face Title */}
          <g
            transform={`matrix(0.866, -0.5, 0.866, 0.5, ${b2.tLeft.x + 26}, ${b2.tLeft.y + 2})`}
          >
            <text
              fill={palette.inkDark}
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {mode.block2.topTitle}
            </text>
            <text
              y="13"
              fill={palette.inkMuted}
              fontSize="9.5"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              {mode.block2.topSub}
            </text>
          </g>

          {/* Right Face Live Telemetry */}
          <g clipPath="url(#b2-right-clip)">
            <g
              transform={`matrix(0.866, -0.5, 0, 1, ${b2.tFront.x + 12}, ${b2.tFront.y + 16})`}
            >
              <text
                fill={palette.inkDark}
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                {mode.block2.rightHeader}
              </text>
              <text
                x="66"
                fill={palette.lineColor}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                {mode.block2.rightStatus}
              </text>
              <text
                y="13"
                fill={palette.inkDark}
                fontSize="8.5"
                fontFamily="monospace"
              >
                {mode.block2.rightDomain}
              </text>

              <text
                y="50"
                fill="#FFFFFF"
                fontSize="24"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {formattedMetric}
              </text>
              <text
                y="65"
                fill={palette.lineColor}
                fontSize="9.5"
                fontFamily="monospace"
              >
                {mode.block2.mainSub}
              </text>

              <polyline
                points="0,98 18,92 36,95 54,81 72,87 90,74 106,69"
                fill="none"
                stroke={palette.lineColor}
                strokeWidth="1.8"
              />
              <line
                x1="0"
                y1="108"
                x2="106"
                y2="108"
                stroke={palette.inkDark}
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </g>
          </g>
        </g>
      )}

      {/* BLOCK 3 (Back-Right) */}
      {p3 > 0.01 && (
        <g opacity={Math.min(1, p3 * 3)}>
          <polygon points={b3.top} fill="url(#isoTop)" />
          <polygon points={b3.left} fill="url(#isoFront)" />
          <polygon points={b3.right} fill="url(#isoSide)" />

          <g clipPath="url(#b3-right-clip)">
            <g
              transform={`matrix(0.866, -0.5, 0, 1, ${b3.tFront.x + 12}, ${b3.tFront.y + 22})`}
            >
              <text
                fill={palette.inkDark}
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                {mode.block3.label}
              </text>
            </g>
          </g>
        </g>
      )}

      {/* BLOCK 4 (Foreground-Bottom) */}
      {p4 > 0.01 && (
        <g opacity={Math.min(1, p4 * 3)}>
          <polygon points={b4.top} fill="url(#isoTop)" />
          <polygon points={b4.left} fill="url(#isoFront)" />
          <polygon points={b4.right} fill="url(#isoSide)" />

          <g clipPath="url(#b4-right-clip)">
            <g
              transform={`matrix(0.866, -0.5, 0, 1, ${b4.tFront.x + 12}, ${b4.tFront.y + 20})`}
            >
              <text
                fill={palette.lineColor}
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                {mode.block4.label}
              </text>
            </g>
          </g>
        </g>
      )}
    </g>
  );
}

import React from "react";
import type { ModePalette } from "./hero-modes";
import {
  formatIsoPoints,
  getIsoPoint,
  ISO_OX,
  ISO_OY,
  ISO_UX,
  ISO_UY,
  ISO_VX,
  ISO_VY,
} from "./iso-math";

interface IsometricFloorProps {
  palette: ModePalette;
}

const C_MAX = 18;
const R_MIN = -14;
const R_MAX = 28;

type TileKind =
  | "white"
  | "zinc"
  | "tint"
  | "mid"
  | "lavender"
  | "peach"
  | "sky"
  | "mint"
  | "blush";

interface GridCell {
  c: number;
  r: number;
  kind: TileKind;
}

const ACCENT_KINDS: TileKind[] = [
  "lavender",
  "peach",
  "sky",
  "mint",
  "blush",
];

function buildRectangularMosaic(): GridCell[] {
  const cells: GridCell[] = [];
  for (let r = R_MIN; r < R_MAX; r++) {
    for (let c = 0; c < C_MAX; c++) {
      const hash = Math.abs((c * 41 + r * 67 + c * r * 13) % 100);
      let kind: TileKind = "white";
      if (hash < 22) kind = "tint";
      else if (hash < 38) kind = "mid";
      else if (hash < 54) kind = "zinc";
      else if (hash < 74) kind = "white";
      else if (hash < 84) kind = "tint";
      else kind = ACCENT_KINDS[hash % ACCENT_KINDS.length];

      cells.push({ c, r, kind });
    }
  }
  return cells;
}

const MOSAIC_CELLS = buildRectangularMosaic();

function getTileFill(kind: TileKind, palette: ModePalette): string {
  switch (kind) {
    case "white":
      return "#FFFFFF";
    case "zinc":
      return "#F4F4F5";
    case "tint":
      return palette.gridTint;
    case "mid":
      return palette.gridMid;
    case "lavender":
      return "#C4B5FD";
    case "peach":
      return "#FCD34D";
    case "sky":
      return "#BAE6FD";
    case "mint":
      return "#86EFAC";
    case "blush":
      return "#FBCFE8";
  }
}

/** Renders the elongated rectangular isometric mosaic floor and crisp grid lines. */
export function IsometricFloor({ palette }: IsometricFloorProps) {
  return (
    <>
      <g opacity="0.82">
        {MOSAIC_CELLS.map((cell, idx) => (
          <polygon
            key={idx}
            points={formatIsoPoints([
              getIsoPoint(cell.c, cell.r),
              getIsoPoint(cell.c + 1, cell.r),
              getIsoPoint(cell.c + 1, cell.r + 1),
              getIsoPoint(cell.c, cell.r + 1),
            ])}
            fill={getTileFill(cell.kind, palette)}
            style={{ transition: "fill 450ms ease" }}
          />
        ))}
      </g>

      {/* Crisp Rectangular Isometric Grid Lines */}
      <g stroke="#CBD5E1" strokeWidth="0.9" opacity="0.85">
        {Array.from({ length: C_MAX + 1 }).map((_, c) => (
          <line
            key={`c-${c}`}
            x1={ISO_OX + c * ISO_UX + R_MIN * ISO_VX}
            y1={ISO_OY + c * ISO_UY + R_MIN * ISO_VY}
            x2={ISO_OX + c * ISO_UX + R_MAX * ISO_VX}
            y2={ISO_OY + c * ISO_UY + R_MAX * ISO_VY}
          />
        ))}
        {Array.from({ length: R_MAX - R_MIN + 1 }).map((_, i) => {
          const r = R_MIN + i;
          return (
            <line
              key={`r-${i}`}
              x1={ISO_OX + r * ISO_VX}
              y1={ISO_OY + r * ISO_VY}
              x2={ISO_OX + C_MAX * ISO_UX + r * ISO_VX}
              y2={ISO_OY + C_MAX * ISO_UY + r * ISO_VY}
            />
          );
        })}
      </g>
    </>
  );
}

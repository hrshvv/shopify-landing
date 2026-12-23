// Shared elongated 2.36:1 isometric rectangular grid coordinates (30deg basis)
export const ISO_UX = 104;
export const ISO_UY = -60.04;
export const ISO_VX = 44;
export const ISO_VY = 25.4;
export const ISO_OX = -260;
export const ISO_OY = 300;

export interface IsoPoint {
  x: number;
  y: number;
}

export function getIsoPoint(c: number, r: number): IsoPoint {
  return {
    x: ISO_OX + c * ISO_UX + r * ISO_VX,
    y: ISO_OY + c * ISO_UY + r * ISO_VY,
  };
}

export function formatIsoPoints(pts: IsoPoint[]): string {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

export interface PrismFaces {
  top: string;
  left: string;
  right: string;
  origin: string;
  tLeft: IsoPoint;
  tFront: IsoPoint;
  tRight: IsoPoint;
  bFront: IsoPoint;
}

/** Computes the exact 3 visible SVG polygon faces for a prism rising from grid cell (c, r, w, h). */
export function buildIsoPrism(
  c: number,
  r: number,
  w: number,
  h: number,
  extrudeHeight: number,
): PrismFaces {
  const bLeft = getIsoPoint(c, r);
  const bTop = getIsoPoint(c + w, r);
  const bRight = getIsoPoint(c + w, r + h);
  const bFront = getIsoPoint(c, r + h);

  const tLeft = { x: bLeft.x, y: bLeft.y - extrudeHeight };
  const tTop = { x: bTop.x, y: bTop.y - extrudeHeight };
  const tRight = { x: bRight.x, y: bRight.y - extrudeHeight };
  const tFront = { x: bFront.x, y: bFront.y - extrudeHeight };

  return {
    top: formatIsoPoints([tLeft, tTop, tRight, tFront]),
    left: formatIsoPoints([tLeft, tFront, bFront, bLeft]),
    right: formatIsoPoints([tFront, tRight, bRight, bFront]),
    origin: `${bFront.x.toFixed(1)}px ${bFront.y.toFixed(1)}px`,
    tLeft,
    tFront,
    tRight,
    bFront,
  };
}

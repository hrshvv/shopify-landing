import React from "react";
import type { HeroMode } from "./hero-modes";

interface HeroModuleDockProps {
  modes: HeroMode[];
  activeIdx: number;
  onSelect: (idx: number) => void;
}

function DockIcon({
  index,
  bg,
  fg,
}: {
  index: number;
  bg: string;
  fg: string;
}) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" fill={bg} />
      {index === 0 && (
        <>
          <rect x="6" y="6" width="16" height="16" fill={fg} />
          <rect x="11" y="11" width="6" height="6" fill={bg} />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="11.5" y="5" width="5" height="5" fill={fg} />
          <rect x="11.5" y="18" width="5" height="5" fill={fg} />
          <rect x="5" y="11.5" width="5" height="5" fill={fg} />
          <rect x="18" y="11.5" width="5" height="5" fill={fg} />
        </>
      )}
      {index === 2 && (
        <>
          <rect x="6" y="6" width="5" height="5" fill={fg} />
          <rect x="17" y="6" width="5" height="5" fill={fg} />
          <rect x="11.5" y="11.5" width="5" height="5" fill={fg} />
          <rect x="6" y="17" width="5" height="5" fill={fg} />
          <rect x="17" y="17" width="5" height="5" fill={fg} />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="6.5" y="6.5" width="8" height="8" fill={fg} />
          <rect x="13.5" y="13.5" width="8" height="8" fill={fg} />
          <rect x="11.5" y="11.5" width="5" height="5" fill={bg} />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="6.5" y="6.5" width="5.5" height="5.5" fill={fg} />
          <rect x="16" y="6.5" width="5.5" height="5.5" fill={fg} />
          <rect x="6.5" y="16" width="5.5" height="5.5" fill={fg} />
          <rect x="16" y="16" width="5.5" height="5.5" fill={fg} />
        </>
      )}
    </svg>
  );
}

const MUTED_ICON_STYLES = [
  { bg: "#CFE3D6", fg: "#EAF5EE" },
  { bg: "#DBB9D7", fg: "#F6E8F5" },
  { bg: "#B2C5D8", fg: "#E6F0FA" },
  { bg: "#D7BBAE", fg: "#F8ECE5" },
  { bg: "#C5B0DF", fg: "#EFE8FA" },
];

/** Bottom-left 5-icon mode switcher dock with animated progress bar. */
export function HeroModuleDock({
  modes,
  activeIdx,
  onSelect,
}: HeroModuleDockProps) {
  const mode = modes[activeIdx];
  const { palette } = mode;

  return (
    <div className="absolute bottom-5 left-4 z-30 flex flex-col items-start gap-2 sm:bottom-6 sm:left-5 lg:left-6">
      <span
        style={{
          backgroundColor: palette.badgeBg,
          color: palette.badgeText,
        }}
        className="px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase transition-colors"
      >
        {mode.badge}
      </span>

      <div className="relative overflow-hidden bg-white px-3.5 py-2.5 shadow-xs">
        <div className="flex items-center gap-3">
          {modes.map((item, idx) => {
            const isActive = idx === activeIdx;
            const muted = MUTED_ICON_STYLES[idx];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(idx)}
                title={item.label}
                aria-label={item.label}
                style={{
                  backgroundColor: isActive
                    ? item.palette.dockTint
                    : "transparent",
                }}
                className="flex h-9 w-9 items-center justify-center transition-transform hover:scale-105"
              >
                <DockIcon
                  index={idx}
                  bg={isActive ? item.palette.inkDark : muted.bg}
                  fg={isActive ? item.palette.topStart : muted.fg}
                />
              </button>
            );
          })}
        </div>

        {/* Auto-cycle progress bar along bottom edge */}
        <div
          key={activeIdx}
          style={{ backgroundColor: palette.frontStart }}
          className="animate-dock-progress absolute right-0 bottom-0 left-0 h-[2.5px]"
        />
      </div>
    </div>
  );
}

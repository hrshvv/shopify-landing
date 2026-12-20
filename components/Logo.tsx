import React from "react";

interface LogoProps {
  showBadge?: boolean;
  size?: "sm" | "md";
}

export function Logo({ showBadge = true, size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 28 : 32;

  return (
    <div className="inline-flex items-center gap-2.5">
      {/* 3 stacked/interlocking rounded blocks in Emerald & Slate */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Bottom block (Slate) */}
        <rect
          x="4"
          y="22"
          width="24"
          height="9"
          rx="4"
          fill="#0F172A"
        />
        {/* Middle interlocking block (Emerald 500) */}
        <rect
          x="8"
          y="13.5"
          width="24"
          height="9"
          rx="4"
          fill="#10B981"
        />
        {/* Top block (Emerald 600) */}
        <rect
          x="4"
          y="5"
          width="22"
          height="9"
          rx="4"
          fill="#059669"
        />
        {/* Subtle highlight notch */}
        <rect
          x="7"
          y="7.5"
          width="6"
          height="2.5"
          rx="1.25"
          fill="#A7F3D0"
          fillOpacity="0.65"
        />
      </svg>

      <div className="flex items-center gap-2">
        <span
          className={`font-heading font-extrabold tracking-tight text-slate-900 ${
            size === "sm" ? "text-lg" : "text-xl"
          }`}
        >
          Stackstore
        </span>

        {showBadge && (
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-600">
            for Shopify
          </span>
        )}
      </div>
    </div>
  );
}

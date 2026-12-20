import React from "react";

const TRADITIONAL_ITEMS = [
  {
    title: "3.2s+ bloated page loads",
    detail: "Heavy third-party app scripts and render-blocking theme assets slow down mobile shoppers.",
  },
  {
    title: "Rigid Liquid templates",
    detail: "Every layout tweak requires developer hours, staging themes, and risky code deployments.",
  },
  {
    title: "Cookie-cutter store layouts",
    detail: "Hard to differentiate your brand when every competitor uses the same off-the-shelf theme.",
  },
  {
    title: "Dropped mobile conversions",
    detail: "Every extra second of load time increases bounce rate and cuts into paid ad ROAS.",
  },
];

const STACKSTORE_ITEMS = [
  {
    title: "Sub-second edge delivery",
    detail: "Pages load in under 300ms globally—keeping shoppers engaged from the very first tap.",
  },
  {
    title: "Visual modular studio",
    detail: "Drag, arrange, and style conversion-tested blocks with zero Liquid or theme code.",
  },
  {
    title: "100% custom brand & subdomain",
    detail: "Launch on yourbrand.stackstore.app or your own custom domain with full design control.",
  },
  {
    title: "Higher checkout conversion",
    detail: "Instant variant switching and frictionless product pages built to turn clicks into orders.",
  },
];

export function Comparison() {
  return (
    <section
      id="comparison"
      className="border-t border-[#EEEEEE] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
            Why Stackstore
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#010110] sm:text-[42px] sm:leading-12">
            Stop losing sales{" "}
            <span className="text-slate-500">to slow themes</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            See how Stackstore replaces sluggish theme maintenance with a
            faster, higher-converting storefront experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Before: Traditional Themes */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Before
                </span>
                <h3 className="mt-1 font-heading text-xl font-bold text-slate-900">
                  Traditional Shopify Themes
                </h3>
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                ~3.4s Load
              </span>
            </div>

            <ul className="mt-6 space-y-5">
              {TRADITIONAL_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* After: Stackstore */}
          <div className="relative rounded-2xl border-2 border-emerald-500 bg-white p-6 shadow-[0_16px_40px_-15px_rgba(16,185,129,0.18)] sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  With Stackstore
                </span>
                <h3 className="mt-1 font-heading text-xl font-bold text-slate-900">
                  Instant Headless Storefronts
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                &lt; 0.3s Load
              </span>
            </div>

            <ul className="mt-6 space-y-5">
              {STACKSTORE_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M13 4.5L6.5 11L3 7.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

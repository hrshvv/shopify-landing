import React from "react";

export function Features() {
  return (
    <section
      id="features"
      className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-600">
            Key Features
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#010110] sm:text-[42px] sm:leading-12">
            Everything you need to build{" "}
            <span className="text-slate-500">a faster Shopify storefront</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed for DTC brands and e-commerce teams that want full creative
            control without sacrificing speed.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1: Visual Modular Builder (Wide) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md md:col-span-7 sm:p-8">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="8"
                    height="8"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <rect
                    x="13"
                    y="3"
                    width="8"
                    height="8"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <rect
                    x="3"
                    y="13"
                    width="18"
                    height="8"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Visual Modular Builder
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                Flexible, block-based sections that update cleanly without code.
                Assemble hero banners, product carousels, social proof, and
                bundle offers in minutes.
              </p>
            </div>

            {/* Mini Studio UI */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-center shadow-2xs">
                <div className="mx-auto mb-1.5 h-5 w-8 rounded bg-emerald-50" />
                <span className="text-[11px] font-semibold text-slate-900">
                  Hero Block
                </span>
              </div>
              <div className="rounded-lg border border-emerald-500 bg-white p-2.5 text-center shadow-2xs">
                <div className="mx-auto mb-1.5 h-5 w-8 rounded bg-emerald-500/20" />
                <span className="text-[11px] font-semibold text-emerald-600">
                  Product Grid
                </span>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-center shadow-2xs">
                <div className="mx-auto mb-1.5 h-5 w-8 rounded bg-blue-50" />
                <span className="text-[11px] font-semibold text-slate-900">
                  Sticky CTA
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Sub-Second Performance (Narrow) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md md:col-span-5 sm:p-8">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M13 2L4 14H12L11 22L20 10H12L13 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Sub-Second Performance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Edge-cached pages built for higher conversion and lower bounce
                rates across every mobile device.
              </p>
            </div>

            {/* Mini Speed Bar */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">
                  Edge Response Time
                </span>
                <span className="font-heading font-bold text-emerald-600">
                  180ms
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-[92%] rounded-full bg-linear-to-r from-emerald-500 to-sky-500" />
              </div>
              <div className="mt-2 text-[11px] text-slate-600">
                99/100 Core Web Vitals out of the box
              </div>
            </div>
          </div>

          {/* Card 3: Real-Time Shopify Sync (Narrow) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md md:col-span-5 sm:p-8">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M21 12A9 9 0 0 0 6.7 4.7L3 8M3 3V8H8M3 12A9 9 0 0 0 17.3 19.3L21 16M21 21V16H16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Real-Time Shopify Sync
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Products, variants, collections, and inventory stay automatically
                in sync—no manual CSVs or stale prices.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">
                  Inventory &amp; Variants
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">
                  Collections &amp; Pricing
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Custom Subdomains & Branding (Wide) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md md:col-span-7 sm:p-8">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sky-500">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M3.6 9H20.4M3.6 15H20.4M12 3C14.5 5.7 15.8 8.8 15.8 12C15.8 15.2 14.5 18.3 12 21C9.5 18.3 8.2 15.2 8.2 12C8.2 8.8 9.5 5.7 12 3Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Custom Subdomains &amp; Branding
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                Full control over your storefront look, feel, and domain. Launch
                dedicated campaign drops or full brand storefronts on your own
                subdomain with SSL included.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900">
                yourbrand.stackstore.app
              </span>
              <span className="text-xs text-slate-500">or</span>
              <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                shop.yourbrand.com
              </span>
              <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 border border-slate-200">
                Auto SSL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

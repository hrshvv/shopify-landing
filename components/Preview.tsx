"use client";

import React, { useState } from "react";

interface StoreVariant {
  label: string;
  price: string;
}

interface StoreSample {
  id: string;
  tab: string;
  brand: string;
  subdomain: string;
  badge: string;
  title: string;
  description: string;
  rating: string;
  reviews: string;
  accentBg: string;
  accentText: string;
  variants: StoreVariant[];
}

const STORE_SAMPLES: StoreSample[] = [
  {
    id: "skincare",
    tab: "Skincare PDP",
    brand: "VERDANT.",
    subdomain: "verdant.stackstore.app",
    badge: "Bestseller",
    title: "Hydra-Calm Barrier Serum",
    description:
      "Fast-absorbing niacinamide and squalane serum built for sensitive skin. Instant variant switching with zero page reload.",
    rating: "4.9",
    reviews: "1,240 reviews",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-600",
    variants: [
      { label: "30ml Bottle", price: "$48" },
      { label: "50ml Jumbo", price: "$68" },
      { label: "2-Pack Bundle", price: "$86" },
    ],
  },
  {
    id: "coffee",
    tab: "Coffee Drop",
    brand: "ROASTLAB",
    subdomain: "roastlab.stackstore.app",
    badge: "Small Batch",
    title: "Single-Origin Ethiopia Reserve",
    description:
      "Light-roast washed heirloom beans with notes of bergamot and white peach. Roasted to order and synced live with Shopify.",
    rating: "4.95",
    reviews: "680 reviews",
    accentBg: "bg-blue-50",
    accentText: "text-blue-600",
    variants: [
      { label: "Whole Bean · 340g", price: "$24" },
      { label: "Pour Over · 340g", price: "$24" },
      { label: "2-Bag Subscription", price: "$42" },
    ],
  },
  {
    id: "carry",
    tab: "Tech Carry",
    brand: "NOMADIC",
    subdomain: "nomadic.stackstore.app",
    badge: "New Arrival",
    title: "AeroTech 22L Daypack",
    description:
      "Weatherproof recycled ripstop nylon with a suspended 16-inch laptop vault and magnetic quick-access pockets.",
    rating: "4.88",
    reviews: "915 reviews",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-600",
    variants: [
      { label: "Obsidian Slate", price: "$165" },
      { label: "Sage Moss", price: "$165" },
      { label: "Pack + Tech Pouch", price: "$198" },
    ],
  },
];

export function Preview() {
  const [activeStoreId, setActiveStoreId] = useState<string>("skincare");
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [bagCount, setBagCount] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const activeStore =
    STORE_SAMPLES.find((s) => s.id === activeStoreId) ?? STORE_SAMPLES[0];
  const activeVariant =
    activeStore.variants[selectedVariantIdx] ?? activeStore.variants[0];

  const handleStoreSwitch = (id: string) => {
    setActiveStoreId(id);
    setSelectedVariantIdx(0);
    setJustAdded(false);
  };

  const handleAddToBag = () => {
    setBagCount((c) => c + 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <section
      id="live-demo"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
            Interactive Storefront Preview
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#010110] sm:text-[42px] sm:leading-12">
            Experience a{" "}
            <span className="text-slate-500">Stackstore storefront</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Switch templates, test instant variant selection, and preview
            desktop or mobile layouts—all running at edge speed.
          </p>
        </div>

        {/* Controls Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Template Tabs */}
          <div
            role="tablist"
            aria-label="Storefront templates"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1"
          >
            {STORE_SAMPLES.map((sample) => {
              const isActive = sample.id === activeStoreId;
              return (
                <button
                  key={sample.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleStoreSwitch(sample.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {sample.tab}
                </button>
              );
            })}
          </div>

          {/* Viewport Switcher */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                viewport === "desktop"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                viewport === "mobile"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* Browser Preview Frame */}
        <div className="mt-6 flex justify-center">
          <div
            className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] transition-all duration-300 ${
              viewport === "mobile" ? "max-w-100" : "max-w-5xl"
            }`}
          >
            {/* Browser Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div className="rounded-md border border-slate-200 bg-white px-3 py-0.5 text-xs font-semibold text-slate-900">
                {activeStore.subdomain}
              </div>
              <span className="hidden text-[11px] font-semibold text-emerald-600 sm:inline">
                Cached · 160ms
              </span>
            </div>

            {/* Storefront Body */}
            <div className="p-5 sm:p-8">
              {/* Store Nav */}
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="font-heading text-base font-extrabold tracking-tight text-slate-900">
                  {activeStore.brand}
                </span>
                <div className="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
                  <span>Bag</span>
                  <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold">
                    {bagCount}
                  </span>
                </div>
              </div>

              {/* Product Layout */}
              <div
                className={`grid gap-6 ${
                  viewport === "mobile"
                    ? "grid-cols-1"
                    : "grid-cols-1 md:grid-cols-12 md:items-center"
                }`}
              >
                {/* Product Visual */}
                <div
                  className={`${
                    viewport === "mobile" ? "" : "md:col-span-5"
                  } flex aspect-square items-center justify-center rounded-xl border border-slate-200 bg-linear-to-br from-slate-50 to-emerald-50/60 p-6`}
                >
                  <div className="text-center">
                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                      <svg
                        width="52"
                        height="52"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="text-emerald-600"
                      >
                        <path
                          d="M6 2L3 6V20A2 2 0 0 0 5 22H19A2 2 0 0 0 21 20V6L18 2H6Z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 6H21M16 10A4 4 0 0 1 8 10"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="mt-3 text-xs font-semibold text-slate-600">
                      Live Shopify Product Block
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div className={viewport === "mobile" ? "" : "md:col-span-7"}>
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${activeStore.accentBg} ${activeStore.accentText}`}
                    >
                      {activeStore.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      ★ {activeStore.rating} ({activeStore.reviews})
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-bold text-slate-900">
                    {activeStore.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeStore.description}
                  </p>

                  {/* Variant Selector */}
                  <div className="mt-5">
                    <div className="text-xs font-semibold text-slate-900">
                      Select Option
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeStore.variants.map((variant, idx) => {
                        const selected = idx === selectedVariantIdx;
                        return (
                          <button
                            key={variant.label}
                            type="button"
                            onClick={() => setSelectedVariantIdx(idx)}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                              selected
                                ? "border-emerald-600 bg-emerald-50 text-emerald-600"
                                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            {variant.label} · {variant.price}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Add to Bag CTA */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleAddToBag}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#010110] px-6 py-3 text-xs font-medium text-white shadow-xs transition-all hover:bg-emerald-600 active:scale-99"
                    >
                      {justAdded
                        ? "Added to Bag ✓"
                        : `Add to Bag — ${activeVariant.price}`}
                    </button>
                    <span className="text-xs font-medium text-slate-600">
                      Instant Shopify checkout ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

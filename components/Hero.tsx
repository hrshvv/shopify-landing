"use client";

import React, { useEffect, useState } from "react";

export function Hero() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <section className="border-b border-[#EEEEEE] bg-white">
      {/* 50/50 Asymmetric Split Hero (Privy-inspired layout + Stackstore Emerald/Slate system) */}
      <div className="grid w-full grid-cols-1 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-12">
        {/* Left Column: Editorial Headline + Pill CTAs */}
        <div className="flex flex-col justify-center px-4 py-14 sm:px-6 sm:py-20 lg:col-span-6 lg:px-10 lg:py-24 xl:px-14">
          <div className="max-w-xl">
            {/* Two-tone tight-tracked headline inspired by Privy (58px / -1.74px tracking) */}
            <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-[#010110] sm:text-5xl lg:text-[56px] lg:leading-15">
              Build custom Shopify storefronts—
              <span className="text-slate-500">
                without touching theme code.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Design your storefront in a visual studio, connect your Shopify
              catalog, and launch sub-second, custom-branded pages on your own
              subdomain.
            </p>

            {/* Pill CTAs (100px radius) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#live-demo"
                className="inline-flex items-center justify-center rounded-full bg-[#010110] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-emerald-600"
              >
                Try Live Demo
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-[#010110]/20 bg-white px-6 py-3 text-sm font-medium text-[#010110] transition-all hover:border-[#010110] hover:bg-slate-50"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Full-height Emerald/Sky Gradient Canvas + Overlapping Desktop & Tall Mobile Mockups */}
        <div className="relative flex min-h-135 items-end justify-center overflow-hidden border-t border-[#EEEEEE] bg-linear-to-br from-emerald-100 via-sky-100 to-emerald-200 pt-10 pr-0 pl-4 sm:min-h-150 sm:pt-14 sm:pl-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-16 lg:pl-10">
          {/* Subtle atmospheric mesh glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
          />

          {/* Stage for overlapping Desktop (back-right) + Tall Phone (front-left/bottom) */}
          <div className="relative flex h-full w-full items-end justify-start pb-0">
            {/* Background Desktop Browser Mockup: frosted glass outer shell + white inner screen */}
            <div
              className={`absolute top-2 right-[-6%] w-[86%] rounded-tl-3xl rounded-bl-3xl border border-white/60 bg-white/35 p-2.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.2)] backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:top-4 sm:right-[-8%] sm:w-[82%] sm:p-3 ${
                entered
                  ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                  : "translate-x-16 translate-y-6 scale-95 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-tl-2xl rounded-bl-2xl border border-white/80 bg-white">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-[#EEEEEE] bg-slate-50/80 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>
                <div className="rounded-md border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-600">
                  yourbrand.stackstore.app
                </div>
                <span className="text-[10px] font-semibold text-emerald-600">
                  180ms
                </span>
              </div>

              {/* Studio / Storefront Dashboard Body */}
              <div className="p-6 pl-20 sm:pl-36 lg:pl-44">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      Storefront Performance
                    </div>
                    <div className="mt-0.5 font-heading text-2xl font-bold text-[#010110]">
                      99 / 100 Speed
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">
                    Edge Live
                  </span>
                </div>

                {/* Mini Bar Chart */}
                <div className="mt-6 flex h-28 items-end gap-2 border-b border-slate-100 pb-2">
                  {[38, 52, 46, 68, 62, 78, 74, 88, 94, 100].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-[3px] ${
                        i >= 7 ? "bg-emerald-600" : "bg-slate-300/70"
                      }`}
                    />
                  ))}
                </div>

                {/* Synced Catalog Rows */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between rounded-sm border border-[#EEEEEE] bg-slate-50 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[#010110]">
                      Daily Barrier Serum
                    </span>
                    <span className="font-semibold text-emerald-600">
                      Synced · $48
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-sm border border-[#EEEEEE] bg-slate-50 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[#010110]">
                      Refill Duo Bundle
                    </span>
                    <span className="font-semibold text-emerald-600">
                      Synced · $86
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-sm border border-[#EEEEEE] bg-slate-50 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[#010110]">
                      Botanical Mist 100ml
                    </span>
                    <span className="font-semibold text-emerald-600">
                      Synced · $34
                    </span>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* Foreground Overlapping Tall Mobile Storefront Mockup: frosted glass outer bezel + white inner screen */}
            <div
              className={`relative z-10 mt-8 mb-10 ml-2 h-[480px] w-64 rounded-[42px] border border-white/70 bg-white/40 p-2.5 shadow-[0_28px_60px_-12px_rgba(15,23,42,0.24)] backdrop-blur-md transition-all delay-150 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mt-16 sm:mb-14 sm:ml-6 sm:h-[510px] sm:w-68 ${
                entered
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-24 scale-95 opacity-0"
              }`}
            >
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/80 bg-white">
              <div>
                {/* Phone Status Bar */}
                <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-semibold text-[#010110]">
                  <span>9:41</span>
                  <span className="h-3.5 w-14 rounded-full bg-slate-900" />
                  <span>5G</span>
                </div>

                {/* Mobile Storefront Screen */}
                <div className="px-4 pt-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="font-heading text-xs font-extrabold tracking-tight text-[#010110]">
                      VERDANT<span className="text-emerald-600">.</span>
                    </span>
                    <span className="rounded-full bg-[#010110] px-2.5 py-0.5 text-[9px] font-semibold text-white">
                      Bag (2)
                    </span>
                  </div>

                  {/* Product Showcase Card */}
                  <div className="mt-3.5 flex h-36 items-center justify-center rounded-xl border border-slate-200 bg-linear-to-br from-slate-50 to-emerald-50">
                    <div className="text-center">
                      <div className="mx-auto h-16 w-10 rounded-lg border border-slate-300 bg-white shadow-2xs" />
                      <span className="mt-2 block text-[10px] font-medium text-slate-600">
                        30ml · In stock
                      </span>
                    </div>
                  </div>

                  {/* Product Title & Price */}
                  <div className="mt-4">
                    <div className="text-sm font-bold text-[#010110]">
                      Daily Barrier Serum
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      Weightless botanical hydration
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      <span className="rounded-sm border border-emerald-600 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">
                        $48
                      </span>
                      <span className="rounded-sm border border-slate-200 px-2.5 py-1 text-[10px] text-slate-600">
                        $68
                      </span>
                      <span className="rounded-sm border border-slate-200 px-2.5 py-1 text-[10px] text-slate-600">
                        $86
                      </span>
                    </div>
                  </div>

                  {/* Order Summary Mini Box */}
                  <div className="mt-4 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50 p-3 text-[11px]">
                    <div className="flex items-center justify-between text-slate-500">
                      <span>Shipping</span>
                      <span className="font-medium text-emerald-600">Free</span>
                    </div>
                    <div className="flex items-center justify-between font-semibold text-[#010110]">
                      <span>Total</span>
                      <span>$48.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom CTA + iOS Home Bar */}
              <div className="px-4 pb-3">
                <div className="rounded-full bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white shadow-xs">
                  Express Checkout
                </div>
                <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-slate-900/20" />
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

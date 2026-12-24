"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ShopifyWordmark } from "./hero/ShopifyWordmark";

const SHOPIFY_TARGET = 6.1;
const MAKEMYSHOP_TARGET = 1.9;

interface MobileProductPreviewProps {
  loaded: boolean;
  progress: number;
  variant: "shopify" | "makemyshop";
}

function MobileProductPreview({
  loaded,
  progress,
  variant,
}: MobileProductPreviewProps) {
  const showChrome = variant === "makemyshop" ? progress > 0.1 : progress > 0.25;
  const showImage = variant === "makemyshop" ? progress > 0.25 : progress > 0.58;
  const showDetails = variant === "makemyshop" ? progress > 0.48 : progress > 0.82;
  const isFast = variant === "makemyshop";

  return (
    <div className="relative mx-auto shrink-0">
      {/* Ambient ground shadow under phone */}
      <div
        aria-hidden="true"
        className={`absolute -inset-x-3 -bottom-4 h-10 rounded-full blur-xl ${
          isFast ? "bg-[#00A854]/25" : "bg-zinc-900/15"
        }`}
      />

      {/* Brushed Titanium Pro Max outer frame with chamfered highlight */}
      <div className="relative w-[236px] rounded-[40px] bg-gradient-to-br from-zinc-400 via-zinc-700 to-zinc-500 p-[2.5px] shadow-[0_32px_70px_-14px_rgba(10,10,10,0.38),0_8px_20px_-4px_rgba(10,10,10,0.2)] sm:w-[252px]">
        {/* Antenna bands on titanium frame */}
        <span
          aria-hidden="true"
          className="absolute top-10 left-0 h-[2px] w-[3px] bg-zinc-800/70"
        />
        <span
          aria-hidden="true"
          className="absolute top-10 right-0 h-[2px] w-[3px] bg-zinc-800/70"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-10 left-0 h-[2px] w-[3px] bg-zinc-800/70"
        />
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-10 h-[2px] w-[3px] bg-zinc-800/70"
        />

        {/* Ultra-thin black glass display bezel */}
        <div className="relative rounded-[37.5px] bg-[#080808] p-[3px] ring-1 ring-white/20">
          {/* Left hardware buttons: Action button + Volume Up + Volume Down */}
          <span
            aria-hidden="true"
            className="absolute top-16 -left-[5px] h-4 w-[2.5px] rounded-l bg-gradient-to-b from-zinc-300 to-zinc-600"
          />
          <span
            aria-hidden="true"
            className="absolute top-24 -left-[5px] h-7 w-[2.5px] rounded-l bg-gradient-to-b from-zinc-300 to-zinc-600"
          />
          <span
            aria-hidden="true"
            className="absolute top-33 -left-[5px] h-7 w-[2.5px] rounded-l bg-gradient-to-b from-zinc-300 to-zinc-600"
          />
          {/* Right hardware buttons: Power + Camera Control */}
          <span
            aria-hidden="true"
            className="absolute top-26 -right-[5px] h-11 w-[2.5px] rounded-r bg-gradient-to-b from-zinc-300 to-zinc-600"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-24 -right-[4.5px] h-8 w-[2px] rounded-r bg-zinc-500/90"
          />

          {/* Inner OLED Display */}
          <div className="relative flex min-h-[472px] flex-col justify-between overflow-hidden rounded-[34.5px] bg-white text-[#0A0A0A] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] sm:min-h-[492px]">
            {/* Subtle glass diagonal sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-55"
            />

            {/* iOS Status Bar + Compact Dynamic Island */}
            <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5">
              <span className="font-mono text-[8.5px] font-semibold tracking-tight text-[#0A0A0A]">
                9:41
              </span>
              <div
                aria-hidden="true"
                className="relative flex h-3 w-13 items-center justify-end rounded-full bg-[#080808] px-1.5 ring-1 ring-white/10"
              >
                {/* Front TrueDepth lens glint */}
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-indigo-950 via-blue-900 to-sky-400/60 ring-1 ring-zinc-800" />
              </div>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="flex items-end gap-[1px]">
                  <span className="h-1 w-[1.5px] rounded-full bg-[#0A0A0A]" />
                  <span className="h-1.5 w-[1.5px] rounded-full bg-[#0A0A0A]" />
                  <span className="h-2 w-[1.5px] rounded-full bg-[#0A0A0A]" />
                </span>
                <span className="h-2 w-3.5 rounded-[2.5px] border border-[#0A0A0A]/80 p-[1px]">
                  <span className="block h-full w-full rounded-[1px] bg-[#0A0A0A]" />
                </span>
              </div>
            </div>

            {/* Browser URL + Live Load Bar */}
            <div
              className={`relative px-3 pb-2 ${
                isFast
                  ? "border-b border-zinc-100 bg-white/90 backdrop-blur-md"
                  : "border-b border-zinc-100"
              }`}
            >
              <div className="flex items-center justify-between rounded-md bg-zinc-100/90 px-2 py-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
                <span className="flex items-center gap-1.5 font-mono text-[8px] text-zinc-500">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      loaded
                        ? isFast
                          ? "bg-[#00A854] shadow-[0_0_6px_#00A854]"
                          : "bg-amber-500"
                        : "animate-pulse bg-zinc-400"
                    }`}
                  />
                  {isFast
                    ? "atelier.makemyshop.app"
                    : "atelier-theme.myshopify.com"}
                </span>
              </div>
              <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-zinc-100">
                <div
                  className={`h-full transition-all duration-100 ${
                    isFast
                      ? "bg-[#00A854] shadow-[0_0_8px_rgba(0,168,84,0.6)]"
                      : "bg-[#DC2626]"
                  }`}
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>

            {/* Storefront Content: Modern Full-Bleed Sneaker Flagship (MakeMyShop) vs Basic Template (Shopify) */}
            {isFast ? (
              <div className="flex flex-1 flex-col justify-between bg-white">
                {/* Full-bleed framed studio stage */}
                <div className="relative mx-2 mt-1.5 h-56 overflow-hidden rounded-2xl bg-[#F3F4F6] ring-1 ring-zinc-200/80">
                  {showImage ? (
                    <>
                      <Image
                        src="/images/product-sneaker.jpg"
                        alt="Court 01 Leather & Suede Sneaker"
                        fill
                        sizes="252px"
                        className="scale-105 object-cover object-center"
                        priority
                      />
                      {/* Floating glass top bar */}
                      <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/85 font-mono text-[9px] text-[#0A0A0A] shadow-xs backdrop-blur-md">
                          ‹
                        </span>
                        <span className="rounded-full bg-white/85 px-2.5 py-1 font-heading text-[8.5px] font-bold tracking-[0.18em] text-[#0A0A0A] uppercase shadow-xs backdrop-blur-md">
                          Atelier
                        </span>
                        <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#00A854] px-2 font-mono text-[8px] font-bold text-[#0A0A0A] shadow-xs">
                          Bag 1
                        </span>
                      </div>

                      {/* Floating rating pill */}
                      <div className="absolute right-2.5 bottom-3 z-10">
                        <span className="rounded-full bg-white/90 px-2 py-0.5 font-mono text-[7.5px] font-semibold text-[#0A0A0A] shadow-xs backdrop-blur-md">
                          ★ 4.9
                        </span>
                      </div>

                      {/* Bottom editorial progress indicator */}
                      <div
                        aria-hidden="true"
                        className="absolute bottom-3.5 left-3 z-10 flex items-center gap-1"
                      >
                        <span className="h-[2.5px] w-6 rounded-full bg-[#0A0A0A]" />
                        <span className="h-[2.5px] w-2 rounded-full bg-[#0A0A0A]/25" />
                        <span className="h-[2.5px] w-2 rounded-full bg-[#0A0A0A]/25" />
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full w-full animate-pulse flex-col items-center justify-center gap-2 bg-zinc-100 p-4">
                      <div className="h-20 w-20 rounded-xl bg-zinc-200" />
                      <span className="font-mono text-[7.5px] text-zinc-500">
                        Streaming...
                      </span>
                    </div>
                  )}
                </div>

                {/* Light Flagship Product Sheet */}
                <div className="relative z-10 flex flex-1 flex-col justify-between px-3.5 pt-3 pb-2 text-left">
                  {showDetails ? (
                    <>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[7.5px] font-bold tracking-[0.14em] text-[#008A45] uppercase">
                            Edition 04 · Calfskin
                          </span>
                          <span className="font-mono text-[7.5px] text-zinc-400">
                            310g · Gum Sole
                          </span>
                        </div>

                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <p className="font-heading text-[16px] font-bold tracking-tight text-[#0A0A0A]">
                            Court 01
                          </p>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[14px] font-bold text-[#0A0A0A]">
                              ₹8,490
                            </span>
                            <span className="text-[8.5px] text-zinc-400 line-through">
                              ₹9,990
                            </span>
                          </div>
                        </div>

                        {/* Colorway selector row */}
                        <div className="mt-2 flex items-center justify-between">
                          <span className="font-mono text-[8px] text-zinc-500">
                            Cream / Emerald
                          </span>
                          <div className="flex items-center gap-1.5">
                            {[
                              "bg-[#00A854]",
                              "bg-[#E7E3DA]",
                              "bg-zinc-700",
                            ].map((bg, idx) => (
                              <span
                                key={bg}
                                className={`h-3 w-3 rounded-full border ${
                                  idx === 0
                                    ? "border-[#0A0A0A] ring-1 ring-[#0A0A0A]/30 ring-offset-1 ring-offset-white"
                                    : "border-zinc-200"
                                } ${bg}`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Sleek UK size grid */}
                        <div className="mt-2.5 grid grid-cols-5 gap-1">
                          {["7", "8", "9", "10", "11"].map((sz, idx) => (
                            <span
                              key={sz}
                              className={`flex h-6 items-center justify-center rounded-lg font-mono text-[8px] font-semibold ${
                                idx === 2
                                  ? "bg-[#0A0A0A] text-white shadow-xs"
                                  : "bg-zinc-100 text-zinc-700"
                              }`}
                            >
                              {sz}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Flagship emerald action bar */}
                      <div className="mt-3 flex items-center gap-1.5">
                        <span className="flex h-8 flex-1 items-center justify-between rounded-full bg-[#00A854] px-3.5 text-[9.5px] font-bold text-[#0A0A0A] shadow-[0_4px_16px_rgba(0,168,84,0.35)]">
                          <span>Buy Now</span>
                          <span className="font-mono text-[10px]">→</span>
                        </span>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-[11px] font-semibold text-[#0A0A0A]">
                          +
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="animate-pulse space-y-2.5 py-1">
                      <div className="h-2 w-20 rounded bg-zinc-200" />
                      <div className="h-4 w-32 rounded bg-zinc-200" />
                      <div className="grid grid-cols-5 gap-1 pt-1">
                        {[0, 1, 2, 3, 4].map((n) => (
                          <div key={n} className="h-6 rounded-lg bg-zinc-200" />
                        ))}
                      </div>
                      <div className="h-8 rounded-full bg-zinc-300" />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="bg-white">
                  <div className="bg-[#0A0A0A] py-1 text-center font-sans text-[7px] font-medium tracking-wide text-white uppercase">
                    Free shipping on orders over ₹2,999
                  </div>
                  <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-1.5">
                    {showChrome ? (
                      <>
                        <span className="text-[9px] text-zinc-500">☰ Menu</span>
                        <span className="font-heading text-[10px] font-bold tracking-[0.12em] text-[#0A0A0A] uppercase">
                          Atelier
                        </span>
                        <span className="text-[8.5px] text-zinc-600 underline">
                          Cart (1)
                        </span>
                      </>
                    ) : (
                      <div className="flex w-full animate-pulse items-center justify-between">
                        <div className="h-2 w-6 bg-zinc-200" />
                        <div className="h-2.5 w-14 bg-zinc-200" />
                        <div className="h-2 w-7 bg-zinc-200" />
                      </div>
                    )}
                  </div>
                  {/* Dated breadcrumb + urgency app bar */}
                  <div className="border-b border-zinc-200 bg-zinc-50 px-3 py-1 text-[6.5px] text-zinc-500">
                    Home / Footwear / Sneakers / Court-01
                  </div>
                  <div className="border-b border-zinc-200 bg-zinc-100 px-3 py-0.5 text-center text-[6.5px] font-medium text-zinc-600">
                    18 people are viewing this item right now
                  </div>
                </div>

                {/* Clunky basic Shopify image box + thumbnail strip */}
                <div className="mx-3 mt-1.5">
                  <div className="relative flex h-28 items-center justify-center overflow-hidden border-2 border-zinc-300 bg-white">
                    {showImage ? (
                      <>
                        <Image
                          src="/images/product-sneaker.jpg"
                          alt="Court 01 Leather & Suede Sneaker"
                          fill
                          sizes="220px"
                          className="object-cover object-center opacity-90"
                          priority
                        />
                        <span className="absolute top-1 left-1 bg-[#0A0A0A] px-1.5 py-0.5 text-[6.5px] font-bold text-white uppercase">
                          Sale
                        </span>
                        <span className="absolute top-1/2 left-1 -translate-y-1/2 border border-zinc-400 bg-white/95 px-1 text-[8px] text-zinc-700">
                          &lsaquo;
                        </span>
                        <span className="absolute top-1/2 right-1 -translate-y-1/2 border border-zinc-400 bg-white/95 px-1 text-[8px] text-zinc-700">
                          &rsaquo;
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full animate-pulse flex-col items-center justify-center gap-1.5 bg-zinc-100 p-3">
                        <div className="h-12 w-12 bg-zinc-200" />
                        <span className="font-mono text-[7px] text-zinc-400">
                          Blocking Liquid &amp; apps...
                        </span>
                      </div>
                    )}
                  </div>
                  {showImage ? (
                    <div className="mt-1 grid grid-cols-4 gap-1">
                      {[0, 1, 2, 3].map((t) => (
                        <div
                          key={t}
                          className={`h-5 border bg-zinc-200/80 ${
                            t === 0 ? "border-zinc-900" : "border-zinc-300"
                          }`}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* Cluttered basic Shopify theme PDP */}
                <div className="relative px-3 py-1.5 text-left">
                  {showDetails ? (
                    <>
                      <p className="font-mono text-[6.5px] text-zinc-400">
                        SKU: ATL-CRT-01-WHT
                      </p>
                      <p className="text-[11px] font-semibold text-[#0A0A0A]">
                        Court 01 Leather &amp; Suede Sneaker
                      </p>
                      <p className="text-[7.5px] text-zinc-500">
                        ★★★★☆ <span className="underline">(214 reviews)</span>
                      </p>

                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="text-[11.5px] font-bold text-[#0A0A0A]">
                          ₹8,490.00
                        </span>
                        <span className="text-[8px] text-zinc-400 line-through">
                          ₹9,990.00
                        </span>
                      </div>
                      <p className="text-[6.5px] text-zinc-500">
                        Tax included. Shipping calculated at checkout.
                      </p>

                      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                        <div>
                          <span className="block text-[7px] text-zinc-600">
                            Size:
                          </span>
                          <div className="mt-0.5 flex items-center justify-between border border-zinc-400 bg-white px-1.5 py-0.5 text-[8px] text-zinc-800">
                            <span>UK 9</span>
                            <span className="text-[7px]">▾</span>
                          </div>
                        </div>
                        <div>
                          <span className="block text-[7px] text-zinc-600">
                            Qty:
                          </span>
                          <div className="mt-0.5 flex items-center justify-between border border-zinc-400 bg-white px-1.5 py-0.5 text-[8px] text-zinc-800">
                            <span>1</span>
                            <span className="text-[7px]">▾</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-1.5 flex flex-col gap-1">
                        <span className="flex h-6 items-center justify-center bg-[#0A0A0A] text-[8px] font-semibold tracking-wider text-white uppercase">
                          Add to cart
                        </span>
                        <span className="text-center text-[7px] text-zinc-600 underline">
                          More payment options
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between border border-zinc-300 bg-zinc-100 px-2 py-1 text-[6.5px] text-zinc-600">
                        <span>This site uses cookies.</span>
                        <span className="bg-[#0A0A0A] px-1.5 py-0.5 text-white">
                          Accept
                        </span>
                      </div>

                      {/* Floating chat widget clutter */}
                      <span className="absolute right-2.5 bottom-8 border border-zinc-300 bg-white px-2 py-0.5 text-[7px] font-semibold text-[#0A0A0A] shadow-sm">
                        💬 Chat with us
                      </span>
                    </>
                  ) : (
                    <div className="animate-pulse space-y-2.5 py-1">
                      <div className="h-2.5 w-full rounded bg-zinc-200" />
                      <div className="h-2.5 w-3/4 rounded bg-zinc-200" />
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <div className="h-5 bg-zinc-200" />
                        <div className="h-5 bg-zinc-200" />
                      </div>
                      <div className="h-6 bg-zinc-300" />
                    </div>
                  )}
                </div>
              </>
            )}

            {/* iOS Home Indicator */}
            <div className="flex justify-center pt-1 pb-2" aria-hidden="true">
              <span className="h-1 w-20 rounded-full bg-[#0A0A0A]/80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DigitalTimer({
  seconds,
  tone,
  done,
}: {
  seconds: number;
  tone: "slow" | "fast";
  done: boolean;
}) {
  const isSlow = tone === "slow";
  return (
    <div className="relative flex w-full max-w-[216px] flex-col items-center">
      {/* Tactile stopwatch crown */}
      <div
        aria-hidden="true"
        className="h-1.5 w-7 rounded-t-md border border-b-0 border-zinc-400/70 bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300"
      />
      {/* Brushed aluminum outer casing */}
      <div className="w-full rounded-2xl border border-zinc-300/90 bg-gradient-to-b from-white via-zinc-100 to-zinc-200 p-2 shadow-[0_14px_28px_-8px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]">
        {/* Recessed LCD screen */}
        <div className="relative overflow-hidden rounded-xl border border-zinc-300/90 bg-gradient-to-b from-[#ECEFEC] to-[#F7F9F7] px-4 py-3 shadow-[inset_0_3px_7px_rgba(0,0,0,0.09)]">
          {/* Glass reflection strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/55 to-transparent"
          />

          <div className="relative flex items-center justify-between font-mono text-[8.5px] font-semibold tracking-widest text-zinc-500 uppercase">
            <span>Load Time</span>
            <span className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  done
                    ? isSlow
                      ? "bg-[#DC2626] shadow-[0_0_6px_rgba(220,38,38,0.7)]"
                      : "bg-[#00A854] shadow-[0_0_6px_rgba(0,168,84,0.8)]"
                    : "animate-pulse bg-amber-400"
                }`}
              />
              {done ? "Done" : "Running"}
            </span>
          </div>

          <div className="relative mt-1 flex items-baseline justify-center gap-1.5">
            <span
              className={`font-mono text-[34px] font-bold leading-none tracking-tight tabular-nums sm:text-[38px] ${
                isSlow
                  ? "text-[#DC2626] drop-shadow-[0_1px_1px_rgba(220,38,38,0.15)]"
                  : "text-[#00A854] drop-shadow-[0_1px_1px_rgba(0,168,84,0.2)]"
              }`}
            >
              {seconds.toFixed(1)}
            </span>
            <span
              className={`font-mono text-[13px] font-bold ${
                isSlow ? "text-[#DC2626]" : "text-[#00A854]"
              }`}
            >
              Sec
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Side-by-side interactive speed comparison between standard Shopify Liquid themes and MakeMyShop. */
export function ComparisonSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [runId, setRunId] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setHasStarted(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setElapsed(SHOPIFY_TARGET));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    const start = performance.now();
    const simDurationMs = 3400;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / simDurationMs);
      setElapsed(t * SHOPIFY_TARGET);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hasStarted, runId]);

  const shopifyTime = Math.min(SHOPIFY_TARGET, elapsed);
  const makemyshopTime = Math.min(MAKEMYSHOP_TARGET, elapsed);
  const shopifyProgress = shopifyTime / SHOPIFY_TARGET;
  const makemyshopProgress = makemyshopTime / MAKEMYSHOP_TARGET;
  const shopifyDone = shopifyTime >= SHOPIFY_TARGET - 0.01;
  const makemyshopDone = makemyshopTime >= MAKEMYSHOP_TARGET - 0.01;

  return (
    <section
      ref={sectionRef}
      id="comparison"
      aria-labelledby="comparison-heading"
      className="w-full bg-white px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto w-full">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#00A854] px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#0A0A0A] uppercase">
              <span aria-hidden="true" className="text-[10px] tracking-tight">
                ::
              </span>
              <span>Speed Proof</span>
            </span>

            <h2
              id="comparison-heading"
              className="font-heading mt-6 max-w-2xl text-[34px] font-[450] leading-[1.08] tracking-tight text-[#0A0A0A] sm:text-[44px] lg:text-[50px]"
            >
              Three second pages win hearts.
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-zinc-600 sm:text-base">
              Every second counts. A three second delay can raise bounce rate by
              32 percent, and five seconds can raise it by 90 percent. MakeMyShop
              storefronts render under two seconds on real devices, keeping
              shoppers engaged and ready to buy.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setHasStarted(true);
                setRunId((n) => n + 1);
              }}
              className="inline-flex cursor-pointer items-center gap-2 border border-zinc-200 bg-white px-4 py-3 font-mono text-[12px] font-medium text-[#0A0A0A] shadow-2xs transition-colors hover:border-[#0A0A0A] hover:bg-zinc-50"
            >
              <span aria-hidden="true">↻</span>
              <span>Replay test</span>
            </button>

            <a
              href="#live-demo"
              className="group inline-flex items-center justify-between gap-4 bg-[#0A0A0A] px-5.5 py-3 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-[#00A854] hover:text-[#0A0A0A]"
            >
              <span>Request a demo</span>
              <span
                aria-hidden="true"
                className="text-[11px] transition-transform group-hover:translate-x-0.5"
              >
                ▶
              </span>
            </a>
          </div>
        </div>

        {/* Two Side-by-Side Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* Left Card: Standard Shopify Liquid Theme */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/90 bg-[#FAFAFA] p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] sm:p-8">
            {/* Header strip */}
            <div className="relative mb-7 flex items-center justify-between border-b border-zinc-200/80 pb-4">
              <span className="font-mono text-[10.5px] font-semibold tracking-widest text-zinc-500 uppercase">
                01 / Liquid Theme
              </span>
              <div className="inline-flex items-center rounded-full border border-white bg-white/95 px-4 py-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
                <span className="text-[16px] font-medium text-[#0A0A0A]">
                  <ShopifyWordmark />
                </span>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-center">
              <MobileProductPreview
                loaded={shopifyDone}
                progress={shopifyProgress}
                variant="shopify"
              />

              <div className="flex w-full flex-1 flex-col items-center gap-6 text-center">
                {/* Elevated Breakdown Card */}
                <div className="w-full max-w-[216px] space-y-2.5 rounded-2xl border border-white/90 bg-white/90 p-4 text-left shadow-[0_12px_28px_-10px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className="text-zinc-500">Liquid Render</span>
                    <span className="font-semibold text-[#0A0A0A]">2.8s</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className="text-zinc-500">App Scripts</span>
                    <span className="font-semibold text-[#DC2626]">+3.3s</span>
                  </div>
                  <div className="border-t border-zinc-100 pt-2.5">
                    <span className="inline-flex w-full items-center justify-center rounded-lg border border-orange-200/80 bg-gradient-to-b from-orange-50 to-orange-100/80 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-orange-950 shadow-2xs">
                      Slow Shopper Experience
                    </span>
                  </div>
                </div>

                {/* Hardware Stopwatch */}
                <DigitalTimer
                  seconds={shopifyTime}
                  tone="slow"
                  done={shopifyDone}
                />
              </div>
            </div>
          </div>

          {/* Right Card: MakeMyShop React Storefront */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(10,10,10,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] sm:p-8">
            {/* Subtle neutral dot matrix */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.22]"
              style={{
                backgroundImage:
                  "radial-gradient(#9CA69C 0.8px, transparent 0.8px)",
                backgroundSize: "12px 12px",
              }}
            />

            {/* Header strip */}
            <div className="relative mb-7 flex items-center justify-between border-b border-zinc-200/80 pb-4">
              <span className="inline-flex items-center gap-1.5 bg-[#00A854] px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-widest text-[#0A0A0A] uppercase shadow-xs">
                02 / React + JSON
              </span>
              <div className="inline-flex items-center gap-2 rounded-full border border-white bg-white/95 px-4 py-1.5 shadow-[0_4px_14px_rgba(0,168,84,0.14)] backdrop-blur-sm">
                <svg
                  viewBox="0 0 32 32"
                  className="h-4.5 w-4.5 shrink-0"
                  aria-hidden="true"
                >
                  <polygon
                    points="16,3 28,9.5 16,16 4,9.5"
                    fill="#00B85C"
                  />
                  <polygon
                    points="4,9.5 16,16 16,29 4,22.5"
                    fill="#0A0A0A"
                  />
                  <polygon
                    points="28,9.5 28,22.5 16,29 16,16"
                    fill="#008A45"
                  />
                </svg>
                <span className="font-heading text-[15px] font-bold tracking-tight text-[#0A0A0A]">
                  MakeMyShop
                </span>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-center">
              <MobileProductPreview
                loaded={makemyshopDone}
                progress={makemyshopProgress}
                variant="makemyshop"
              />

              <div className="flex w-full flex-1 flex-col items-center gap-6 text-center">
                {/* Elevated Breakdown Card */}
                <div className="w-full max-w-[216px] space-y-2.5 rounded-2xl border border-white bg-white/92 p-4 text-left shadow-[0_14px_30px_-10px_rgba(0,168,84,0.18),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className="text-zinc-500">Edge HTML + JSON</span>
                    <span className="font-semibold text-[#0A0A0A]">0.4s</span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10.5px]">
                    <span className="text-zinc-500">React Hydration</span>
                    <span className="font-semibold text-[#008A45]">1.5s</span>
                  </div>
                  <div className="border-t border-zinc-100 pt-2.5">
                    <span className="inline-flex w-full items-center justify-center rounded-lg bg-[#00A854] px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#0A0A0A] shadow-[0_4px_12px_rgba(0,168,84,0.28)]">
                      3.2× Faster Experience
                    </span>
                  </div>
                </div>

                {/* Hardware Stopwatch */}
                <DigitalTimer
                  seconds={makemyshopTime}
                  tone="fast"
                  done={makemyshopDone}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

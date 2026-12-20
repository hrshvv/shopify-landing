"use client";

import React, { useState } from "react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Stackstore", href: "#comparison" },
  { label: "Live Demo", href: "#live-demo" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EEEEEE] bg-white/95 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14">
        <a
          href="#"
          aria-label="Stackstore home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <Logo showBadge={true} />
        </a>

        {/* Centered Nav Links (Privy-style clean spacing) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#010110]/75 transition-colors hover:text-[#010110]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Utility link + 100px Pill Button */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#live-demo"
            className="text-sm font-medium text-[#010110]/80 transition-colors hover:text-[#010110]"
          >
            Studio
          </a>
          <a
            href="#get-started"
            className="inline-flex items-center justify-center rounded-full border border-[#010110]/20 bg-white px-5 py-2 text-sm font-medium text-[#010110] transition-all hover:border-[#010110] hover:bg-slate-50"
          >
            Get started
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-sm border border-[#EEEEEE] p-2 text-[#010110] transition-colors hover:bg-slate-50 md:hidden"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EEEEEE] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#010110]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#EEEEEE] pt-3">
              <a
                href="#live-demo"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-center text-sm font-medium text-[#010110] hover:bg-slate-50"
              >
                Try Live Demo
              </a>
              <a
                href="#get-started"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#010110] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-emerald-600"
              >
                Get started
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

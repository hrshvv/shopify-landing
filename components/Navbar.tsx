"use client";

import React, { useState } from "react";

const NAV_LINKS = [
  { label: "Product", href: "#product", hasDropdown: true },
  { label: "Templates", href: "#templates" },
  { label: "Edge Speed", href: "#speed" },
  { label: "Resources", href: "#resources", hasDropdown: true },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Shopify App", href: "#shopify-app" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm">
      <div className="relative flex h-17.5 w-full items-center justify-between px-4 sm:px-5 lg:px-6">
        {/* Left: Logo */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[#0A0A0A] focus:outline-none"
        >
          {/* Geometric 3-block mark inspired by clean architectural SaaS marks */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="9" height="8" fill="#0A0A0A" />
            <rect x="13" y="3" width="9" height="8" fill="#00D06C" />
            <rect x="2" y="13" width="20" height="8" fill="#0A0A0A" />
            <rect x="5" y="15.5" width="6" height="3" fill="#FFFFFF" />
          </svg>
          <span className="font-heading text-xl font-bold tracking-tight">
            MakeMyShop
          </span>
        </a>

        {/* Center: Nav Links */}
        <nav className="hidden items-center gap-8 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-center gap-1 text-[15px] font-medium text-[#18181B] transition-colors hover:text-[#00A854]"
            >
              {item.label}
              {item.hasDropdown && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="text-zinc-400"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="square"
                  />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Right: Docs + Log in + Get started */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#docs"
            className="group inline-flex items-center gap-1 px-3 py-2 text-[15px] font-medium text-[#18181B] transition-colors hover:text-[#0A0A0A]"
          >
            <span>Docs</span>
            <span
              aria-hidden="true"
              className="inline-block w-0 overflow-hidden text-[13px] opacity-0 transition-all duration-300 ease-out group-hover:w-3.5 group-hover:opacity-100"
            >
              ↗
            </span>
          </a>
          <a
            href="#login"
            className="group relative inline-block text-[15px] font-medium text-[#18181B]"
          >
            <span className="relative z-10 block bg-[#F4F4F5] px-4.5 py-2.5 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-[#00A854] group-hover:text-[#0A0A0A]">
              Log in
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 -left-1.25 h-full w-1.25 origin-top-right -skew-y-45 bg-[#008C46] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.25 left-0 h-1.25 w-full origin-top-left -skew-x-45 bg-[#007339] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
            </span>
          </a>
          <a
            href="#get-started"
            className="group relative inline-block text-[15px] font-medium text-white"
          >
            <span className="relative z-10 block bg-[#0A0A0A] px-4.5 py-2.5 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-[#1C1D1C]">
              Get started
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 -left-1.25 h-full w-1.25 origin-top-right -skew-y-45 bg-[#525552] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.25 left-0 h-1.25 w-full origin-top-left -skew-x-45 bg-[#3A3D3A] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
              />
            </span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 text-zinc-900 lg:hidden"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {mobileOpen ? (
              <path d="M6 6L18 18M18 6L6 18" />
            ) : (
              <path d="M4 7H20M4 12H20M4 17H20" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-800 hover:text-[#00A854]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-2.5 border-t border-zinc-100 pt-4">
            <a
              href="#login"
              className="flex-1 bg-[#F4F4F5] px-4 py-2.5 text-center text-sm font-medium text-[#18181B]"
            >
              Log in
            </a>
            <a
              href="#get-started"
              className="flex-1 bg-[#0A0A0A] px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import React from "react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      {/* Final Conversion CTA */}
      <section
        id="get-started"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-radial-[ellipse_70%_70%_at_50%_0%] from-emerald-50 to-transparent"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
              Ready in minutes
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#010110] sm:text-[42px] sm:leading-12">
              Launch your faster{" "}
              <span className="text-slate-500">Shopify storefront today</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Connect your catalog, design with modular blocks, and publish a
              sub-second storefront on your own subdomain.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#live-demo"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#010110] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-emerald-600 hover:shadow-md sm:w-auto"
              >
                Get started free
              </a>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#010110]/20 bg-white px-7 py-3.5 text-sm font-medium text-[#010110] transition-colors hover:border-[#010110] hover:bg-slate-50 sm:w-auto"
              >
                Explore workflow
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Light Footer Bar */}
      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <Logo showBadge={true} size="sm" />

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#features"
              className="transition-colors hover:text-slate-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-slate-900"
            >
              How It Works
            </a>
            <a
              href="#live-demo"
              className="transition-colors hover:text-slate-900"
            >
              Live Demo
            </a>
          </nav>

          <p className="text-xs text-slate-500">
            © 2026 Stackstore. Built for Shopify merchants.
          </p>
        </div>
      </div>
    </footer>
  );
}

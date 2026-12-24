"use client";

import React from "react";
import SlitTypeFaq, { type FaqItem } from "@/components/ui/slit-type-faq";

const MAKEMYSHOP_FAQS: FaqItem[] = [
  {
    question: "How does Shopify Import work without touching my live theme?",
    answer:
      "MakeMyShop connects to your Shopify Storefront API and reads your products, collections, variants, and pages in minutes. Your existing Liquid theme stays untouched while your new React storefront runs alongside it.",
  },
  {
    question: "How do I customise layouts with simple JSON?",
    answer:
      "Every page is described in a clean JSON schema—defining hero blocks, product grids, banners, and copy. Update any field in JSON and MakeMyShop renders the changes instantly without code deployments.",
  },
  {
    question: "Do I own the React components MakeMyShop generates?",
    answer:
      "Yes. Every section compiles into clean, reusable React components. Your engineering team can extend, version, and customise components directly whenever you want full code-level control.",
  },
  {
    question: "What can I manage from the MakeMyShop Dashboard?",
    answer:
      "Manage products, orders, store settings, and your JSON layout config from a single unified workspace—complete with live preview and one-click publishing.",
  },
  {
    question: "How does the Backend API keep my store in sync?",
    answer:
      "One secure API handles Shopify authentication, real-time inventory webhooks, and JSON-to-component resolution with edge caching so your storefront stays fast and always up to date.",
  },
  {
    question: "Can I launch on my own custom domain or subdomain?",
    answer:
      "Yes. Publish to yourbrand.makemyshop.app or point your own custom domain with automatic SSL and global edge delivery out of the box.",
  },
];

/** MakeMyShop FAQ section powered by SlitTypeFaq. */
export function FaqSection() {
  return (
    <div id="faq" className="w-full bg-white px-6 pt-6 sm:px-8 sm:pt-8 lg:px-10 lg:pt-10">
      <span className="inline-flex items-center gap-2 bg-[#00A854] px-3 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#0A0A0A] uppercase">
        <span aria-hidden="true" className="text-[10px] tracking-tight">
          ::
        </span>
        <span>FAQs</span>
      </span>

      <SlitTypeFaq
        items={MAKEMYSHOP_FAQS}
        headline={"Common\nquestions"}
        defaultOpen={[]}
        intro={null}
        search={false}
        copyLinks={false}
        className="
          pt-5! pb-10! sm:pt-6! sm:pb-14! lg:pb-16!
          [&_.stf-wrap]:px-0!
          [&_.stf-list]:mt-10! sm:[&_.stf-list]:mt-12!
          [&_.stf-row]:min-h-12! [&_.stf-row]:py-3! [&_.stf-row]:text-[16px]! sm:[&_.stf-row]:text-[18px]!
          [&_.stf-cell]:h-8! [&_.stf-cell]:w-8!
          [&_.stf-plus]:h-4! [&_.stf-plus]:w-4!
          [&_.stf-answer]:pb-5!
          [&_.stf-text]:text-[15px]!
          [&_.stf-contact]:mt-8!
          [&_.stf-contact_p]:text-[clamp(18px,1.8cqi,26px)]!
          [&_.stf-cta]:min-h-10.5! [&_.stf-cta]:text-sm!
        "
        theme="light"
        palette={{
          paper: "#FFFFFF",
          ink: "#0A0A0A",
          onInk: "#FFFFFF",
        }}
        contact={{
          prompt: "Still have a question?",
          label: "Email MakeMyShop",
          href: "mailto:hello@makemyshop.app",
        }}
        displayFont="var(--font-heading)"
        textFont="var(--font-sans)"
      />
    </div>
  );
}

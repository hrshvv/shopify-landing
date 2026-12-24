"use client";

import React from "react";
import HalftoneWordmarkFooter, {
  type FooterColumn,
} from "@/components/ui/halftone-wordmark-footer";

const MAKEMYSHOP_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Shopify Import", href: "#how-it-works" },
      { label: "JSON Builder", href: "#how-it-works" },
      { label: "React Components", href: "#how-it-works" },
      { label: "Backend API", href: "#docs" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Templates", href: "#templates" },
      { label: "Edge Speed", href: "#speed" },
      { label: "Showcase", href: "#showcase" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Dashboard", href: "#login" },
      { label: "hello@makemyshop.app", href: "mailto:hello@makemyshop.app" },
    ],
  },
];

/** MakeMyShop site footer powered by the interactive HalftoneWordmarkFooter. */
export function Footer() {
  return (
    <div className="w-full bg-white px-4 sm:px-5 lg:px-6">
      <HalftoneWordmarkFooter
        wordmark="MakeMyShop"
        label="MakeMyShop"
        meta="©2026 · Shopify Storefronts in React"
        columns={MAKEMYSHOP_COLUMNS}
        preset="paper"
        palette={{
          background: "#FFFFFF",
          ink: "#8A948D",
          warm: "#00B85C",
        }}
        grain={0.18}
        wordmarkScaleY={1.25}
        height="410px"
      />
    </div>
  );
}

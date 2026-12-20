"use client";

import React from "react";
import HorizontalFeatureReveal, {
  type FeatureRevealProperty,
} from "@/components/ui/horizontal-feature-reveal";

const STEP_IMAGES = [
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='860' viewBox='0 0 640 860'%3E%3Cdefs%3E%3ClinearGradient id='g1' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23D1FAE5'/%3E%3Cstop offset='100%25' stop-color='%23E0F2FE'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='860' fill='url(%23g1)'/%3E%3Crect x='56' y='130' width='528' height='600' rx='28' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='2'/%3E%3Crect x='96' y='184' width='156' height='32' rx='16' fill='%23ECFDF5' stroke='%23A7F3D0'/%3E%3Ctext x='174' y='205' font-family='sans-serif' font-size='14' font-weight='700' fill='%23059669' text-anchor='middle'%3EShopify Sync%3C/text%3E%3Ctext x='96' y='268' font-family='sans-serif' font-size='28' font-weight='700' fill='%230F172A'%3E142 Products Connected%3C/text%3E%3Ctext x='96' y='302' font-family='sans-serif' font-size='16' fill='%2364748B'%3E480 variants · Real-time inventory%3C/text%3E%3Crect x='96' y='348' width='448' height='84' rx='16' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='124' y='386' font-family='sans-serif' font-size='16' font-weight='600' fill='%230F172A'%3EDaily Barrier Serum%3C/text%3E%3Ctext x='124' y='412' font-family='sans-serif' font-size='14' fill='%23059669'%3EIn stock · Synced 2s ago%3C/text%3E%3Crect x='96' y='452' width='448' height='84' rx='16' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='124' y='490' font-family='sans-serif' font-size='16' font-weight='600' fill='%230F172A'%3ERefill Duo Bundle%3C/text%3E%3Ctext x='124' y='516' font-family='sans-serif' font-size='14' fill='%23059669'%3EIn stock · Synced 2s ago%3C/text%3E%3Crect x='96' y='556' width='448' height='84' rx='16' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='124' y='594' font-family='sans-serif' font-size='16' font-weight='600' fill='%230F172A'%3EBotanical Mist 100ml%3C/text%3E%3Ctext x='124' y='620' font-family='sans-serif' font-size='14' fill='%23059669'%3EIn stock · Synced 2s ago%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='860' viewBox='0 0 640 860'%3E%3Cdefs%3E%3ClinearGradient id='g2' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23E0F2FE'/%3E%3Cstop offset='100%25' stop-color='%23D1FAE5'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='860' fill='url(%23g2)'/%3E%3Crect x='56' y='130' width='528' height='600' rx='28' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='2'/%3E%3Crect x='96' y='184' width='156' height='32' rx='16' fill='%23EFF6FF' stroke='%23BFDBFE'/%3E%3Ctext x='174' y='205' font-family='sans-serif' font-size='14' font-weight='700' fill='%232563EB' text-anchor='middle'%3EVisual Studio%3C/text%3E%3Ctext x='96' y='268' font-family='sans-serif' font-size='28' font-weight='700' fill='%230F172A'%3EModular Page Blocks%3C/text%3E%3Ctext x='96' y='302' font-family='sans-serif' font-size='16' fill='%2364748B'%3EDrag, style, and publish without Liquid%3C/text%3E%3Crect x='96' y='348' width='214' height='164' rx='18' fill='%23ECFDF5' stroke='%2310B981' stroke-width='2'/%3E%3Ctext x='120' y='400' font-family='sans-serif' font-size='17' font-weight='700' fill='%23059669'%3EHero Banner%3C/text%3E%3Ctext x='120' y='430' font-family='sans-serif' font-size='14' fill='%23475569'%3EActive Block%3C/text%3E%3Crect x='330' y='348' width='214' height='164' rx='18' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='354' y='400' font-family='sans-serif' font-size='17' font-weight='700' fill='%230F172A'%3EProduct Grid%3C/text%3E%3Ctext x='354' y='430' font-family='sans-serif' font-size='14' fill='%2364748B'%3E4-Column Sync%3C/text%3E%3Crect x='96' y='534' width='448' height='140' rx='18' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='124' y='592' font-family='sans-serif' font-size='17' font-weight='700' fill='%230F172A'%3EVariant Picker %26amp; Sticky Bag%3C/text%3E%3Ctext x='124' y='624' font-family='sans-serif' font-size='14' fill='%23059669'%3EReady for mobile checkout%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='860' viewBox='0 0 640 860'%3E%3Cdefs%3E%3ClinearGradient id='g3' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23D1FAE5'/%3E%3Cstop offset='100%25' stop-color='%23A7F3D0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='860' fill='url(%23g3)'/%3E%3Crect x='56' y='130' width='528' height='600' rx='28' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='2'/%3E%3Crect x='96' y='184' width='156' height='32' rx='16' fill='%23ECFDF5' stroke='%23A7F3D0'/%3E%3Ctext x='174' y='205' font-family='sans-serif' font-size='14' font-weight='700' fill='%23059669' text-anchor='middle'%3EEdge Live%3C/text%3E%3Ctext x='96' y='268' font-family='sans-serif' font-size='28' font-weight='700' fill='%230F172A'%3Eshop.yourbrand.app%3C/text%3E%3Ctext x='96' y='302' font-family='sans-serif' font-size='16' fill='%2364748B'%3EGlobal CDN · Auto SSL · 180ms TTFB%3C/text%3E%3Crect x='96' y='356' width='448' height='150' rx='20' fill='%23ECFDF5'/%3E%3Ctext x='128' y='418' font-family='sans-serif' font-size='48' font-weight='800' fill='%23059669'%3E99 / 100%3C/text%3E%3Ctext x='128' y='462' font-family='sans-serif' font-size='16' font-weight='600' fill='%230F172A'%3ECore Web Vitals Performance%3C/text%3E%3Crect x='96' y='544' width='260' height='56' rx='28' fill='%23010110'/%3E%3Ctext x='226' y='578' font-family='sans-serif' font-size='16' font-weight='600' fill='%23FFFFFF' text-anchor='middle'%3EPublished Instantly%3C/text%3E%3C/svg%3E",
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='860' viewBox='0 0 640 860'%3E%3Cdefs%3E%3ClinearGradient id='g4' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23ECFDF5'/%3E%3Cstop offset='100%25' stop-color='%23DBEAFE'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='860' fill='url(%23g4)'/%3E%3Crect x='56' y='130' width='528' height='600' rx='28' fill='%23FFFFFF' stroke='%23E2E8F0' stroke-width='2'/%3E%3Crect x='96' y='184' width='168' height='32' rx='16' fill='%23ECFDF5' stroke='%23A7F3D0'/%3E%3Ctext x='180' y='205' font-family='sans-serif' font-size='14' font-weight='700' fill='%23059669' text-anchor='middle'%3EConversion Lift%3C/text%3E%3Ctext x='96' y='268' font-family='sans-serif' font-size='28' font-weight='700' fill='%230F172A'%3E%2B34%25 Checkout Rate%3C/text%3E%3Ctext x='96' y='302' font-family='sans-serif' font-size='16' fill='%2364748B'%3EIterate blocks and publish in one click%3C/text%3E%3Crect x='96' y='356' width='214' height='148' rx='18' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Ctext x='120' y='408' font-family='sans-serif' font-size='14' font-weight='600' fill='%2364748B'%3EMobile Bounce%3C/text%3E%3Ctext x='120' y='454' font-family='sans-serif' font-size='32' font-weight='800' fill='%230F172A'%3E-41%25%3C/text%3E%3Crect x='330' y='356' width='214' height='148' rx='18' fill='%23ECFDF5' stroke='%23A7F3D0'/%3E%3Ctext x='354' y='408' font-family='sans-serif' font-size='14' font-weight='600' fill='%23059669'%3EAdd-to-Bag%3C/text%3E%3Ctext x='354' y='454' font-family='sans-serif' font-size='32' font-weight='800' fill='%23059669'%3E%2B28%25%3C/text%3E%3Crect x='96' y='534' width='448' height='130' rx='18' fill='%23F8FAFC' stroke='%23E2E8F0'/%3E%3Crect x='128' y='610' width='44' height='32' rx='6' fill='%23CBD5E1'/%3E%3Crect x='188' y='590' width='44' height='52' rx='6' fill='%23CBD5E1'/%3E%3Crect x='248' y='576' width='44' height='66' rx='6' fill='%2310B981'/%3E%3Crect x='308' y='562' width='44' height='80' rx='6' fill='%23059669'/%3E%3Crect x='368' y='548' width='44' height='94' rx='6' fill='%23059669'/%3E%3C/svg%3E",
];

const WORKFLOW_PROPERTIES: FeatureRevealProperty[] = [
  {
    number: "01",
    no: "1",
    imgClass: "img-1",
    titleClass: "property-title-1",
    contentClass: "property-content-1",
    title: "Connect Your Store",
    image: STEP_IMAGES[0],
    paragraphs: [
      "Link your Shopify catalog in seconds with zero theme code or manual imports.",
      "Products, collections, pricing, and live inventory stay synced automatically.",
    ],
    triggers: {
      img: { start: "-10% top", end: "15% top" },
      no: { start: "-8% top", end: "4% top" },
      title: { start: "-8% top", end: "4% top" },
      content: { start: "-8% top", end: "4% top" },
    },
  },
  {
    number: "02",
    no: "2",
    imgClass: "img-2",
    titleClass: "property-title-2",
    contentClass: "property-content-2",
    title: "Design Visually",
    image: STEP_IMAGES[1],
    paragraphs: [
      "Build product and landing pages with modular blocks in a clean visual studio.",
      "Customize typography, colors, and layouts without writing Liquid.",
    ],
    triggers: {
      img: { start: "10% top", end: "50% top" },
      no: { start: "14% top", end: "24% top" },
      title: { start: "14% top", end: "24% top" },
      content: { start: "14% top", end: "24% top" },
    },
  },
  {
    number: "03",
    no: "3",
    imgClass: "img-3",
    titleClass: "property-title-3",
    contentClass: "property-content-3",
    title: "Launch at Edge Speed",
    image: STEP_IMAGES[2],
    paragraphs: [
      "Publish instantly to your custom subdomain with sub-second load times.",
      "Global edge caching keeps mobile shoppers converting from the very first tap.",
    ],
    triggers: {
      img: { start: "30% top", end: "65% top" },
      no: { start: "36% top", end: "46% top" },
      title: { start: "36% top", end: "46% top" },
      content: { start: "36% top", end: "46% top" },
    },
  },
  {
    number: "04",
    no: "4",
    imgClass: "img-4",
    titleClass: "property-title-4",
    contentClass: "property-content-4",
    title: "Convert & Scale",
    image: STEP_IMAGES[3],
    paragraphs: [
      "Turn faster mobile pages into higher add-to-bag rates and lower ad bounce.",
      "Update offers, bundles, and seasonal drops in seconds without touching theme code.",
    ],
    triggers: {
      img: { start: "55% top", end: "90% top" },
      no: { start: "60% top", end: "70% top" },
      title: { start: "60% top", end: "70% top" },
      content: { start: "60% top", end: "70% top" },
    },
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200 bg-slate-50 pt-20 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-600">
            How It Works
          </span>
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#010110] sm:text-[42px] sm:leading-12">
            From Shopify catalog to live storefront{" "}
            <span className="text-slate-500">in minutes</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Skip theme bottlenecks and developer queues. Scroll through the
            four-step workflow below.
          </p>
        </div>
      </div>

      <HorizontalFeatureReveal
        properties={WORKFLOW_PROPERTIES}
        bgColor="#F8FAFC"
        imageParallaxRange={24}
        cardGap={12}
      />
    </section>
  );
}

export interface CodeToken {
  text: string;
  color: string;
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  filename: string;
  rawCode: string;
  lines: CodeToken[][];
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: 1,
    title: "Shopify Import",
    description:
      "Connect your Shopify store and bring in your products, collections and pages in minutes.",
    ctaLabel: "Try Shopify Import",
    ctaHref: "#get-started",
    filename: "shopify_import.ts",
    rawCode: `// Import products, collections & pages
import { MakeMyShop } from "@makemyshop/sdk"

const client = new MakeMyShop({
  store: "verdant-skin.myshopify.com",
  token: process.env.SHOPIFY_TOKEN,
})

const imported = await client.importStore({
  resources: ["products", "collections", "pages"],
})

console.log(\`imported=\${imported.count}\`)`,
    lines: [
      [{ text: "// Import products, collections & pages", color: "#64748B" }],
      [
        { text: "import ", color: "#4ADE80" },
        { text: "{ MakeMyShop } ", color: "#E2E8F0" },
        { text: "from ", color: "#4ADE80" },
        { text: '"@makemyshop/sdk"', color: "#38BDF8" },
      ],
      [],
      [
        { text: "const ", color: "#4ADE80" },
        { text: "client ", color: "#E2E8F0" },
        { text: "= ", color: "#94A3B8" },
        { text: "new ", color: "#4ADE80" },
        { text: "MakeMyShop({", color: "#E2E8F0" },
      ],
      [
        { text: "  store: ", color: "#E2E8F0" },
        { text: '"verdant-skin.myshopify.com"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: "  token: ", color: "#E2E8F0" },
        { text: "process.env.SHOPIFY_TOKEN,", color: "#A7F3D0" },
      ],
      [{ text: "})", color: "#E2E8F0" }],
      [],
      [
        { text: "const ", color: "#4ADE80" },
        { text: "imported ", color: "#E2E8F0" },
        { text: "= ", color: "#94A3B8" },
        { text: "await ", color: "#4ADE80" },
        { text: "client.importStore({", color: "#E2E8F0" },
      ],
      [
        { text: "  resources: ", color: "#E2E8F0" },
        { text: '["products", "collections", "pages"]', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [{ text: "})", color: "#E2E8F0" }],
      [],
      [
        { text: "console.log(", color: "#E2E8F0" },
        { text: "`imported=${imported.count}`", color: "#38BDF8" },
        { text: ")", color: "#E2E8F0" },
      ],
    ],
  },
  {
    number: 2,
    title: "JSON Builder",
    description:
      "Define your layout and content in simple JSON, with no code changes needed.",
    ctaLabel: "Explore JSON Builder",
    ctaHref: "#live-demo",
    filename: "storefront.config.json",
    rawCode: `{
  "brand": "VERDANT",
  "theme": "emerald-minimal",
  "sections": [
    {
      "type": "hero-split",
      "headline": "Hydra-Calm Barrier Serum",
      "cta": "Shop Bestsellers"
    },
    {
      "type": "product-grid",
      "columns": 4,
      "instantVariants": true
    }
  ]
}`,
    lines: [
      [{ text: "{", color: "#E2E8F0" }],
      [
        { text: '  "brand"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"VERDANT"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '  "theme"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"emerald-minimal"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '  "sections"', color: "#4ADE80" },
        { text: ": [", color: "#E2E8F0" },
      ],
      [{ text: "    {", color: "#E2E8F0" }],
      [
        { text: '      "type"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"hero-split"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '      "headline"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"Hydra-Calm Barrier Serum"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '      "cta"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"Shop Bestsellers"', color: "#38BDF8" },
      ],
      [{ text: "    },", color: "#E2E8F0" }],
      [{ text: "    {", color: "#E2E8F0" }],
      [
        { text: '      "type"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: '"product-grid"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '      "columns"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: "4", color: "#A7F3D0" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: '      "instantVariants"', color: "#4ADE80" },
        { text: ": ", color: "#94A3B8" },
        { text: "true", color: "#38BDF8" },
      ],
      [{ text: "    }", color: "#E2E8F0" }],
      [{ text: "  ]", color: "#E2E8F0" }],
      [{ text: "}", color: "#E2E8F0" }],
    ],
  },
  {
    number: 3,
    title: "React Components",
    description:
      "Turn every section of your storefront into clean, reusable React components.",
    ctaLabel: "View React Components",
    ctaHref: "#get-started",
    filename: "StorefrontRenderer.tsx",
    rawCode: `// Render JSON sections as React components
import { Storefront, HeroSplit, ProductGrid } from "@makemyshop/react"
import config from "./storefront.config.json"

const registry = {
  "hero-split": HeroSplit,
  "product-grid": ProductGrid,
}

export function StorefrontRenderer() {
  return <Storefront config={config} components={registry} />
}`,
    lines: [
      [
        {
          text: "// Render JSON sections as React components",
          color: "#64748B",
        },
      ],
      [
        { text: "import ", color: "#4ADE80" },
        { text: "{ Storefront, HeroSplit, ProductGrid } ", color: "#E2E8F0" },
      ],
      [
        { text: "  from ", color: "#4ADE80" },
        { text: '"@makemyshop/react"', color: "#38BDF8" },
      ],
      [
        { text: "import ", color: "#4ADE80" },
        { text: "config ", color: "#E2E8F0" },
        { text: "from ", color: "#4ADE80" },
        { text: '"./storefront.config.json"', color: "#38BDF8" },
      ],
      [],
      [
        { text: "const ", color: "#4ADE80" },
        { text: "registry ", color: "#E2E8F0" },
        { text: "= {", color: "#94A3B8" },
      ],
      [
        { text: '  "hero-split": ', color: "#38BDF8" },
        { text: "HeroSplit,", color: "#E2E8F0" },
      ],
      [
        { text: '  "product-grid": ', color: "#38BDF8" },
        { text: "ProductGrid,", color: "#E2E8F0" },
      ],
      [{ text: "}", color: "#94A3B8" }],
      [],
      [
        { text: "export function ", color: "#4ADE80" },
        { text: "StorefrontRenderer() {", color: "#E2E8F0" },
      ],
      [
        { text: "  return ", color: "#4ADE80" },
        {
          text: "<Storefront config={config} components={registry} />",
          color: "#A7F3D0",
        },
      ],
      [{ text: "}", color: "#E2E8F0" }],
    ],
  },
  {
    number: 4,
    title: "Dashboard",
    description:
      "Manage products, orders, settings and your JSON config from one place.",
    ctaLabel: "Open Dashboard",
    ctaHref: "#get-started",
    filename: "dashboard.config.ts",
    rawCode: `// Unified workspace for store ops & config
import { createDashboard } from "@makemyshop/dashboard"

export const workspace = createDashboard({
  modules: ["products", "orders", "settings", "json-editor"],
  livePreview: true,
  instantPublish: true,
})`,
    lines: [
      [
        {
          text: "// Unified workspace for store ops & config",
          color: "#64748B",
        },
      ],
      [
        { text: "import ", color: "#4ADE80" },
        { text: "{ createDashboard } ", color: "#E2E8F0" },
        { text: "from ", color: "#4ADE80" },
        { text: '"@makemyshop/dashboard"', color: "#38BDF8" },
      ],
      [],
      [
        { text: "export const ", color: "#4ADE80" },
        { text: "workspace ", color: "#E2E8F0" },
        { text: "= ", color: "#94A3B8" },
        { text: "createDashboard({", color: "#E2E8F0" },
      ],
      [
        { text: "  modules: ", color: "#E2E8F0" },
        {
          text: '["products", "orders", "settings", "json-editor"]',
          color: "#38BDF8",
        },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: "  livePreview: ", color: "#E2E8F0" },
        { text: "true", color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: "  instantPublish: ", color: "#E2E8F0" },
        { text: "true", color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [{ text: "})", color: "#E2E8F0" }],
    ],
  },
  {
    number: 5,
    title: "Backend API",
    description:
      "One secure API for auth, data and JSON-to-component logic, so your storefront stays fast and in sync.",
    ctaLabel: "Explore Backend API",
    ctaHref: "#docs",
    filename: "api_client.ts",
    rawCode: `// Secure API for auth, data & JSON sync
import { api } from "@makemyshop/server"

export const handler = api.route({
  auth: "shopify-session",
  cache: "edge-stale-while-revalidate",
  resolve: async ({ storeId }) => {
    return api.getStorefrontState(storeId)
  },
})`,
    lines: [
      [
        {
          text: "// Secure API for auth, data & JSON sync",
          color: "#64748B",
        },
      ],
      [
        { text: "import ", color: "#4ADE80" },
        { text: "{ api } ", color: "#E2E8F0" },
        { text: "from ", color: "#4ADE80" },
        { text: '"@makemyshop/server"', color: "#38BDF8" },
      ],
      [],
      [
        { text: "export const ", color: "#4ADE80" },
        { text: "handler ", color: "#E2E8F0" },
        { text: "= ", color: "#94A3B8" },
        { text: "api.route({", color: "#E2E8F0" },
      ],
      [
        { text: "  auth: ", color: "#E2E8F0" },
        { text: '"shopify-session"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: "  cache: ", color: "#E2E8F0" },
        { text: '"edge-stale-while-revalidate"', color: "#38BDF8" },
        { text: ",", color: "#94A3B8" },
      ],
      [
        { text: "  resolve: ", color: "#E2E8F0" },
        { text: "async ({ storeId }) => {", color: "#A7F3D0" },
      ],
      [
        { text: "    return ", color: "#4ADE80" },
        { text: "api.getStorefrontState(storeId)", color: "#E2E8F0" },
      ],
      [{ text: "  },", color: "#E2E8F0" }],
      [{ text: "})", color: "#E2E8F0" }],
    ],
  },
];

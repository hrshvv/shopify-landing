export interface ModePalette {
  topStart: string;
  topEnd: string;
  frontStart: string;
  frontEnd: string;
  sideStart: string;
  sideEnd: string;
  inkDark: string;
  inkMuted: string;
  lineColor: string;
  dockColor: string;
  dockTint: string;
  badgeBg: string;
  badgeText: string;
  gridTint: string;
  gridMid: string;
}

export interface PrismPlacement {
  c: number;
  r: number;
  w: number;
  h: number;
  height: number;
}

export interface HeroMode {
  id: string;
  label: string;
  badge: string;
  description: string;
  palette: ModePalette;
  layout: [PrismPlacement, PrismPlacement, PrismPlacement, PrismPlacement];
  block1: {
    tag: string;
    subtag: string;
    topMetric: string;
  };
  block2: {
    topTitle: string;
    topSub: string;
    rightHeader: string;
    rightStatus: string;
    rightDomain: string;
    baseNumber: number;
    suffix: string;
    prefix?: string;
    mainSub: string;
  };
  block3: {
    label: string;
  };
  block4: {
    label: string;
  };
}

export const HERO_MODES: HeroMode[] = [
  {
    id: "studio",
    label: "Visual Studio",
    badge: "VISUAL STUDIO",
    description:
      "Design custom Shopify product and landing pages visually—zero Liquid or theme code.",
    palette: {
      topStart: "#86EFAC",
      topEnd: "#4ADE80",
      frontStart: "#00E074",
      frontEnd: "#00B85C",
      sideStart: "#00B259",
      sideEnd: "#008F47",
      inkDark: "#052E16",
      inkMuted: "#065F46",
      lineColor: "#ECFDF5",
      dockColor: "#00C865",
      dockTint: "#DCFCE7",
      badgeBg: "#DCFCE7",
      badgeText: "#047857",
      gridTint: "#ECFDF5",
      gridMid: "#BBF7D0",
    },
    block1: {
      tag: "SPEED",
      subtag: "TTFB",
      topMetric: "180ms",
    },
    block2: {
      topTitle: "Visual Studio",
      topSub: "Edge Engine",
      rightHeader: "STOREFRONT",
      rightStatus: "● LIVE",
      rightDomain: "makemyshop.app",
      baseNumber: 99.4,
      suffix: "%",
      mainSub: "Core Web Vitals",
    },
    block3: {
      label: "142 PRODUCTS SYNCED",
    },
    block4: {
      label: "4/4 BLOCKS PUBLISHED",
    },
    layout: [
      { c: 4, r: 8, w: 1, h: 1, height: 85 },
      { c: 5, r: 12, w: 1, h: 1, height: 155 },
      { c: 8, r: 14, w: 1, h: 1, height: 80 },
      { c: 6, r: 15, w: 1, h: 1, height: 54 },
    ],
  },
  {
    id: "sync",
    label: "Shopify Sync",
    badge: "SHOPIFY SYNC",
    description:
      "Products, variants, pricing, and live inventory stay synced with Shopify in real time.",
    palette: {
      topStart: "#F9A8D4",
      topEnd: "#F472B6",
      frontStart: "#E879F9",
      frontEnd: "#C026D3",
      sideStart: "#C026D3",
      sideEnd: "#9333EA",
      inkDark: "#4A044E",
      inkMuted: "#701A75",
      lineColor: "#FDF4FF",
      dockColor: "#C026D3",
      dockTint: "#FAE8FF",
      badgeBg: "#FAE8FF",
      badgeText: "#A21CAF",
      gridTint: "#FDF2FA",
      gridMid: "#F5D0FE",
    },
    block1: {
      tag: "WEBHOOK",
      subtag: "P95",
      topMetric: "12ms",
    },
    block2: {
      topTitle: "Shopify Sync",
      topSub: "Live Catalog",
      rightHeader: "CATALOG",
      rightStatus: "● SYNCED",
      rightDomain: "store.makemyshop",
      baseNumber: 482,
      suffix: "",
      mainSub: "Variants Active",
    },
    block3: {
      label: "LIVE INVENTORY",
    },
    block4: {
      label: "0 THEME FILES",
    },
    layout: [
      { c: 4, r: 9, w: 1, h: 1, height: 90 },
      { c: 5, r: 13, w: 1, h: 1, height: 150 },
      { c: 8, r: 15, w: 1, h: 1, height: 82 },
      { c: 6, r: 16, w: 1, h: 1, height: 56 },
    ],
  },
  {
    id: "edge",
    label: "Edge Delivery",
    badge: "EDGE DELIVERY",
    description:
      "Launch on your own custom subdomain with sub-second global edge caching built in.",
    palette: {
      topStart: "#93C5FD",
      topEnd: "#60A5FA",
      frontStart: "#3B82F6",
      frontEnd: "#2563EB",
      sideStart: "#2563EB",
      sideEnd: "#1D4ED8",
      inkDark: "#172554",
      inkMuted: "#1E3A8A",
      lineColor: "#EFF6FF",
      dockColor: "#2563EB",
      dockTint: "#DBEAFE",
      badgeBg: "#DBEAFE",
      badgeText: "#1D4ED8",
      gridTint: "#EFF6FF",
      gridMid: "#BFDBFE",
    },
    block1: {
      tag: "UPTIME",
      subtag: "GLOBAL",
      topMetric: "99.99%",
    },
    block2: {
      topTitle: "Edge Delivery",
      topSub: "Global CDN",
      rightHeader: "EDGE NODE",
      rightStatus: "● 38 REGIONS",
      rightDomain: "shop.yourbrand.com",
      baseNumber: 178,
      suffix: "ms",
      mainSub: "Median Load Time",
    },
    block3: {
      label: "AUTO SSL · DOMAIN",
    },
    block4: {
      label: "INSTANT CACHE",
    },
    layout: [
      { c: 4, r: 10, w: 1, h: 1, height: 86 },
      { c: 6, r: 14, w: 1, h: 1, height: 145 },
      { c: 8, r: 14, w: 1, h: 1, height: 80 },
      { c: 5, r: 12, w: 1, h: 1, height: 58 },
    ],
  },
  {
    id: "blocks",
    label: "Modular Blocks",
    badge: "MODULAR BLOCKS",
    description:
      "Compose hero banners, product grids, bundles, and sticky carts in minutes.",
    palette: {
      topStart: "#FDBA74",
      topEnd: "#FB923C",
      frontStart: "#F59E0B",
      frontEnd: "#D97706",
      sideStart: "#D97706",
      sideEnd: "#B45309",
      inkDark: "#451A03",
      inkMuted: "#78350F",
      lineColor: "#FFFBEB",
      dockColor: "#D97706",
      dockTint: "#FFEDD5",
      badgeBg: "#FFEDD5",
      badgeText: "#B45309",
      gridTint: "#FFFBEB",
      gridMid: "#FED7AA",
    },
    block1: {
      tag: "STUDIO",
      subtag: "READY",
      topMetric: "24+",
    },
    block2: {
      topTitle: "Modular Blocks",
      topSub: "Drag & Style",
      rightHeader: "SECTIONS",
      rightStatus: "● READY",
      rightDomain: "studio.makemyshop",
      baseNumber: 24,
      suffix: "x",
      mainSub: "Faster Page Launches",
    },
    block3: {
      label: "HERO · GRID · CART",
    },
    block4: {
      label: "MOBILE LAYOUTS",
    },
    layout: [
      { c: 4, r: 8, w: 1, h: 1, height: 80 },
      { c: 5, r: 11, w: 1, h: 1, height: 148 },
      { c: 8, r: 14, w: 1, h: 1, height: 82 },
      { c: 6, r: 15, w: 1, h: 1, height: 56 },
    ],
  },
  {
    id: "checkout",
    label: "Checkout Lift",
    badge: "CHECKOUT LIFT",
    description:
      "Turn faster mobile pages and instant variant switching into higher Shopify checkout rates.",
    palette: {
      topStart: "#DDD6FE",
      topEnd: "#C4B5FD",
      frontStart: "#8B5CF6",
      frontEnd: "#7C3AED",
      sideStart: "#7C3AED",
      sideEnd: "#5B21B6",
      inkDark: "#2E1065",
      inkMuted: "#4C1D95",
      lineColor: "#F5F3FF",
      dockColor: "#7C3AED",
      dockTint: "#EDE9FE",
      badgeBg: "#EDE9FE",
      badgeText: "#6D28D9",
      gridTint: "#F5F3FF",
      gridMid: "#DDD6FE",
    },
    block1: {
      tag: "BOUNCE",
      subtag: "MOBILE",
      topMetric: "-41%",
    },
    block2: {
      topTitle: "Checkout Lift",
      topSub: "Shopify Pay",
      rightHeader: "CONVERSION",
      rightStatus: "● ACTIVE",
      rightDomain: "pay.makemyshop.app",
      baseNumber: 34.2,
      prefix: "+",
      suffix: "%",
      mainSub: "Add-to-Bag Lift",
    },
    block3: {
      label: "INSTANT VARIANTS",
    },
    block4: {
      label: "ONE-TAP CART",
    },
    layout: [
      { c: 4, r: 9, w: 1, h: 1, height: 92 },
      { c: 6, r: 14, w: 1, h: 1, height: 152 },
      { c: 8, r: 15, w: 1, h: 1, height: 80 },
      { c: 5, r: 12, w: 1, h: 1, height: 56 },
    ],
  },
];

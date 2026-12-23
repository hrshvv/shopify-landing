import React from "react";

/** Inline Shopify shopping-bag icon paired with the lowercase italic wordmark. */
export function ShopifyWordmark() {
  return (
    <span className="inline-flex items-baseline gap-2 sm:gap-3">
      <svg
        viewBox="0 0 110 126"
        aria-hidden="true"
        className="inline-block h-[0.78em] w-auto self-center"
      >
        <path
          d="M44 33C44 16 51 6 59 6C65 6 69 13 70 25"
          fill="none"
          stroke="#5E8E3E"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M27 35C28 15 38 4 48 4C57 4 63 14 64 28"
          fill="none"
          stroke="#95BF47"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <polygon points="11,36 75,30 75,124 2,109" fill="#95BF47" />
        <polygon points="75,30 94,32 108,115 75,124" fill="#5E8E3E" />
        <path
          d="M52.5 57.5c-2.2-1.1-4.8-1.9-7.8-2.2-5.6-.5-9.2 2.4-9.6 6.2-.5 4.8 3.8 7.5 8.8 9.8 6.2 2.8 11 6.8 10.2 14.8-1 9.6-8.9 15.2-18.8 14.3-5.4-.5-10.2-2.4-13.2-4.6l3.4-8.4c2.9 2 6.8 3.6 10.8 4 4.2.4 7.3-1.5 7.6-4.9.4-4-2.6-6.2-8.2-8.8-7.1-3.3-11.2-7.4-10.5-14.6.9-8.8 8.4-14.6 18.4-13.7 4.8.4 8.6 1.9 11.1 3.5l-2.2 5z"
          fill="#FFFFFF"
        />
      </svg>
      <span className="font-medium italic tracking-tight text-[#0A0A0A]">
        shopify
      </span>
    </span>
  );
}

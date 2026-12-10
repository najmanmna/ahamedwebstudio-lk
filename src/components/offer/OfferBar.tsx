"use client";

import Link from "next/link";
import { OFFER_PATH, PRICE_NOW, PRICE_WAS } from "./config";
import { useOfferExpired } from "./useNow";

/** Slim announcement bar for the top of the homepage. Hides itself after the deadline. */
export default function OfferBar() {
  const expired = useOfferExpired();
  if (expired) return null;

  return (
    <Link
      href={OFFER_PATH}
      className="group flex h-10 items-center justify-center gap-2 bg-night px-4 text-[13.5px] text-white/75 no-underline sm:gap-3 sm:text-sm"
    >
      <span className="font-semibold text-white">Year-End Offer</span>
      <span className="hidden sm:inline">Complete online store for</span>
      <span className="font-semibold text-white">{PRICE_NOW}</span>
      <del className="hidden text-white/40 sm:inline">{PRICE_WAS}</del>
      <span className="inline-flex items-center gap-1 font-medium text-coral group-hover:underline group-hover:underline-offset-4">
        View offer
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-0.5">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

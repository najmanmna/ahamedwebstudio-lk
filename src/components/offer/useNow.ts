"use client";

import { useSyncExternalStore } from "react";
import { OFFER_DEADLINE } from "./config";

// One shared 1s ticker for every countdown on the page.
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) timer = setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

/**
 * Current time in whole seconds (ms), or null during SSR and hydration.
 * The server snapshot is null, so server and first client render match and
 * the real time only appears after hydration: no mismatch.
 */
export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000) * 1000,
    () => null
  );
}

/** true once the offer deadline has passed (false during SSR). */
export function useOfferExpired(): boolean {
  const now = useNow();
  return now !== null && now >= OFFER_DEADLINE;
}

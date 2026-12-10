"use client";

import { OFFER_DEADLINE } from "./config";
import { useNow } from "./useNow";

const UNITS = ["Days", "Hours", "Minutes", "Seconds"] as const;

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/** Live countdown to the offer deadline. Renders "--" until mounted (SSR-safe). */
export default function Countdown({ compact = false }: { compact?: boolean }) {
  const now = useNow();
  const parts = now === null ? null : split(OFFER_DEADLINE - now);
  const ended = now !== null && now >= OFFER_DEADLINE;

  if (ended) {
    return <p className="text-base font-semibold text-coral">This offer has ended.</p>;
  }

  return (
    <div>
      <p className="sr-only">Offer ends 31 December 2026 at 11:59 PM, Sri Lanka time.</p>
      <ol className={`flex ${compact ? "gap-1.5" : "gap-2 sm:gap-3"}`} aria-hidden="true">
        {UNITS.map((u, i) => (
          <li
            key={u}
            className={`flex flex-col items-center rounded-[10px] border border-border bg-white ${
              compact ? "min-w-12 px-2 py-1.5" : "min-w-[3.75rem] px-2.5 py-2 sm:min-w-[4.5rem] sm:py-2.5"
            }`}
          >
            <span
              className={`font-semibold tabular-nums leading-none text-[#16161A] [font-stretch:110%] ${
                compact ? "text-lg" : "text-2xl sm:text-3xl"
              }`}
            >
              {parts ? String(parts[i]).padStart(2, "0") : "--"}
            </span>
            <span className={`mt-1 text-[#8A8783] ${compact ? "text-[11px]" : "text-xs"}`}>{u}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

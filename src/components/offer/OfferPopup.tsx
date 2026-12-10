"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/prayerstop/icons";
import {
  HEADLINE_1, HEADLINE_2, OFFER_DEADLINE, OFFER_PATH, OFFER_WA_LINK, PRICE_NOW, PRICE_WAS, SCARCITY,
} from "./config";

const DELAY_MS = 6000;
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const STORAGE_KEY = "aws-yeo-popup"; // localStorage: { dismissed: true, at: <ms> }
const SESSION_KEY = "aws-yeo-popup-shown"; // sessionStorage: shown once per session

function recentlyDismissed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const { dismissed, at } = JSON.parse(raw) as { dismissed?: boolean; at?: number };
    return Boolean(dismissed && at && Date.now() - at < SNOOZE_MS);
  } catch {
    return false;
  }
}

/**
 * Year-End Offer popup. Once per session, after 6s or on exit intent (desktop
 * pointers only), whichever comes first. Dismissing snoozes it for 7 days.
 */
export default function OfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  // ── Decide whether and when to show ──
  useEffect(() => {
    if (pathname === OFFER_PATH) return;
    if (Date.now() >= OFFER_DEADLINE) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) || recentlyDismissed()) return;
    } catch {
      return; // storage blocked: stay quiet rather than show on every page view
    }

    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      cleanup();
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
      lastFocus.current = document.activeElement;
      setOpen(true);
    };

    const timer = setTimeout(show, DELAY_MS);
    // Exit intent: the pointer leaves through the top edge. Desktop only.
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) show();
    };
    if (desktop) document.addEventListener("mouseout", onOut);

    function cleanup() {
      clearTimeout(timer);
      document.removeEventListener("mouseout", onOut);
    }
    return cleanup;
  }, [pathname]);

  const dismiss = useCallback(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ dismissed: true, at: Date.now() })); } catch {}
    setOpen(false);
  }, []);

  // ── While open: lock scroll, Escape closes, keep focus inside ──
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open, dismiss]);

  if (!open || pathname === OFFER_PATH) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center p-3 sm:items-center sm:p-6">
      {/* Backdrop: click to dismiss */}
      <div
        className="absolute inset-0 bg-night/55 motion-safe:animate-offer-fade"
        onClick={dismiss}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="yeo-popup-title"
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-cream text-[#16161A] shadow-[0_40px_100px_-30px_rgba(20,21,25,0.6)] motion-safe:animate-offer-pop"
      >

        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close offer"
          className="absolute right-3 top-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full text-[#8A8783] transition-colors hover:bg-black/5 hover:text-[#16161A] focus-visible:outline-2 focus-visible:outline-coral"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="relative px-6 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
          <p className="text-sm font-medium text-ink-muted">Year-End Offer</p>
          <h2 id="yeo-popup-title" className="mt-2 text-[1.75rem] leading-[1.05] tracking-[-0.035em] text-[#16161A] sm:text-3xl">
            {HEADLINE_1}
            <br />
            {HEADLINE_2.replace(/\s*\S+$/, "")} <span className="text-coral">{HEADLINE_2.split(" ").pop()}</span>
          </h2>

          <div className="mt-5 flex items-baseline gap-3">
            <p className="text-3xl font-semibold tracking-tight [font-stretch:118%]">
              <span className="sr-only">Now </span>{PRICE_NOW}
            </p>
            <p className="text-[#8A8783]">
              <span className="sr-only">was </span><del>{PRICE_WAS}</del>
            </p>
          </div>
          <p className="mt-2 text-sm font-semibold text-coral">{SCARCITY}</p>

          <Link
            href={OFFER_PATH}
            onClick={dismiss}
            className="mt-6 flex h-12 items-center justify-center rounded-[10px] bg-[#16161A] px-5 font-medium text-white no-underline transition-colors hover:bg-[#2A2A30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
          >
            View the Offer
          </Link>
          <a
            href={OFFER_WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            className="mt-3 flex items-center justify-center gap-2 py-2 text-sm text-[#55554F] no-underline transition-colors hover:text-[#16161A]"
          >
            <WhatsAppIcon size={16} />
            or message us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

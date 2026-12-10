import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Countdown from "@/components/offer/Countdown";
import FaqAccordion from "@/components/offer/FaqAccordion";
import { WhatsAppIcon } from "@/components/prayerstop/icons";
import {
  CTA_LABEL, FAQS, HEADLINE_1, HEADLINE_2, INCLUDED, OFFER_PATH, OFFER_WA_LINK,
  PRICE_NOW, PRICE_SAVE, PRICE_WAS, SCARCITY, STORES, SUBHEAD,
} from "@/components/offer/config";

// Brand system only: cream base, ink text, one coral accent, charcoal (#141519)
// for dark bands. Same as the homepage; no extra accent palette.

const URL = `https://www.ahamedwebstudio.lk${OFFER_PATH}`;
const TITLE = "Year-End Online Store Package | Ahamed Web Studio";
const DESCRIPTION =
  "A complete, custom-designed e-commerce website. Built, launched and supported for LKR 95,000. Only 5 projects for January. Offer ends 31 December.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "en_LK",
    siteName: "Ahamed Web Studio",
    url: URL,
    title: "Your Online Store. Ready Before Avurudu.",
    description: DESCRIPTION,
    images: [{ url: "/og-online-stores.jpg", width: 1200, height: 630, alt: "Online stores by Ahamed Web Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Online Store. Ready Before Avurudu.",
    description: DESCRIPTION,
    images: ["/og-online-stores.jpg"],
  },
};

type IncludedId = (typeof INCLUDED)[number]["id"];

/**
 * Primary WhatsApp CTA. Two-line label so the long copy reads at a glance:
 * the action on top, the reason underneath. Ink on cream, white on charcoal.
 */
function CtaButton({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  const cut = CTA_LABEL.indexOf(" to ");
  const action = cut > 0 ? CTA_LABEL.slice(0, cut) : CTA_LABEL;
  const reason = cut > 0 ? CTA_LABEL.slice(cut + 1) : "";
  return (
    <a
      href={OFFER_WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={CTA_LABEL}
      className={`group inline-flex items-center gap-4 rounded-[14px] py-3 pl-3 pr-5 no-underline transition-[background-color,transform] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-coral motion-safe:hover:-translate-y-0.5 sm:pr-6 ${
        onDark
          ? "bg-white text-[#16161A] hover:bg-cream"
          : "bg-[#16161A] text-white shadow-[0_18px_40px_-20px_rgba(22,22,26,0.7)] hover:bg-[#232329]"
      } ${className}`}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-[#25D366] text-white">
        <WhatsAppIcon size={24} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col text-left leading-tight">
        <span className="text-[17px] font-semibold tracking-[-0.01em] sm:text-lg">{action}</span>
        {reason && (
          <span className={`mt-0.5 text-[14.5px] ${onDark ? "text-[#6B6B66]" : "text-white/60"}`}>{reason}</span>
        )}
      </span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ml-2 shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-1">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

/** Archivo's "&" reads like "Ɛ"; draw just that glyph in the system sans. */
function Amp({ text }: { text: string }) {
  const parts = text.split("&");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && <span className="font-[Helvetica_Neue,Arial,sans-serif]">&amp;</span>}
          {p}
        </span>
      ))}
    </>
  );
}

/* ── What's included: one small visual per item ── */
const VISUALS: Record<IncludedId, React.ReactNode> = {
  domain: (
    <div aria-hidden="true" className="w-full max-w-[300px] rounded-[10px] border border-[#E5E2DA] bg-white p-2.5 shadow-[0_12px_30px_-18px_rgba(22,22,26,0.35)]">
      <div className="flex items-center gap-2 rounded-md bg-[#F2F0EA] px-3 py-2 text-[14px] text-[#55554F]">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        <span>
          yourstore<span className="text-[#16161A]">.lk</span>
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        <span className="col-span-3 h-9 rounded bg-[#16161A]" />
        <span className="h-7 rounded bg-[#ECE9E2]" />
        <span className="h-7 rounded bg-[#ECE9E2]" />
        <span className="h-7 rounded bg-[#ECE9E2]" />
      </div>
    </div>
  ),
  // Real logos, taken from the Elvyn store build.
  payments: (
    <div className="flex items-center gap-4 sm:gap-6">
      <span className="grid h-[72px] w-[124px] place-items-center rounded-[12px] border border-[#E5E2DA] bg-white">
        <Image src="/offer/koko.png" alt="KOKO" width={201} height={64} className="h-7 w-auto" />
      </span>
      <span className="text-[15px] text-[#8A8783]">or</span>
      <span className="grid h-[72px] w-[150px] place-items-center rounded-[12px] border border-[#E5E2DA] bg-white">
        <Image src="/offer/mintpay.png" alt="Mintpay" width={612} height={160} className="h-6 w-auto" />
      </span>
    </div>
  ),
  support: (
    <p aria-hidden="true" className="flex items-baseline gap-2 text-[#16161A]">
      <span className="text-[5.5rem] font-semibold leading-none tracking-[-0.05em] [font-stretch:118%]">3</span>
      <span className="text-xl font-medium text-[#8A8783]">months</span>
    </p>
  ),
  checkout: (
    <ul aria-hidden="true" className="w-full max-w-[230px] space-y-1.5">
      {["Guest checkout", "Cash on delivery", "Bank transfer"].map((o, i) => (
        <li
          key={o}
          className={`flex items-center gap-2.5 rounded-lg border bg-white px-3 py-2 text-[14px] ${
            i === 0 ? "border-[#16161A] text-[#16161A]" : "border-[#E5E2DA] text-[#55554F]"
          }`}
        >
          <span className={`grid size-4 place-items-center rounded-full border-2 ${i === 0 ? "border-coral" : "border-[#C9C5BC]"}`}>
            {i === 0 && <span className="size-1.5 rounded-full bg-coral" />}
          </span>
          {o}
        </li>
      ))}
    </ul>
  ),
  design: (
    <p aria-hidden="true" className="leading-none text-[#16161A]">
      <span className="text-[5.5rem] font-semibold tracking-[-0.05em] [font-stretch:118%]">100</span>
      <span className="text-[3rem] font-semibold text-coral [font-stretch:118%]">%</span>
    </p>
  ),
};

// Two wide tiles on top, three below.
const SPAN: Record<IncludedId, string> = {
  domain: "lg:col-span-3",
  payments: "lg:col-span-3",
  support: "lg:col-span-2",
  checkout: "lg:col-span-2",
  design: "sm:col-span-2 lg:col-span-2",
};

/** "Your Online Store. Ready Before Avurudu." with the one coral word. */
function Headline() {
  const words = HEADLINE_2.split(" ");
  const last = words.pop();
  return (
    <>
      {HEADLINE_1}
      <br />
      {words.join(" ")} <span className="text-coral">{last}</span>
    </>
  );
}

export default function YearEndOfferPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── 1. Hero ── */}
        <section aria-labelledby="yeo-title" className="bg-cream px-5 pb-16 pt-32 sm:px-10 sm:pb-24 sm:pt-40">
          <div className="mx-auto max-w-[1120px]">
            <p className="text-[15px] font-medium text-ink-muted">Year-End Online Store Package</p>
            <h1
              id="yeo-title"
              className="mt-4 text-[2.5rem] leading-[1.02] tracking-[-0.04em] text-[#16161A] sm:text-6xl lg:text-[4.6rem]"
            >
              <Headline />
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-[#55554F] sm:text-xl">{SUBHEAD}</p>

            {/* Price */}
            <div className="mt-10">
              <p className="text-lg text-[#8A8783]">
                <span className="sr-only">Regular price </span>
                <del>{PRICE_WAS}</del>
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <p className="text-5xl font-semibold leading-none tracking-[-0.035em] text-[#16161A] [font-stretch:118%] sm:text-7xl">
                  <span className="sr-only">Offer price </span>
                  {PRICE_NOW}
                </p>
                <p className="text-lg font-semibold text-coral sm:text-xl">{PRICE_SAVE}</p>
              </div>
            </div>

            <CtaButton className="mt-9 w-full sm:w-auto" />

            {/* Urgency strip */}
            <div className="mt-12 flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg font-semibold text-[#16161A]">{SCARCITY}</p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                <p className="text-[15px] text-ink-muted">Offer Ends In</p>
                <Countdown />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. What's included ── */}
        <section aria-labelledby="yeo-included" className="border-t border-border bg-[#F5F4F0] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
              <h2 id="yeo-included" className="text-[2.2rem] leading-none tracking-[-0.04em] text-[#16161A] sm:text-[3.4rem]">
                What&rsquo;s included
              </h2>
              <p className="text-lg text-[#55554F]">All in the one price. Nothing extra to pay.</p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {INCLUDED.map((it) => (
                <li key={it.id} className={`flex flex-col overflow-hidden rounded-[16px] border border-[#E5E2DA] bg-cream ${SPAN[it.id]}`}>
                  <div className="flex h-44 items-center justify-center px-6 sm:h-48">{VISUALS[it.id]}</div>
                  <p className="mt-auto border-t border-[#ECE9E2] bg-white px-6 py-5 text-[17px] font-semibold leading-snug text-[#16161A]">
                    <Amp text={it.text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 3. Real stores ── */}
        <section aria-labelledby="yeo-stores" className="border-t border-border bg-cream px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2 id="yeo-stores" className="text-[2.2rem] leading-none tracking-[-0.04em] text-[#16161A] sm:text-[3.4rem]">
              Real stores we&rsquo;ve built
            </h2>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {STORES.map((st) => (
                <li key={st.name}>
                  <a
                    href={st.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
                  >
                    <span className="block aspect-[16/10] overflow-hidden rounded-[14px] bg-[#E5E2DA]">
                      <Image
                        src={st.image}
                        alt={`${st.name} online store homepage`}
                        width={1200}
                        height={750}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-3">
                      <span>
                        <span className="block text-lg font-semibold text-[#16161A] transition-colors group-hover:text-coral">{st.name}</span>
                        <span className="block text-[14.5px] text-[#8A8783]">{st.domain}</span>
                      </span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1.5 shrink-0 text-[#8A8783] transition-colors group-hover:text-coral">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 4. FAQ ── */}
        <section aria-labelledby="yeo-faq" className="border-t border-border bg-[#F5F4F0] px-5 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <h2 id="yeo-faq" className="mb-8 text-[2.2rem] leading-none tracking-[-0.04em] text-[#16161A] sm:text-[3.4rem]">
              Questions
            </h2>
            <div className="max-w-3xl">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </section>

        {/* ── 5. Final CTA ── */}
        <section aria-labelledby="yeo-final" className="bg-night px-5 py-20 text-white sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1120px]">
            <h2 id="yeo-final" className="max-w-3xl text-[2.2rem] leading-[1.04] tracking-[-0.04em] text-white sm:text-[3.4rem]">
              <Headline />
            </h2>
            <p className="mt-5 text-lg text-white/60">
              <span className="font-semibold text-white">{PRICE_NOW}</span>{" "}
              <del className="text-white/40">{PRICE_WAS}</del>. {SCARCITY}.
            </p>
            <CtaButton onDark className="mt-9 w-full sm:w-auto" />
            <p className="mt-5 text-[15px] text-white/55">Offer ends 31st December</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

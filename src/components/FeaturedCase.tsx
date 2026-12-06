"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useInView } from "./useInView";

// Facts come from the Elvyn codebase and the client's own review.
// The growth claim is qualitative by design: no figure has been agreed for publication.
// All features below exist in the Elvyn codebase (Sanity schemas, API routes, Studio tools).
const BUILT = [
  "Sanity CMS",
  "Card payments",
  "KOKO and Mintpay",
  "Promo codes",
  "Gift messages",
  "District delivery rates",
  "Order emails",
  "Orders dashboard",
];

/** Scroll-linked depth: the phone drifts faster than the desktop. Off for reduced motion. */
function useParallax(stage: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 when the stage enters from below, +1 as it leaves at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      el.style.setProperty("--par", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stage]);
}

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function FeaturedCase() {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  const stageRef = useRef<HTMLDivElement>(null);
  useParallax(stageRef);

  return (
    <section ref={ref} id="case-elvyn" aria-labelledby="fc-title" className={`fc ${inView ? "is-in" : ""}`}>
      <div className="fc-inner">
        <header className="fc-head">
          <p className="fc-eyebrow m-fade">Featured project · Elvyn Store, Colombo</p>
          <h2 id="fc-title" className="fc-title">
            <span className="m-mask"><span className="m-line" style={{ "--d": "0.05s" } as React.CSSProperties}>From WhatsApp orders</span></span>
            <span className="m-mask"><span className="m-line" style={{ "--d": "0.15s" } as React.CSSProperties}>to a <span className="fc-accent">growing</span> online store.</span></span>
          </h2>
        </header>

        {/* ── Device composition ── */}
        <div ref={stageRef} className="fc-stage">
          <div className="fc-desk-par">
          <div className="fc-desk m-settle" style={{ "--d": "0.2s" } as React.CSSProperties}>
            <span className="fc-bar" aria-hidden="true">
              <i /><i /><i />
              <span>elvynstore.com</span>
            </span>
            <Image src="/work/desktop/elvyn.webp" alt="Elvyn Store homepage on desktop" width={1200} height={750} sizes="(max-width: 900px) 92vw, 900px" />
          </div>
          </div>
          <div className="fc-phone-wrap">
            <div className="fc-phone">
              <Image src="/work/elvyn-store.webp" alt="Elvyn Store on a phone" width={790} height={1688} sizes="(max-width: 900px) 34vw, 230px" />
            </div>
          </div>
        </div>

        {/* ── The story, left to right ── */}
        <ol className="fc-story">
          <li className="m-fade" style={{ "--d": "0.1s" } as React.CSSProperties}>
            <span className="fc-label">Before</span>
            <p className="fc-big">Every order taken by hand on WhatsApp.</p>
          </li>
          <li className="fc-join" aria-hidden="true">
            <span className="m-fade" style={{ "--d": "0.25s" } as React.CSSProperties}><Arrow /></span>
          </li>
          <li className="m-fade" style={{ "--d": "0.3s" } as React.CSSProperties}>
            <span className="fc-label">What we built</span>
            <p className="fc-big">A complete commerce platform.</p>
            <ul className="fc-spec">
              {BUILT.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
          <li className="fc-join" aria-hidden="true">
            <span className="m-fade" style={{ "--d": "0.45s" } as React.CSSProperties}><Arrow /></span>
          </li>
          <li className="m-fade" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <span className="fc-label fc-label-after">After</span>
            <p className="fc-big">Orders run through the store, and the business has grown substantially.</p>
          </li>
        </ol>

        <footer className="fc-foot m-fade" style={{ "--d": "0.6s" } as React.CSSProperties}>
          <figure className="fc-quote">
            <blockquote>
              &ldquo;He&rsquo;s very responsive, detail-oriented, and fully committed to delivering on time
              without compromising quality.&rdquo;
            </blockquote>
            <figcaption>Sajid Ifham, Founder, ElvynLK</figcaption>
          </figure>
          <a href="https://elvynstore.com" target="_blank" rel="noopener noreferrer" className="fc-visit">
            Visit elvynstore.com
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </footer>
      </div>

      <style>{`
        .fc {
          background: #141519;
          color: #fff;
          padding-block: clamp(5.5rem, 11vw, 9rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          overflow: hidden;
        }
        .fc-inner { max-width: 1200px; margin: 0 auto; }

        .fc-head { max-width: 900px; margin-bottom: clamp(48px, 6vw, 72px); }
        .fc-eyebrow { font-size: 15px; font-weight: 500; color: rgba(255, 255, 255, 0.55); margin-bottom: 18px; }
        .fc-title {
          font-size: clamp(1.7rem, 4.6vw, 3.8rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1.04;
          color: #fff !important;
        }
        .fc-accent { color: #F25C43; }

        /* Device composition */
        .fc-stage {
          --par: 0;
          position: relative;
          padding-right: clamp(40px, 9vw, 130px);
          padding-bottom: clamp(40px, 6vw, 70px);
        }
        .fc-desk {
          border-radius: 14px;
          overflow: hidden;
          background: #1F2026;
          box-shadow: 0 50px 100px -40px rgba(0, 0, 0, 0.8);
        }
        .fc-desk-par { transform: translateY(calc(var(--par) * -14px)); }
        .fc-desk img { display: block; width: 100%; height: auto; }
        .fc-bar {
          display: flex; align-items: center; gap: 6px;
          padding: 11px 16px;
          background: #24252C;
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.45);
        }
        .fc-bar i { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.18); }
        .fc-bar span { margin-left: 12px; }

        .fc-phone-wrap {
          position: absolute;
          right: 0;
          bottom: 0;
          width: clamp(120px, 22vw, 230px);
          transform: translateY(calc(var(--par) * -46px));
        }
        .fc-phone {
          padding: 7px;
          background: #0B0C0F;
          border-radius: 32px;
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08);
          opacity: 0;
          transform: translateY(80px);
          transition: opacity 0.9s var(--ease-out-soft) 0.45s, transform 1.2s var(--ease-out-soft) 0.45s;
        }
        .is-in .fc-phone { opacity: 1; transform: none; }
        .fc-phone img { display: block; width: 100%; height: auto; border-radius: 26px; }

        /* Story */
        .fc-story {
          list-style: none;
          margin-top: clamp(56px, 7vw, 88px);
          display: grid;
          grid-template-columns: 1fr 48px 1.2fr 48px 1fr;
          align-items: start;
          gap: 0 8px;
        }
        .fc-join { display: flex; justify-content: center; padding-top: 34px; color: #F25C43; }
        .fc-label { display: block; font-size: 14px; font-weight: 500; color: rgba(255, 255, 255, 0.5); margin-bottom: 10px; }
        .fc-label-after { color: #F25C43; }
        .fc-big {
          font-size: clamp(1.15rem, 1.7vw, 1.4rem);
          font-weight: 500;
          letter-spacing: -0.02em;
          line-height: 1.32;
          color: #fff;
        }
        .fc-spec {
          list-style: none;
          margin-top: 16px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 20px;
        }
        .fc-spec li {
          padding: 8px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 14.5px;
          color: rgba(255, 255, 255, 0.7);
        }

        /* Quote + link */
        .fc-foot {
          margin-top: clamp(56px, 7vw, 80px);
          padding-top: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px 48px;
          flex-wrap: wrap;
        }
        .fc-quote { margin: 0; max-width: 620px; }
        .fc-quote blockquote {
          font-size: clamp(1.1rem, 1.6vw, 1.3rem);
          line-height: 1.45;
          letter-spacing: -0.01em;
          color: rgba(255, 255, 255, 0.9);
        }
        .fc-quote figcaption { margin-top: 10px; font-size: 14px; color: rgba(255, 255, 255, 0.5); }
        .fc-visit {
          flex-shrink: 0;
          display: inline-flex; align-items: center; gap: 8px;
          height: 50px;
          padding: 0 22px;
          border-radius: 10px;
          background: #fff;
          color: #141519;
          font-size: 15.5px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
        }
        .fc-visit:hover { background: #F2F0EB; transform: translateY(-1px); }
        .fc-visit:focus-visible { outline: 2px solid #F25C43; outline-offset: 3px; }

        @media (max-width: 900px) {
          .fc-story { grid-template-columns: 1fr; gap: 28px; }
          .fc-join { justify-content: flex-start; padding-top: 0; transform: rotate(90deg); width: 22px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fc-desk-par, .fc-phone-wrap { transform: none !important; }
          .fc-phone { transition: none; opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}

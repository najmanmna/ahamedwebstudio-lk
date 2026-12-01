"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PsAppIcon } from "@/components/prayerstop/PsLogo";
import { PlayIcon } from "@/components/prayerstop/icons";
import { PLAY_STORE_URL } from "@/components/prayerstop/data";

const POINTS = [
  "ACJU prayer times for all 13 zones, picked from your location",
  "Live, traffic-aware drive times to nearby mosques",
  "Tells you plainly whether you'll make it before the prayer ends",
];

export default function PrayerStopFeature() {
  const ref = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setEntered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="prayerstop"
      ref={ref}
      aria-labelledby="ps-feature-title"
      className={`psf ${entered ? "psf-in" : ""}`}
    >
      <div className="psf-inner">
        <div className="psf-head">
          <div className="section-label" style={{ marginBottom: 12 }}>
            <span>Our Products</span>
          </div>
          <h2 id="ps-feature-title" className="psf-title">
            We build products, too.
            <br />
            <span style={{ color: "#126B46" }}>Meet PrayerStop.</span>
          </h2>
        </div>

        <div className="psf-card">
          <div className="psf-copy">
            <div className="psf-brand">
              <PsAppIcon size={52} />
              <div>
                <p className="psf-name">PrayerStop</p>
                <p className="psf-meta">Android app · On Google Play</p>
              </div>
            </div>

            <p className="psf-pitch">
              Find a mosque you can actually reach in time. PrayerStop combines prayer times,
              your location and live traffic to recommend where to pray, right now.
            </p>

            <ul className="psf-points">
              {POINTS.map((p) => (
                <li key={p}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>

            <div className="psf-actions">
              <Link href="/prayerstop" className="psf-btn psf-btn-primary">
                Explore PrayerStop
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener" className="psf-btn psf-btn-ghost">
                <PlayIcon size={16} />
                Get it on Google Play
              </a>
            </div>
            <p className="psf-note">Free · No account needed · Made for Sri Lanka</p>
          </div>

          <div className="psf-visual" aria-hidden="true">
            <div className="psf-phone psf-phone-back">
              <Image src="/prayerstop/screenshots/nearby.webp" alt="" width={576} height={1280} sizes="(max-width: 860px) 0px, 220px" />
            </div>
            <div className="psf-phone psf-phone-front">
              <Image src="/prayerstop/screenshots/home.webp" alt="" width={576} height={1280} sizes="(max-width: 860px) 60vw, 250px" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .psf {
          background: var(--color-cream);
          padding-block: clamp(5rem, 10vw, 8rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          border-top: 1px solid #E5E3DD;
        }
        .psf-inner { max-width: 1200px; margin: 0 auto; }

        .psf-head, .psf-card {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .psf-card { transition-delay: 0.12s; }
        .psf-in .psf-head, .psf-in .psf-card { opacity: 1; transform: none; }

        .psf-head { margin-bottom: 40px; }
        .psf-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: #1C1C1A;
          line-height: 1.1;
        }

        .psf-card {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 40px;
          background: #0B4933;
          border-radius: 12px;
          overflow: hidden;
          color: #fff;
        }

        .psf-copy { padding: clamp(28px, 4vw, 56px); padding-right: 0; }
        .psf-brand { display: flex; align-items: center; gap: 14px; }
        .psf-name {
          font-family: var(--font-sans);
          font-size: 22px;
          font-weight: 500;
          color: #fff;
          letter-spacing: -0.01em;
          line-height: 1.2;
        }
        .psf-meta {
          font-family: var(--font-sans);
          font-size: 13px;
          letter-spacing: 0.01em;
          color: #A8E0C4;
          margin-top: 4px;
        }
        .psf-pitch {
          margin-top: 24px;
          font-family: var(--font-sans);
          font-size: clamp(1rem, 1.5vw, 1.1rem);
          line-height: 1.75;
          color: rgba(255, 255, 255, 0.82);
          max-width: 460px;
        }
        .psf-points {
          list-style: none;
          margin-top: 22px;
          display: grid;
          gap: 10px;
        }
        .psf-points li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          font-family: var(--font-sans);
          font-size: 14.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.92);
        }
        .psf-points svg { color: #A8E0C4; flex-shrink: 0; margin-top: 3px; }

        .psf-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
        .psf-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 13px 22px;
          border-radius: 7px;
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.01em;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .psf-btn:hover { transform: translateY(-1px); }
        .psf-btn:focus-visible { outline: 2px solid #A8E0C4; outline-offset: 3px; }
        .psf-btn-primary { background: #fff; color: #0B4933; }
        .psf-btn-primary:hover { background: #E3F2EB; }
        .psf-btn-ghost {
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.28);
        }
        .psf-btn-ghost:hover { border-color: rgba(255, 255, 255, 0.6); background: rgba(255, 255, 255, 0.06); }
        .psf-note {
          margin-top: 18px;
          font-family: var(--font-sans);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.6);
        }

        .psf-visual {
          position: relative;
          min-height: 420px;
          background: #126B46;
        }
        .psf-phone {
          position: absolute;
          aspect-ratio: 576 / 1280;
          padding: 6px;
          background: #0F1A15;
          border-radius: 32px;
          box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.5);
        }
        .psf-phone img {
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 26px;
          object-fit: cover;
        }
        .psf-phone-front { width: 250px; left: 50%; top: 48px; transform: translateX(-20%); z-index: 2; }
        .psf-phone-back {
          width: 215px;
          left: 50%;
          top: 96px;
          transform: translateX(-95%) rotate(-5deg);
          opacity: 0.9;
        }

        @media (max-width: 860px) {
          .psf-card { grid-template-columns: 1fr; gap: 0; }
          .psf-copy { padding: 28px 24px 32px; }
          .psf-visual { min-height: 0; height: 340px; overflow: hidden; }
          .psf-phone-back { display: none; }
          .psf-phone-front { width: min(60vw, 240px); top: 36px; transform: translateX(-50%); }
          .psf-btn { flex: 1 1 auto; justify-content: center; }
        }

        @media (prefers-reduced-motion: reduce) {
          .psf-head, .psf-card { transition: none; opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}

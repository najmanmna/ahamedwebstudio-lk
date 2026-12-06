"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "./useInView";

const WA_AGENCY = `https://wa.me/94717411188?text=${encodeURIComponent(
  "Hi Najman, I run an agency and I'd like to talk about white-label development."
)}`;

type Service = {
  title: string;
  line: string;
  work: string;
  image: string;
  /** "screen" = desktop capture filling the panel; "phone" = phone capture on a brand colour */
  kind: "screen" | "phone";
  tint: string;
  /** Phone capture of the same project, overlapped on the desktop view */
  phone?: string;
  href?: string;
};

// Every preview is real work from the projects named in `work`.
const SERVICES: Service[] = [
  {
    title: "Online stores",
    line: "From WhatsApp ordering to full checkout and payments.",
    work: "Ambrins' three stores, Elvyn",
    image: "/work/desktop/ambrins.webp",
    phone: "/work/ambrins.webp",
    kind: "screen",
    tint: "#EFE3D3",
    href: "/online-stores",
  },
  {
    title: "Business websites",
    line: "Sites that build trust and bring in enquiries.",
    work: "HEDONE, Ignite The Soul, Noorul Hudha",
    image: "/work/desktop/hedone.webp",
    phone: "/work/hedone-skincare.webp",
    kind: "screen",
    tint: "#EEF0EA",
  },
  {
    title: "Platforms and web apps",
    line: "Custom systems for when a website isn't enough.",
    work: "Elvyn's order management",
    image: "/work/desktop/elvyn.webp",
    phone: "/work/elvyn-store.webp",
    kind: "screen",
    tint: "#1E1A18",
  },
  {
    title: "Apps and products",
    line: "Our own products, live on app stores.",
    work: "PrayerStop on Google Play",
    image: "/prayerstop/screenshots/home.webp",
    kind: "phone",
    tint: "#126B46",
    href: "/prayerstop",
  },
];

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Services() {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  return (
    <section ref={ref} id="services" aria-labelledby="sv-title" className={`sv ${inView ? "is-in" : ""}`}>
      <div className="sv-inner">
        <header className="sv-head">
          <h2 id="sv-title" className="sv-title">
            <span className="m-mask"><span className="m-line">What we build</span></span>
          </h2>
          <p className="sv-lead m-fade" style={{ "--d": "0.15s" } as React.CSSProperties}>
            We work out the right solution first, then build it properly.
          </p>
        </header>

        <div className="sv-body">
          <ul
            className={`sv-list ${hovering ? "is-focus" : ""}`}
            onMouseLeave={() => setHovering(false)}
          >
            {SERVICES.map((sv, i) => {
              const props = {
                className: `sv-row m-fade ${i === active ? "is-active" : ""}`,
                style: { "--d": `${0.15 + i * 0.08}s` } as React.CSSProperties,
                onMouseEnter: () => {
                  setActive(i);
                  setHovering(true);
                },
                onFocus: () => setActive(i),
              };
              const inner = (
                <>
                  <span className="sv-rule m-draw" style={{ "--d": `${0.1 + i * 0.08}s` } as React.CSSProperties} aria-hidden="true" />
                  <span className="sv-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sv-main">
                    <span className="sv-h3">{sv.title}</span>
                    <span className="sv-line">{sv.line}</span>
                    <span className="sv-work-m">{sv.work}</span>
                  </span>
                  <span className="sv-thumb-m" aria-hidden="true">
                    <Image src={sv.image} alt="" width={400} height={300} sizes="96px" />
                  </span>
                  <span className="sv-arrow" aria-hidden="true">{sv.href && <Arrow />}</span>
                </>
              );
              return (
                <li key={sv.title}>
                  {sv.href ? (
                    <Link href={sv.href} {...props}>
                      {inner}
                    </Link>
                  ) : (
                    <div tabIndex={0} {...props}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop preview: crossfades to the hovered service's real work */}
          <div className="sv-preview m-settle" style={{ "--d": "0.25s" } as React.CSSProperties} aria-hidden="true">
            <div className="sv-panel">
              {SERVICES.map((sv, i) => (
                <div
                  key={sv.title}
                  className={`sv-slide sv-${sv.kind} ${i === active ? "is-on" : ""}`}
                  style={{ background: sv.tint }}
                >
                  <div className="sv-img">
                    <Image src={sv.image} alt="" width={sv.kind === "phone" ? 576 : 1200} height={sv.kind === "phone" ? 1280 : 750} sizes="560px" />
                  </div>
                  {sv.phone && (
                    <div className="sv-mini">
                      <Image src={sv.phone} alt="" width={790} height={1688} sizes="180px" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="sv-caption">
              <span className="sv-caption-k">Recent work</span>
              <span key={active} className="sv-caption-v">{SERVICES[active].work}</span>
            </p>
          </div>
        </div>

        <p className="sv-agency m-fade" style={{ "--d": "0.5s" } as React.CSSProperties}>
          <span>
            <strong>Agencies:</strong> we also build white-label for teams in the UK and Dubai.
          </span>
          <a href={WA_AGENCY} target="_blank" rel="noopener noreferrer">
            Talk to us
          </a>
        </p>
      </div>

      <style>{`
        .sv {
          background: #F5F4F0;
          padding-block: clamp(5rem, 10vw, 8.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          border-top: 1px solid #E5E3DD;
        }
        .sv-inner { max-width: 1200px; margin: 0 auto; }

        .sv-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px 48px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .sv-title {
          font-size: clamp(2.2rem, 4.4vw, 3.4rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1;
          color: #16161A;
        }
        .sv-lead { font-size: clamp(1.05rem, 1.5vw, 1.2rem); color: #55554F; max-width: 32ch; line-height: 1.5; }

        .sv-body {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: clamp(32px, 5vw, 72px);
          align-items: start;
        }

        /* List */
        .sv-list { list-style: none; border-bottom: 1px solid #DAD7CF; }
        .sv-row {
          position: relative;
          display: grid;
          grid-template-columns: 48px minmax(0, 1fr) 32px;
          align-items: center;
          gap: 20px;
          padding: 30px 0;
          color: inherit;
          text-decoration: none;
          outline: none;
          transition: opacity 0.35s ease;
        }
        .sv-rule { position: absolute; top: 0; left: 0; right: 0; height: 1px; background: #DAD7CF; }
        .sv-num { font-size: 15px; font-weight: 500; color: #A8A59E; font-variant-numeric: tabular-nums; }
        .sv-main { display: grid; gap: 6px; }
        .sv-h3 {
          font-stretch: 118%;
          font-size: clamp(1.6rem, 2.6vw, 2.25rem);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.05;
          color: #16161A;
          transition: color 0.3s, transform 0.5s var(--ease-out-soft);
        }
        .sv-line { font-size: 16px; color: #55554F; }
        .sv-work-m, .sv-thumb-m { display: none; }
        .sv-arrow {
          color: #16161A;
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.3s, transform 0.4s var(--ease-out-soft);
        }

        /* While the pointer is over the list, everything but the active row recedes */
        .sv-list.is-focus .sv-row:not(.is-active) { opacity: 0.38; }
        .sv-row.is-active .sv-h3 { transform: translateX(6px); }
        .sv-row.is-active .sv-arrow { opacity: 1; transform: none; }
        a.sv-row.is-active .sv-h3 { color: #F25C43; }
        .sv-row:focus-visible .sv-h3 { text-decoration: underline; text-decoration-color: #F25C43; text-underline-offset: 6px; }

        /* Preview */
        .sv-preview { position: sticky; top: 110px; }
        .sv-panel {
          position: relative;
          aspect-ratio: 4 / 5;
          border-radius: 18px;
          overflow: hidden;
          background: #E5E2DA;
          box-shadow: 0 40px 80px -45px rgba(26, 40, 72, 0.45);
        }
        .sv-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(1.04);
          transition: opacity 0.6s ease, transform 0.9s var(--ease-out-soft);
        }
        .sv-slide.is-on { opacity: 1; transform: none; }
        .sv-screen .sv-img {
          position: absolute;
          left: 8%;
          top: 9%;
          width: 115%;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 50px -22px rgba(0, 0, 0, 0.4);
        }
        .sv-screen .sv-img img { display: block; width: 100%; height: auto; }
        .sv-mini {
          position: absolute;
          right: 8%;
          bottom: 6%;
          width: 36%;
          padding: 5px;
          background: #0B0C0F;
          border-radius: 24px;
          box-shadow: 0 30px 50px -18px rgba(0, 0, 0, 0.5);
          transform: translateY(24px);
          transition: transform 0.9s var(--ease-out-soft) 0.1s;
        }
        .sv-slide.is-on .sv-mini { transform: none; }
        .sv-mini img { display: block; width: 100%; height: auto; border-radius: 19px; }
        .sv-phone .sv-img {
          position: absolute;
          left: 50%;
          top: 10%;
          width: 54%;
          transform: translateX(-50%);
          padding: 6px;
          background: #0B0C0F;
          border-radius: 30px;
          box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.5);
        }
        .sv-phone .sv-img img { display: block; width: 100%; height: auto; border-radius: 24px; }

        @keyframes svCap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .sv-caption { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 14.5px; }
        .sv-caption-k { color: #8A8783; }
        .sv-caption-v { color: #16161A; font-weight: 500; animation: svCap 0.45s var(--ease-out-soft) both; }

        .sv-agency {
          margin-top: 36px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px 24px;
          font-size: 16px;
          color: #55554F;
        }
        .sv-agency strong { color: #16161A; font-weight: 600; }
        .sv-agency a {
          font-weight: 500;
          color: #16161A;
          text-decoration: underline;
          text-decoration-color: #F25C43;
          text-underline-offset: 5px;
        }
        .sv-agency a:hover { color: #F25C43; }

        /* Tablet and phone: no hover preview; each row carries its own thumbnail and examples */
        @media (max-width: 900px) {
          .sv-body { grid-template-columns: 1fr; }
          .sv-preview { display: none; }
          .sv-row { grid-template-columns: 36px minmax(0, 1fr) 96px; align-items: start; }
          .sv-arrow { display: none; }
          .sv-row.is-active .sv-h3 { transform: none; color: #16161A; }
          .sv-work-m { display: block; margin-top: 4px; font-size: 14px; color: #8A8783; }
          .sv-thumb-m { display: block; height: 84px; border-radius: 10px; overflow: hidden; background: #E5E2DA; }
          .sv-thumb-m img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }
        }
        @media (max-width: 520px) {
          .sv-row { grid-template-columns: minmax(0, 1fr) 84px; gap: 16px; }
          .sv-num { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sv-row, .sv-h3, .sv-arrow, .sv-slide, .sv-mini { transition: none; }
          .sv-caption-v { animation: none; }
        }
      `}</style>
    </section>
  );
}

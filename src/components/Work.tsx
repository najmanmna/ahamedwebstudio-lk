"use client";

import Image from "next/image";
import { useInView } from "./useInView";

type Project = {
  name: string;
  kind: string;
  line: string;
  image: string;
  links: { label: string; href: string }[];
  size: "wide" | "narrow";
  /** Where to anchor the crop, so headlines aren't cut at the tile edge. */
  focus?: string;
};

// Every image is a desktop capture of the live site (Ambrins: its three stores).
// Order alternates wide and narrow tiles so rows feel composed, not gridded.
const PROJECTS: Project[] = [
  {
    name: "Ambrins",
    kind: "Three online stores · Colombo",
    line: "Three brands, three stores, launched within one month.",
    image: "/work/desktop/ambrins.webp",
    focus: "center center",
    links: [
      { label: "elda.lk", href: "https://elda.lk" },
      { label: "ambrinsfabrics.lk", href: "https://ambrinsfabrics.lk" },
      { label: "thebalancedpantry.lk", href: "https://thebalancedpantry.lk" },
    ],
    size: "wide",
  },
  {
    name: "HEDONE Skincare",
    kind: "Brand website · Sri Lanka",
    line: "An editorial site as considered as the products.",
    image: "/work/desktop/hedone.webp",
    focus: "left top",
    links: [{ label: "hedone-skincare.vercel.app", href: "https://hedone-skincare.vercel.app" }],
    size: "narrow",
  },
  {
    name: "Ignite The Soul",
    kind: "Brand website · Qatar",
    line: "A calm home for a women's wellness practice.",
    image: "/work/desktop/ignite.webp",
    focus: "left top",
    links: [{ label: "ignitethesoulwellness.com", href: "https://www.ignitethesoulwellness.com" }],
    size: "narrow",
  },
  {
    name: "Noorul Hudha",
    kind: "Institute website · Sri Lanka",
    line: "Courses, registrations and announcements in one place.",
    image: "/work/desktop/noorul.webp",
    links: [{ label: "noorulhudhainstitute.com", href: "https://www.noorulhudhainstitute.com" }],
    size: "wide",
  },
  {
    name: "Elvyn Store",
    kind: "E-commerce · Colombo",
    line: "From WhatsApp orders to a growing online store.",
    image: "/work/desktop/elvyn.webp",
    links: [{ label: "elvynstore.com", href: "https://elvynstore.com" }],
    size: "wide",
  },
  {
    name: "The North Collective",
    kind: "E-commerce · Sri Lanka",
    line: "Curated global brands, with pre-orders and custom orders.",
    image: "/work/desktop/north.webp",
    links: [{ label: "northcollectivestore.com", href: "https://northcollectivestore.com" }],
    size: "narrow",
  },
];

const WA_LINK = `https://wa.me/94717411188?text=${encodeURIComponent(
  "Hi Najman, I saw your work and I'd like to discuss a project."
)}`;

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function Tile({ p }: { p: Project }) {
  const [ref, inView] = useInView<HTMLElement>(0.18);
  const primary = p.links[0];
  return (
    <article ref={ref} className={`wk-tile wk-${p.size} ${inView ? "is-in" : ""}`}>
      <a href={primary.href} target="_blank" rel="noopener noreferrer" className="wk-shot" aria-label={`${p.name} website (opens in a new tab)`}>
        <span className="wk-shot-inner m-settle">
          <Image src={p.image} alt={`${p.name} homepage`} width={1200} height={750} sizes="(max-width: 860px) 100vw, (max-width: 1240px) 58vw, 700px" style={p.focus ? { objectPosition: p.focus } : undefined} />
        </span>
      </a>
      <div className="wk-meta m-fade" style={{ "--d": "0.15s" } as React.CSSProperties}>
        <div className="wk-row">
          <h3 className="wk-name">
            <a href={primary.href} target="_blank" rel="noopener noreferrer">
              {p.name}
            </a>
          </h3>
          <span className="wk-kind">{p.kind}</span>
        </div>
        <p className="wk-line">{p.line}</p>
        <p className="wk-links">
          {p.links.map((l, i) => (
            <span key={l.href}>
              {i > 0 && <span className="wk-sep" aria-hidden="true"> · </span>}
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                {p.links.length === 1 && <Arrow />}
              </a>
            </span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function Work() {
  const [ref, inView] = useInView<HTMLElement>(0.05);

  return (
    <section ref={ref} id="work" aria-labelledby="wk-title" className={`wk ${inView ? "is-in" : ""}`}>
      <div className="wk-inner">
        <header className="wk-head">
          <h2 id="wk-title" className="wk-title">
            <span className="m-mask"><span className="m-line">Selected work</span></span>
          </h2>
          <p className="wk-lead m-fade" style={{ "--d": "0.15s" } as React.CSSProperties}>
            Every site planned around how the business sells.
          </p>
        </header>

        <div className="wk-grid">
          {PROJECTS.map((p) => (
            <Tile key={p.name} p={p} />
          ))}
        </div>

        <p className="wk-cta">
          Have a project in mind?{" "}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
            Start a conversation
          </a>
        </p>
      </div>

      <style>{`
        .wk {
          background: #F5F4F0;
          padding-block: clamp(5rem, 10vw, 8.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          border-top: 1px solid #E5E3DD;
        }
        .wk-inner { max-width: 1200px; margin: 0 auto; }

        .wk-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px 48px;
          flex-wrap: wrap;
          margin-bottom: 48px;
        }
        .wk-title {
          font-size: clamp(2.2rem, 4.4vw, 3.4rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1;
          color: #16161A;
        }
        .wk-lead { font-size: clamp(1.05rem, 1.5vw, 1.2rem); color: #55554F; max-width: 30ch; line-height: 1.5; }

        .wk-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: clamp(40px, 5vw, 64px) clamp(20px, 2.5vw, 32px);
        }
        .wk-wide { grid-column: span 7; }
        .wk-narrow { grid-column: span 5; }

        .wk-shot {
          display: block;
          height: clamp(240px, 30vw, 400px);
          border-radius: 14px;
          overflow: hidden;
          background: #E5E2DA;
        }
        .wk-shot-inner { display: block; width: 100%; height: 100%; }
        .wk-shot img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.9s var(--ease-out-soft);
        }
        .wk-shot:hover img { transform: scale(1.03); }
        .wk-shot:focus-visible { outline: 2px solid #F25C43; outline-offset: 4px; }

        .wk-meta { margin-top: 20px; }
        .wk-row {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: space-between;
          gap: 4px 16px;
        }
        .wk-name {
          font-size: clamp(1.3rem, 2vw, 1.6rem);
          font-weight: 600;
          letter-spacing: -0.025em;
          line-height: 1.15;
        }
        .wk-name a { color: #16161A; text-decoration: none; }
        .wk-name a:hover { color: #F25C43; }
        .wk-kind { font-size: 14px; color: #8A8783; }
        .wk-line { margin-top: 6px; font-size: 16px; line-height: 1.5; color: #55554F; }
        .wk-links { margin-top: 12px; font-size: 14.5px; }
        .wk-links a {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #16161A;
          font-weight: 500;
          text-decoration: underline;
          text-decoration-color: #CFCBC2;
          text-underline-offset: 4px;
          transition: text-decoration-color 0.2s, color 0.2s;
        }
        .wk-links a:hover { color: #F25C43; text-decoration-color: #F25C43; }
        .wk-sep { color: #B5B1A8; }

        .wk-cta {
          margin-top: clamp(48px, 6vw, 72px);
          padding-top: 24px;
          border-top: 1px solid #DAD7CF;
          font-size: 17px;
          color: #55554F;
        }
        .wk-cta a {
          color: #16161A;
          font-weight: 500;
          text-decoration: underline;
          text-decoration-color: #F25C43;
          text-underline-offset: 5px;
        }
        .wk-cta a:hover { color: #F25C43; }

        @media (max-width: 860px) {
          .wk-wide, .wk-narrow { grid-column: 1 / -1; }
          .wk-shot { height: auto; aspect-ratio: 16 / 10; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wk-shot img { transition: none; }
        }
      `}</style>
    </section>
  );
}

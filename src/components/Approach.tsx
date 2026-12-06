"use client";

import { useInView } from "./useInView";

type Vis = () => React.ReactElement;

/* ── Step visuals: hand-drawn SVG, animated by .is-in on the section ── */

// 1. A conversation: client asks, we ask back, the goal gets clear.
const Talk: Vis = () => (
  <svg viewBox="0 0 240 170" className="ap-svg" aria-hidden="true">
    <g className="ap-pop" style={{ "--v": "0s" } as React.CSSProperties}>
      <rect x="20" y="22" width="132" height="38" rx="12" fill="#EAE7E0" />
      <rect x="34" y="35" width="84" height="5" rx="2.5" fill="#B9B5AC" />
      <rect x="34" y="45" width="56" height="5" rx="2.5" fill="#B9B5AC" />
    </g>
    <g className="ap-pop" style={{ "--v": "0.25s" } as React.CSSProperties}>
      <rect x="88" y="72" width="132" height="38" rx="12" fill="#16161A" />
      <rect x="102" y="85" width="96" height="5" rx="2.5" fill="#5A5A60" />
      <rect x="102" y="95" width="64" height="5" rx="2.5" fill="#5A5A60" />
    </g>
    <g className="ap-pop" style={{ "--v": "0.5s" } as React.CSSProperties}>
      <rect x="20" y="122" width="108" height="30" rx="12" fill="#EAE7E0" />
      <circle cx="40" cy="137" r="7" fill="none" stroke="#F25C43" strokeWidth="2.2" />
      <circle cx="40" cy="137" r="2.4" fill="#F25C43" />
      <rect x="54" y="134.5" width="58" height="5" rx="2.5" fill="#B9B5AC" />
    </g>
  </svg>
);

// 2. The plan: one site, mapped into pages and flows.
const Plan: Vis = () => (
  <svg viewBox="0 0 240 170" className="ap-svg" aria-hidden="true">
    <g fill="none" stroke="#C9C5BC" strokeWidth="1.6">
      <path className="ap-draw" pathLength={1} d="M120 50 V70 H50 V92" style={{ "--v": "0.2s" } as React.CSSProperties} />
      <path className="ap-draw" pathLength={1} d="M120 50 V92" style={{ "--v": "0.3s" } as React.CSSProperties} />
      <path className="ap-draw" pathLength={1} d="M120 50 V70 H190 V92" style={{ "--v": "0.4s" } as React.CSSProperties} />
      <path className="ap-draw" pathLength={1} d="M120 118 V136" style={{ "--v": "0.7s" } as React.CSSProperties} />
    </g>
    <g className="ap-pop" style={{ "--v": "0s" } as React.CSSProperties}>
      <rect x="88" y="22" width="64" height="28" rx="7" fill="#16161A" />
      <rect x="102" y="33.5" width="36" height="5" rx="2.5" fill="#5A5A60" />
    </g>
    {[22, 92, 162].map((x, i) => (
      <g key={x} className="ap-pop" style={{ "--v": `${0.45 + i * 0.1}s` } as React.CSSProperties}>
        <rect x={x} y="92" width="56" height="26" rx="7" fill="#fff" stroke="#D5D1C8" strokeWidth="1.4" />
        <rect x={x + 12} y="102.5" width="32" height="5" rx="2.5" fill="#C9C5BC" />
      </g>
    ))}
    <g className="ap-pop" style={{ "--v": "0.85s" } as React.CSSProperties}>
      <rect x="92" y="136" width="56" height="24" rx="7" fill="#F25C43" />
      <rect x="104" y="145.5" width="32" height="5" rx="2.5" fill="#FBC4B9" />
    </g>
  </svg>
);

// 3. The build: a page goes from wireframe to finished.
const Build: Vis = () => (
  <svg viewBox="0 0 240 170" className="ap-svg ap-build" aria-hidden="true">
    <rect x="16" y="14" width="208" height="146" rx="10" fill="#fff" stroke="#D5D1C8" strokeWidth="1.4" />
    <path d="M16 34 H224" stroke="#E5E2DA" strokeWidth="1.4" />
    <circle cx="30" cy="24" r="3" fill="#D5D1C8" />
    <circle cx="40" cy="24" r="3" fill="#D5D1C8" />
    <circle cx="50" cy="24" r="3" fill="#D5D1C8" />
    <rect className="ap-fill ap-hero" x="28" y="44" width="184" height="58" rx="6" />
    <rect className="ap-fill ap-h" x="40" y="58" width="92" height="8" rx="4" />
    <rect className="ap-fill ap-h2" x="40" y="72" width="62" height="6" rx="3" />
    <rect className="ap-fill ap-btn" x="40" y="85" width="40" height="10" rx="5" />
    {[28, 92, 156].map((x, i) => (
      <rect key={x} className="ap-fill ap-card" x={x} y="112" width="56" height="36" rx="5" style={{ "--v": `${0.9 + i * 0.12}s` } as React.CSSProperties} />
    ))}
  </svg>
);

// 4. After launch: a line that keeps climbing.
const Grow: Vis = () => (
  <svg viewBox="0 0 240 170" className="ap-svg" aria-hidden="true">
    <g stroke="#E5E2DA" strokeWidth="1.2">
      <path d="M24 46 H216" />
      <path d="M24 86 H216" />
      <path d="M24 126 H216" />
    </g>
    <path d="M24 146 H216" stroke="#C9C5BC" strokeWidth="1.4" />
    <path className="ap-area" d="M24 138 L70 128 L104 132 L140 104 L176 88 L208 52 V146 H24 Z" fill="#F25C43" />
    <path
      className="ap-draw"
      pathLength={1}
      d="M24 138 L70 128 L104 132 L140 104 L176 88 L208 52"
      fill="none" stroke="#F25C43" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
      style={{ "--v": "0.1s" } as React.CSSProperties}
    />
    <g className="ap-pop" style={{ "--v": "1s" } as React.CSSProperties}>
      <circle cx="208" cy="52" r="10" fill="#F25C43" opacity="0.18" />
      <circle cx="208" cy="52" r="5" fill="#F25C43" />
    </g>
  </svg>
);

const STEPS: { title: string; line: string; Vis: Vis }[] = [
  { title: "Understand", line: "Your business, customers and goals.", Vis: Talk },
  { title: "Architect", line: "The right solution, scope and timeline.", Vis: Plan },
  { title: "Design and build", line: "Custom, fast and easy to manage.", Vis: Build },
  { title: "Launch and grow", line: "Support and improvements after launch.", Vis: Grow },
];

const FACTS = [
  { big: "About a week", small: "for a business website" },
  { big: "About two weeks", small: "for an online store" },
  { big: "Founder-led", small: "a direct line to Najman, start to finish" },
];

function Step({ step: { title, line, Vis }, i }: { step: (typeof STEPS)[number]; i: number }) {
  // Each step plays when it is itself on screen, so stacked mobile steps don't finish unseen.
  const [ref, inView] = useInView<HTMLLIElement>(0.35);
  return (
    <li ref={ref} className={`ap-step ${inView ? "is-in" : ""}`} style={{ "--d": `${0.15 + i * 0.28}s` } as React.CSSProperties}>
      <div className="ap-panel">
        <Vis />
      </div>
      <div className="ap-copy">
        <span className="ap-num">{i + 1}</span>
        <div>
          <h3 className="ap-h3">{title}</h3>
          <p>{line}</p>
        </div>
      </div>
    </li>
  );
}

export default function Approach() {
  const [ref, inView] = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} id="process" aria-labelledby="ap-title" className={`ap ${inView ? "is-in" : ""}`}>
      <div className="ap-inner">
        <h2 id="ap-title" className="ap-title">
          <span className="m-mask"><span className="m-line">How we work</span></span>
        </h2>

        <ol className="ap-steps">
          {STEPS.map((st, i) => (
            <Step key={st.title} step={st} i={i} />
          ))}
        </ol>

        <ul className="ap-facts">
          {FACTS.map((f, i) => (
            <li key={f.big} className="m-fade" style={{ "--d": `${1.3 + i * 0.1}s` } as React.CSSProperties}>
              <strong>{f.big}</strong>
              <span>{f.small}</span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .ap {
          background: var(--color-cream);
          padding-block: clamp(5rem, 10vw, 8.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          border-top: 1px solid #E5E3DD;
        }
        .ap-inner { max-width: 1200px; margin: 0 auto; }
        .ap-title {
          font-size: clamp(2.2rem, 4.4vw, 3.4rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1;
          color: #16161A;
          margin-bottom: clamp(40px, 6vw, 64px);
        }

        .ap-steps {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(16px, 2vw, 24px);
        }

        /* Each step: panel settles in, then its drawing plays */
        .ap-step {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s var(--ease-out-soft) var(--d), transform 0.8s var(--ease-out-soft) var(--d);
        }
        .ap-step.is-in { opacity: 1; transform: none; }

        .ap-panel {
          aspect-ratio: 24 / 17;
          border-radius: 14px;
          background: #F2F0EA;
          border: 1px solid #E5E2DA;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .ap-svg { width: 100%; height: 100%; display: block; }

        .ap-copy { display: flex; gap: 14px; margin-top: 20px; align-items: baseline; }
        .ap-num {
          font-size: clamp(1.35rem, 2vw, 1.6rem);
          font-weight: 600;
          font-stretch: 118%;
          color: #F25C43;
          font-variant-numeric: tabular-nums;
          line-height: 1;
        }
        .ap-h3 {
          font-size: clamp(1.35rem, 2vw, 1.6rem);
          font-weight: 600;
          letter-spacing: -0.025em;
          line-height: 1;
          color: #16161A;
          margin-bottom: 8px;
        }
        .ap-step p { font-size: 16px; line-height: 1.5; color: #55554F; max-width: 24ch; }

        /* SVG motion: --v is the delay inside a step, added to the step's --d */
        .ap-pop {
          opacity: 0;
          transform: translateY(8px) scale(0.96);
          transform-box: fill-box;
          transform-origin: center;
          transition: opacity 0.5s var(--ease-out-soft), transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1);
          transition-delay: calc(var(--d) + 0.35s + var(--v, 0s));
        }
        .is-in .ap-pop { opacity: 1; transform: none; }

        .ap-draw {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          transition: stroke-dashoffset 1.1s var(--ease-out-soft);
          transition-delay: calc(var(--d) + 0.35s + var(--v, 0s));
        }
        .is-in .ap-draw { stroke-dashoffset: 0; }

        .ap-area {
          opacity: 0;
          transition: opacity 1s ease calc(var(--d) + 1.1s);
        }
        .is-in .ap-area { opacity: 0.1; }

        /* Build: grey wireframe blocks fill in with the real colours */
        .ap-fill {
          fill: #ECE9E2;
          transition: fill 0.6s ease;
          transition-delay: calc(var(--d) + 0.6s + var(--v, 0s));
        }
        .ap-hero { --v: 0s; }
        .ap-h { --v: 0.2s; }
        .ap-h2 { --v: 0.3s; }
        .ap-btn { --v: 0.45s; }
        .is-in .ap-hero { fill: #16161A; }
        .is-in .ap-h { fill: #FFFFFF; }
        .is-in .ap-h2 { fill: #6B6B70; }
        .is-in .ap-btn { fill: #F25C43; }
        .is-in .ap-card { fill: #E3DDD2; }

        /* Facts */
        .ap-facts {
          list-style: none;
          margin-top: clamp(48px, 7vw, 80px);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid #E0DDD5;
        }
        .ap-facts li {
          padding: 24px 24px 0 0;
          display: flex; flex-direction: column; gap: 4px;
        }
        .ap-facts li + li { padding-left: 24px; border-left: 1px solid #E0DDD5; }
        .ap-facts strong {
          font-size: clamp(1.25rem, 2vw, 1.55rem);
          font-weight: 600;
          font-stretch: 118%;
          letter-spacing: -0.025em;
          color: #16161A;
        }
        .ap-facts span { font-size: 15px; color: #6B6B66; }

        @media (max-width: 900px) {
          .ap-steps { grid-template-columns: 1fr 1fr; row-gap: 40px; }
        }
        @media (max-width: 560px) {
          .ap-steps { grid-template-columns: 1fr; }
          .ap-step { --d: 0.05s !important; }
          .ap-facts { grid-template-columns: 1fr; }
          .ap-facts li, .ap-facts li + li { padding: 18px 0; border-left: 0; border-bottom: 1px solid #E0DDD5; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ap-step, .ap-pop, .ap-draw, .ap-area, .ap-fill { transition: none !important; }
        }
      `}</style>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

const WA_LINK =
  "https://wa.me/94717411188?text=Hi%20Najman%2C%20I%20saw%20your%20website%20and%20I%27m%20interested%20in%20getting%20a%20website%20built.";
const GOOGLE_REVIEWS_LINK = "https://www.google.com/search?q=Ahamed+Web+Studio+Reviews";

// Real client sites, captured at phone size (see /public/work).
const PROJECTS = [
  { name: "Elvyn Store", kind: "E-commerce · Colombo", src: "/work/elvyn-store.webp" },
  { name: "HEDONE Skincare", kind: "Brand website · Sri Lanka", src: "/work/hedone-skincare.webp" },
  { name: "Ignite The Soul", kind: "Brand website · Qatar", src: "/work/ignite-the-soul.webp" },
  { name: "Noorul Hudha", kind: "Institute website · Sri Lanka", src: "/work/noorul-hudha.webp" },
  { name: "Ambrins", kind: "Three online stores · Colombo", src: "/work/ambrins.webp" },
];

const TRUSTED = ["Elvyn", "HEDONE", "Ambrins", "Ignite The Soul", "Noorul Hudha", "The North Collective"];

const AUTOPLAY_MS = 3800;

const WaIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const Star = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#F5A623" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
  </svg>
);

const GoogleG = () => (
  <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.55-1.84.87-3.06.87-2.36 0-4.36-1.6-5.08-3.75H.9v2.33A9 9 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M3.92 10.68A5.4 5.4 0 0 1 3.64 9c0-.58.1-1.15.28-1.68V4.99H.9A9 9 0 0 0 0 9c0 1.45.35 2.83.9 4.01l3.02-2.33z" />
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .9 4.99l3.02 2.33C4.64 5.18 6.64 3.58 9 3.58z" />
  </svg>
);

const REDUCED = "(prefers-reduced-motion: reduce)";

/** Live prefers-reduced-motion value; false during server rendering. */
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false
  );
}

/** Position of a phone relative to the one in front: -1 left, 0 front, 1 right, else hidden. */
function slot(i: number, active: number, n: number) {
  const d = (i - active + n) % n;
  if (d === 0) return "front";
  if (d === 1) return "right";
  if (d === n - 1) return "left";
  return "hidden";
}

export default function Hero() {
  const n = PROJECTS.length;
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false); // phones start stacked, then fan out
  const [paused, setPaused] = useState(false);
  const motionOk = !useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 450);
    return () => clearTimeout(t);
  }, []);

  // Autoplay: only when motion is allowed, the stage is on screen and not hovered.
  useEffect(() => {
    if (!motionOk || paused || !ready) return;
    let visible = true;
    const obs = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stageRef.current) obs.observe(stageRef.current);
    const id = setInterval(() => {
      if (visible && document.visibilityState === "visible") setActive((a) => (a + 1) % n);
    }, AUTOPLAY_MS);
    return () => {
      clearInterval(id);
      obs.disconnect();
    };
  }, [motionOk, paused, ready, n]);

  const current = PROJECTS[active];

  return (
    <section className="hx" aria-labelledby="hx-title">
      <div className="hx-grid">
        <div className="hx-copy">
          <h1 id="hx-title" className="hx-title">
            <span className="hx-mask"><span className="hx-line" style={{ animationDelay: "0.05s" }}>We build websites</span></span>
            <span className="hx-mask"><span className="hx-line" style={{ animationDelay: "0.15s" }}>that <span className="hx-accent">grow</span> businesses.</span></span>
          </h1>

          <p className="hx-lead hx-in" style={{ animationDelay: "0.35s" }}>
            Strategy, design and engineering for online stores, business websites and custom platforms.
          </p>

          <div className="hx-actions hx-in" style={{ animationDelay: "0.45s" }}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hx-btn hx-btn-primary">
              <WaIcon size={17} />
              Start a project
            </a>
            <a href="#work" className="hx-btn hx-btn-ghost">
              See our work
            </a>
          </div>

          <ul className="hx-proof hx-in" style={{ animationDelay: "0.6s" }}>
            <li>
              <a href={GOOGLE_REVIEWS_LINK} target="_blank" rel="noopener noreferrer" className="hx-rating">
                <span className="hx-fig">5.0</span>
                <span className="hx-stars" aria-label="5 out of 5 stars">
                  <Star /><Star /><Star /><Star /><Star />
                </span>
                <span className="hx-cap"><GoogleG /> Google rating</span>
              </a>
            </li>
            <li>
              <span className="hx-fig">15+</span>
              <span className="hx-cap">Projects delivered</span>
            </li>
            <li>
              <span className="hx-fig">3</span>
              <span className="hx-cap">Countries</span>
            </li>
          </ul>
        </div>

        {/* ── Live showcase of real client sites ── */}
        <div
          className="hx-visual"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div ref={stageRef} className="hx-stage" aria-hidden="true">
            {PROJECTS.map((p, i) => (
              <figure key={p.name} className={`hx-phone is-${ready ? slot(i, active, n) : i === active ? "front" : "hidden"}`}>
                <Image
                  src={p.src}
                  alt=""
                  width={790}
                  height={1688}
                  priority={i < 3}
                  sizes="(max-width: 900px) 46vw, 250px"
                />
              </figure>
            ))}
          </div>

          <div className="hx-now">
            <p className="hx-now-text" aria-live="polite">
              <strong key={current.name}>{current.name}</strong>
              <span>{current.kind}</span>
            </p>
            <div className="hx-ticks" role="group" aria-label="Show project">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  className={`hx-tick ${i === active ? "is-on" : ""}`}
                  aria-label={`Show ${p.name}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {i === active && motionOk && !paused && <span key={active} className="hx-tick-fill" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hx-trusted hx-in" style={{ animationDelay: "0.8s" }}>
        <span className="hx-trusted-label">Trusted by</span>
        <ul>
          {TRUSTED.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <style>{`
        .hx {
          background: var(--color-cream);
          padding-top: calc(clamp(7rem, 13vw, 9.5rem) + var(--banner-h, 0px));
          padding-bottom: clamp(3rem, 6vw, 4.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          overflow: hidden;
        }
        .hx-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: clamp(3rem, 6vw, 6rem);
          align-items: center;
        }

        @keyframes hxRise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes hxLine { from { transform: translateY(105%); } to { transform: none; } }
        @keyframes hxStage { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: none; } }
        @keyframes hxFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes hxName { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .hx-in { animation: hxRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .hx-mask { display: block; overflow: hidden; padding-bottom: 0.06em; }
        .hx-line { display: block; animation: hxLine 1s cubic-bezier(0.22, 1, 0.36, 1) both; }

        .hx-copy { display: flex; flex-direction: column; align-items: flex-start; }
        .hx-title {
          font-size: clamp(2.4rem, 4.5vw, 3.9rem);
          font-weight: 600;
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: #16161A;
        }
        .hx-accent { color: #F25C43; }
        .hx-lead {
          margin-top: 24px;
          font-size: clamp(1.1rem, 1.7vw, 1.3rem);
          line-height: 1.55;
          color: #55554F;
          max-width: 30ch;
        }

        .hx-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 40px; }
        .hx-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          height: 54px;
          padding: 0 26px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: background-color 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .hx-btn:hover { transform: translateY(-1px); }
        .hx-btn:focus-visible { outline: 2px solid #1A2848; outline-offset: 3px; }
        .hx-btn-primary { background: #16161A; color: #fff; }
        .hx-btn-primary:hover { background: #1A2848; }
        .hx-btn-ghost { color: #16161A; border: 1px solid #CFCBC2; }
        .hx-btn-ghost:hover { border-color: #16161A; }

        .hx-proof { list-style: none; margin-top: 56px; display: flex; gap: clamp(28px, 4vw, 48px); }
        .hx-proof li, .hx-rating {
          display: grid;
          grid-template-columns: auto auto;
          align-items: center;
          column-gap: 8px;
          row-gap: 4px;
          color: inherit;
          text-decoration: none;
        }
        .hx-fig {
          font-stretch: 112%;
          font-size: 28px;
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1;
          color: #16161A;
        }
        .hx-cap { grid-column: 1 / -1; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; color: #6B6B68; }
        .hx-rating:hover .hx-cap { color: #16161A; }
        .hx-stars { display: inline-flex; gap: 1px; }

        /* ── Showcase ── */
        .hx-visual { display: flex; flex-direction: column; }
        .hx-stage {
          position: relative;
          height: 540px;
          border-radius: 28px;
          background: #EDEAE2;
          overflow: hidden;
          animation: hxStage 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
        }
        .hx-phone {
          position: absolute;
          left: 50%;
          top: 56px;
          width: 250px;
          margin: 0;
          padding: 7px;
          background: #14171F;
          border-radius: 36px;
          box-shadow: 0 24px 50px -18px rgba(26, 40, 72, 0.45);
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, filter 0.7s ease;
          will-change: transform;
        }
        .hx-phone img { display: block; width: 100%; height: auto; border-radius: 29px; }
        .hx-phone.is-front { transform: translateX(-50%); z-index: 3; opacity: 1; }
        .hx-phone.is-left { transform: translateX(-122%) translateY(48px) rotate(-6deg) scale(0.82); z-index: 2; opacity: 1; filter: saturate(0.9); }
        .hx-phone.is-right { transform: translateX(22%) translateY(48px) rotate(6deg) scale(0.82); z-index: 2; opacity: 1; filter: saturate(0.9); }
        .hx-phone.is-hidden { transform: translateX(-50%) translateY(70px) scale(0.7); z-index: 1; opacity: 0; }

        .hx-now {
          margin-top: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .hx-now-text { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; min-height: 24px; }
        .hx-now-text strong {
          font-stretch: 112%;
          font-size: 16px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #16161A;
          animation: hxName 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hx-now-text span { font-size: 14px; color: #6B6B68; }

        .hx-ticks { display: flex; gap: 6px; flex-shrink: 0; }
        .hx-tick {
          position: relative;
          width: 22px;
          height: 16px;
          padding: 0;
          border: none;
          background: none;
          cursor: pointer;
        }
        .hx-tick::before {
          content: "";
          position: absolute;
          left: 0; right: 0; top: 50%;
          height: 2px;
          margin-top: -1px;
          background: #D3CFC6;
        }
        .hx-tick.is-on::before { background: #16161A; }
        .hx-tick-fill {
          position: absolute;
          left: 0; right: 0; top: 50%;
          height: 2px;
          margin-top: -1px;
          background: #F25C43;
          transform-origin: left;
          animation: hxFill ${AUTOPLAY_MS}ms linear both;
        }
        .hx-tick:hover::before { background: #8A8783; }
        .hx-tick:focus-visible { outline: 2px solid #1A2848; outline-offset: 2px; border-radius: 2px; }

        /* ── Trusted by ── */
        .hx-trusted {
          max-width: 1200px;
          margin: clamp(3.5rem, 7vw, 5.5rem) auto 0;
          padding-top: 24px;
          border-top: 1px solid #E5E3DD;
          display: flex;
          align-items: baseline;
          gap: 12px 32px;
        }
        .hx-trusted-label { flex-shrink: 0; font-size: 14px; color: #8A8783; }
        .hx-trusted ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 28px; }
        .hx-trusted li {
          font-stretch: 112%;
          font-size: 16px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #6B6B68;
        }

        @media (max-width: 900px) {
          .hx-grid { grid-template-columns: 1fr; gap: 56px; }
          .hx-stage { height: min(108vw, 470px); }
          .hx-phone { width: min(46vw, 230px); top: 40px; }
          .hx-trusted { flex-direction: column; gap: 10px; }
        }
        @media (max-width: 520px) {
          .hx-actions { width: 100%; }
          .hx-actions .hx-btn { flex: 1 1 100%; }
          .hx-proof { margin-top: 44px; }
          .hx-fig { font-size: 24px; }
          .hx-now { flex-direction: column; align-items: flex-start; }
          .hx-trusted ul { gap: 6px 18px; }
          .hx-trusted li { font-size: 15px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hx-in, .hx-line, .hx-stage, .hx-now-text strong { animation: none; }
          .hx-phone, .hx-btn { transition: none; }
        }
      `}</style>
    </section>
  );
}

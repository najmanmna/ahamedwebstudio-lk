import Image from "next/image";

const WA_LINK =
  "https://wa.me/94717411188?text=Hi%20Najman%2C%20I%20saw%20your%20website%20and%20I%27m%20interested%20in%20getting%20a%20website%20built.";
const GOOGLE_REVIEWS_LINK = "https://www.google.com/search?q=Ahamed+Web+Studio+Reviews";

// Real client sites, captured at phone size (see /public/work).
const SHOWCASE = [
  { src: "/work/hedone-skincare.webp", name: "HEDONE Skincare", slot: "left" },
  { src: "/work/north-collective.webp", name: "The North Collective", slot: "right" },
  { src: "/work/elvyn-store.webp", name: "Elvyn Store", slot: "front" },
] as const;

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

export default function Hero() {
  return (
    <section className="hx" aria-labelledby="hx-title">
      <div className="hx-grid">
        {/* ── Copy ── */}
        <div className="hx-copy">
          <p className="hx-kicker hx-in" style={{ animationDelay: "0.05s" }}>
            <span className="hx-dot" aria-hidden="true" />
            Web design studio in Colombo, Sri Lanka
          </p>

          <h1 id="hx-title" className="hx-title hx-in" style={{ animationDelay: "0.12s" }}>
            Finally. A website you&apos;ll actually be{" "}
            <span style={{ color: "#F25C43" }}>proud of.</span>
          </h1>

          <p className="hx-lead hx-in" style={{ animationDelay: "0.2s" }}>
            We build fast, beautiful, professional websites for Sri Lankan businesses, with
            international design quality and prices that make sense locally.
          </p>

          <div className="hx-actions hx-in" style={{ animationDelay: "0.28s" }}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hx-btn hx-btn-wa">
              <WaIcon size={17} />
              Chat on WhatsApp
            </a>
            <a href="#work" className="hx-btn hx-btn-ghost">
              See our work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>

          <div className="hx-proof hx-in" style={{ animationDelay: "0.36s" }}>
            <a href={GOOGLE_REVIEWS_LINK} target="_blank" rel="noopener noreferrer" className="hx-rating">
              <GoogleG />
              <strong>5.0</strong>
              <span className="hx-stars" aria-label="5 out of 5 stars">
                <Star /><Star /><Star /><Star /><Star />
              </span>
              <span className="hx-muted">on Google</span>
            </a>
            <span className="hx-sep" aria-hidden="true" />
            <span><strong>15+</strong> <span className="hx-muted">projects</span></span>
            <span className="hx-sep" aria-hidden="true" />
            <span><strong>7-day</strong> <span className="hx-muted">average delivery</span></span>
          </div>
        </div>

        {/* ── Real work ── */}
        <div className="hx-visual hx-in" style={{ animationDelay: "0.2s" }}>
          <div className="hx-stage">
            {SHOWCASE.map((p) => (
              <figure key={p.name} className={`hx-phone hx-phone-${p.slot}`}>
                <Image
                  src={p.src}
                  alt={`${p.name} website on a phone`}
                  width={790}
                  height={1688}
                  priority={p.slot === "front"}
                  sizes={p.slot === "front" ? "(max-width: 860px) 48vw, 260px" : "(max-width: 860px) 38vw, 210px"}
                />
              </figure>
            ))}
          </div>

          <figure className="hx-quote">
            <span className="hx-stars" aria-label="5 out of 5 stars">
              <Star size={13} /><Star size={13} /><Star size={13} /><Star size={13} /><Star size={13} />
            </span>
            <blockquote>
              &ldquo;For my products I ended up doing even the packaging designs since I
              couldn&apos;t find anyone with good taste. For the first time someone nailed it and
              that&apos;s you!!!&rdquo;
            </blockquote>
            <figcaption>
              <strong>Uthpala Pathirana</strong>
              <span>HEDONE Natural Skincare</span>
            </figcaption>
          </figure>

          <a href="#work" className="hx-caption">
            See all our work
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        .hx {
          background: var(--color-cream);
          padding-top: clamp(6.5rem, 12vw, 8.5rem);
          padding-bottom: clamp(4rem, 8vw, 6.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          overflow: hidden;
        }
        .hx-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: clamp(2.5rem, 5vw, 5rem);
          align-items: center;
        }

        /* Entrance: a single soft rise, no looping motion. */
        @keyframes hxRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .hx-in { animation: hxRise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }

        .hx-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 500;
          color: #1A2848;
          margin-bottom: 26px;
        }
        .hx-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #25D366;
          box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.15);
        }

        .hx-title {
          font-family: var(--font-display);
          font-size: clamp(2.7rem, 5.6vw, 4.6rem);
          font-weight: 700;
          line-height: 1.04;
          letter-spacing: -0.02em;
          color: #1C1C1A;
          text-wrap: balance;
          margin-bottom: 26px;
        }

        .hx-lead {
          font-family: var(--font-sans);
          font-size: clamp(1.05rem, 1.6vw, 1.2rem);
          line-height: 1.75;
          color: #4E4E4B;
          max-width: 500px;
          margin-bottom: 36px;
        }

        .hx-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 40px; }
        .hx-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 26px;
          border-radius: 999px;
          font-family: var(--font-sans);
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: background-color 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .hx-btn:hover { transform: translateY(-1px); }
        .hx-btn:focus-visible { outline: 2px solid #1A2848; outline-offset: 3px; }
        .hx-btn-wa { background: #25D366; color: #fff; box-shadow: 0 8px 22px -8px rgba(37, 211, 102, 0.7); }
        .hx-btn-wa:hover { background: #1FB859; }
        .hx-btn-ghost { color: #1A2848; border: 1px solid #CFCBC2; }
        .hx-btn-ghost:hover { border-color: #1A2848; }

        .hx-proof {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px 18px;
          padding-top: 26px;
          border-top: 1px solid #E5E3DD;
          font-family: var(--font-sans);
          font-size: 15px;
          color: #1C1C1A;
        }
        .hx-proof strong { font-weight: 600; }
        .hx-muted { color: #6B6B68; }
        .hx-sep { width: 1px; height: 18px; background: #DAD7CF; }
        .hx-rating {
          display: inline-flex; align-items: center; gap: 8px;
          color: inherit; text-decoration: none;
        }
        .hx-rating:hover .hx-muted { color: #1A2848; text-decoration: underline; text-underline-offset: 3px; }
        .hx-stars { display: inline-flex; gap: 1px; }

        /* ── Visual ── */
        .hx-visual { position: relative; }
        .hx-stage {
          position: relative;
          height: 560px;
          border-radius: 28px;
          background: #EFECE4;
          overflow: hidden;
        }
        .hx-phone {
          position: absolute;
          bottom: -40px;
          margin: 0;
          padding: 7px;
          background: #14171F;
          border-radius: 36px;
          box-shadow: 0 24px 50px -18px rgba(26, 40, 72, 0.45);
        }
        .hx-phone img { display: block; width: 100%; height: auto; border-radius: 29px; }
        .hx-phone-front { width: 252px; left: 50%; transform: translateX(-50%); bottom: -70px; z-index: 3; }
        .hx-phone-left { width: 210px; left: 6%; bottom: -10px; transform: rotate(-6deg); z-index: 1; }
        .hx-phone-right { width: 210px; right: 6%; bottom: -10px; transform: rotate(6deg); z-index: 2; }

        .hx-quote {
          position: absolute;
          left: -32px;
          bottom: -36px;
          z-index: 4;
          width: 300px;
          margin: 0;
          padding: 18px 20px;
          background: #fff;
          border: 1px solid #E5E3DD;
          border-radius: 16px;
          box-shadow: 0 18px 40px -20px rgba(26, 40, 72, 0.35);
        }
        .hx-quote blockquote {
          margin: 10px 0 14px;
          font-family: var(--font-display);
          font-size: 16px;
          line-height: 1.45;
          color: #1C1C1A;
        }
        .hx-quote figcaption { display: grid; gap: 2px; font-family: var(--font-sans); font-size: 13.5px; }
        .hx-quote figcaption strong { font-weight: 600; color: #1A2848; }
        .hx-quote figcaption span { color: #6B6B68; }

        .hx-caption {
          display: flex; width: fit-content; margin-left: auto;
          align-items: center; gap: 8px;
          margin-top: 54px;
          font-family: var(--font-sans);
          font-size: 14px;
          color: #6B6B68;
          text-decoration: none;
        }
        .hx-caption:hover { color: #1A2848; }

        @media (max-width: 1080px) {
          .hx-quote { left: -16px; width: 270px; }
        }

        @media (max-width: 860px) {
          .hx-grid { grid-template-columns: 1fr; }
          .hx-stage { height: min(112vw, 480px); }
          .hx-phone-front { width: min(48vw, 230px); bottom: -50px; }
          .hx-phone-left, .hx-phone-right { width: min(38vw, 180px); }
          .hx-phone-left { left: 2%; }
          .hx-phone-right { right: 2%; }
          .hx-quote { position: relative; left: auto; top: auto; width: auto; margin-top: -48px; margin-inline: 16px; }
          .hx-caption { margin-top: 16px; margin-left: 0; }
          .hx-quote { bottom: auto; }
        }

        @media (max-width: 520px) {
          .hx-actions .hx-btn { flex: 1 1 100%; }
          .hx-sep { display: none; }
          .hx-proof { gap: 8px 16px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hx-in { animation: none; }
          .hx-btn { transition: none; }
        }
      `}</style>
    </section>
  );
}

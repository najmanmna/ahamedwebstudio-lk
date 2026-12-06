"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useInView } from "./useInView";

const GOOGLE_REVIEWS_LINK = "https://www.google.com/search?q=Ahamed+Web+Studio+Reviews";

// `pull` is an exact excerpt of `text`: never paraphrase client words.
const REVIEWS = [
  {
    name: "Sajid Ifham",
    role: "Founder, ElvynLK",
    thumb: "/work/desktop/elvyn.webp",
    pull: "Ahamed did an excellent job crafting the website exactly to our expectations.",
    text: "I recently got my e-commerce website done by Ahamed Web Studio, and I’m truly impressed! Ahamed did an excellent job crafting the website exactly to our expectations. He’s very responsive, detail-oriented, and fully committed to delivering on time without compromising quality. Highly recommended for anyone looking for a professional and reliable web developer!",
    href: "https://share.google/EY5naJ5pHr2WvKpVj",
  },
  {
    name: "Ambrin Uwais",
    role: "Founder, Ambrins Fabrics and Elda",
    thumb: "/work/desktop/ambrins.webp",
    pull: "He created three websites for my brands and really took the time to understand what I wanted.",
    text: "Working with Ahmed was such a smooth and pleasant experience. He created three websites for my brands and really took the time to understand what I wanted. I loved how he did his own research and came up with something so visually attractive and well thought out. He was always helpful, patient, and easy to communicate with. Definitely someone I’d recommend.",
    href: "https://share.google/O4xhga8JViIzru6C6",
  },
  {
    name: "Mafaza Razeek",
    role: "Ignite The Soul, Qatar",
    thumb: "/work/desktop/ignite.webp",
    pull: "He understood the vision of Ignite the Soul and created a website that represents my brand beautifully.",
    text: "I am very happy with the service provided by Ahamed Web Studio. Ahamed was professional, patient and attentive to my ideas throughout the process. He understood the vision of Ignite the Soul and created a website that represents my brand beautifully. He was responsive, supportive and willing to make the necessary changes until I was completely satisfied. I truly appreciate his dedication and attention to detail. I highly recommend Ahamed Web Studio to anyone looking for reliable and professional website-design services. Thank you for bringing my vision to life!",
    href: "https://share.google/t9ljtIjffiakZOSpl",
  },
  {
    name: "Uthpala Pathirana",
    role: "Founder, Hedone Skincare",
    thumb: "/work/desktop/hedone.webp",
    pull: "He had done the website up to international level.",
    text: "When I reached Ahamed, he quickly attended to my work discussing my requirements and expectations — I was impressed with how service oriented he was. Within a very few days he delivered the work, my jaw was literally dropped! He had done the website up to international level. Worth every penny and you won’t regret it!!!",
    href: "https://share.google/DFX35MlVTZiboSNFu",
  },
  {
    name: "Hanisha Hayath",
    role: "Founder, Noorul Hudha Institute",
    thumb: "/work/desktop/noorul.webp",
    pull: "The whole process was smooth and convenient from start to finish.",
    text: "I had a wonderful experience working with you on my website. You did an excellent job, and the whole process was smooth and convenient from start to finish. I truly appreciate your professionalism, creativity, and attention to detail. Highly recommended!",
    href: "https://share.google/Mhahj9wAgm1BVuSUS",
  },
  {
    name: "North Collective",
    role: "Online store, Sri Lanka",
    thumb: "/work/desktop/north.webp",
    pull: "Ahamed Web Studio delivered an outstanding e-commerce website for North Collective.",
    text: "Ahamed Web Studio delivered an outstanding e-commerce website for North Collective. The team was highly responsive, understood our vision perfectly, and created a fast, premium-looking website that exceeded our expectations. Highly recommended for anyone looking for a professional and reliable web development partner.",
    href: "https://share.google/QI6oAwZ8SfIHFkrD2",
  },
];

const ROTATE_MS = 8000;

const GoogleG = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9A8.7 8.7 0 0 0 17.64 9.2z"/>
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.55-1.84.87-3.06.87-2.36 0-4.36-1.6-5.08-3.75H.9v2.33A9 9 0 0 0 9 18z"/>
    <path fill="#FBBC05" d="M3.92 10.68A5.4 5.4 0 0 1 3.64 9c0-.58.1-1.15.28-1.68V4.99H.9A9 9 0 0 0 0 9c0 1.45.35 2.83.9 4.01l3.02-2.33z"/>
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8.97 8.97 0 0 0 9 0 9 9 0 0 0 .9 4.99l3.02 2.33C4.64 5.18 6.64 3.58 9 3.58z"/>
  </svg>
);

const Stars = ({ size = 14 }: { size?: number }) => (
  <span className="cr-stars" aria-hidden="true">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="#F5A623">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </span>
);

function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );
}

export default function GoogleReviews() {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const running = inView && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % REVIEWS.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [running, active]);

  const r = REVIEWS[active];

  return (
    <section ref={ref} aria-labelledby="cr-title" className={`cr ${inView ? "is-in" : ""} ${running ? "is-running" : ""}`}>
      <div className="cr-inner">
        <header className="cr-head">
          <h2 id="cr-title" className="cr-title">
            <span className="m-mask"><span className="m-line">What clients say</span></span>
          </h2>
          <a href={GOOGLE_REVIEWS_LINK} target="_blank" rel="noopener noreferrer" className="cr-rating m-fade" style={{ "--d": "0.15s" } as React.CSSProperties}>
            <GoogleG size={18} />
            <strong>5.0</strong>
            <Stars />
            <span>on Google</span>
          </a>
        </header>

        <div
          className="cr-body"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* The quote */}
          <figure className="cr-quote m-fade" style={{ "--d": "0.2s" } as React.CSSProperties} aria-live="polite">
            <div key={active} className="cr-swap">
              <svg className="cr-mark" width="44" height="34" viewBox="0 0 44 34" fill="#F25C43" aria-hidden="true">
                <path d="M0 34V20.5C0 8.8 6 2 18 0l1.6 5C13 6.8 10 10.4 9.6 16H18v18H0Zm25 0V20.5C25 8.8 31 2 43 0l1 5c-6.6 1.8-9.6 5.4-10 11H43v18H25Z" />
              </svg>
              <blockquote className="cr-pull">{r.pull}</blockquote>
              <p className="cr-full">{r.text}</p>
              <figcaption className="cr-by">
                <span><strong>{r.name}</strong>{r.role}</span>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="cr-source">
                  Read on Google
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </a>
              </figcaption>
            </div>
          </figure>

          {/* Who said it */}
          <ul className="cr-list" role="tablist" aria-label="Client reviews">
            {REVIEWS.map((rv, i) => (
              <li key={rv.name} className="m-fade" style={{ "--d": `${0.3 + i * 0.08}s` } as React.CSSProperties}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`cr-who ${i === active ? "is-on" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="cr-thumb">
                    <Image src={rv.thumb} alt="" width={1200} height={750} sizes="64px" />
                  </span>
                  <span className="cr-who-text">
                    <strong>{rv.name}</strong>
                    <span>{rv.role.replace("Founder, ", "")}</span>
                  </span>
                  <span className="cr-progress" aria-hidden="true"><i /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .cr {
          background: var(--color-cream);
          padding-block: clamp(5rem, 10vw, 8.5rem);
          padding-inline: clamp(1.25rem, 6vw, 4rem);
          border-top: 1px solid #E5E3DD;
        }
        .cr-inner { max-width: 1200px; margin: 0 auto; }

        .cr-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 16px 48px; flex-wrap: wrap;
          margin-bottom: clamp(40px, 6vw, 72px);
        }
        .cr-title {
          font-size: clamp(2.2rem, 4.4vw, 3.4rem);
          font-weight: 600; letter-spacing: -0.04em; line-height: 1;
          color: #16161A;
        }
        .cr-rating {
          display: inline-flex; align-items: center; gap: 10px;
          color: #55554F; font-size: 15px; text-decoration: none;
        }
        .cr-rating strong { font-size: 20px; font-weight: 600; color: #16161A; font-stretch: 118%; }
        .cr-rating:hover span:last-child { color: #16161A; text-decoration: underline; text-underline-offset: 4px; }
        .cr-stars { display: inline-flex; gap: 2px; }

        .cr-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 340px;
          gap: clamp(40px, 7vw, 110px);
          align-items: start;
        }

        /* Quote */
        .cr-quote { margin: 0; min-height: 420px; }
        .cr-swap { animation: cr-in 0.7s var(--ease-out-soft) both; }
        @keyframes cr-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .cr-mark { display: block; margin-bottom: 22px; }
        .cr-pull {
          font-size: clamp(1.6rem, 3.2vw, 2.6rem);
          font-weight: 500;
          font-stretch: 110%;
          letter-spacing: -0.03em;
          line-height: 1.16;
          color: #16161A;
          text-wrap: balance;
        }
        .cr-full {
          margin-top: 24px;
          max-width: 60ch;
          font-size: 16px; line-height: 1.7; color: #6B6B66;
        }
        .cr-by {
          margin-top: 28px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px 24px; flex-wrap: wrap;
          font-size: 15px; color: #6B6B66;
        }
        .cr-by strong { display: block; color: #16161A; font-weight: 600; font-size: 16px; }
        .cr-source {
          display: inline-flex; align-items: center; gap: 6px;
          color: #16161A; font-weight: 500; font-size: 14.5px;
          text-decoration: underline; text-decoration-color: #CFCBC2; text-underline-offset: 4px;
        }
        .cr-source:hover { color: #F25C43; text-decoration-color: #F25C43; }

        /* Client list */
        .cr-list { list-style: none; border-top: 1px solid #E0DDD5; }
        .cr-who {
          position: relative;
          width: 100%;
          display: flex; align-items: center; gap: 16px;
          padding: 18px 0;
          border: 0; border-bottom: 1px solid #E0DDD5;
          background: none; cursor: pointer; text-align: left;
          font: inherit; color: inherit;
          opacity: 0.45;
          transition: opacity 0.3s;
        }
        .cr-who:hover, .cr-who.is-on { opacity: 1; }
        .cr-who:focus-visible { outline: 2px solid #F25C43; outline-offset: 2px; }
        .cr-thumb {
          flex-shrink: 0;
          width: 64px; height: 48px;
          border-radius: 8px; overflow: hidden;
          background: #E5E2DA;
          transition: transform 0.4s var(--ease-out-soft);
        }
        .cr-who.is-on .cr-thumb { transform: scale(1.06); }
        .cr-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: top center; }
        .cr-who-text { min-width: 0; }
        .cr-who-text strong { display: block; font-size: 16px; font-weight: 600; color: #16161A; line-height: 1.3; }
        .cr-who-text span { display: block; font-size: 14px; color: #6B6B66; line-height: 1.4; }

        /* Progress line under the active client */
        .cr-progress {
          position: absolute; left: 0; right: 0; bottom: -1px; height: 2px;
          overflow: hidden;
        }
        .cr-progress i {
          display: block; height: 100%; width: 100%;
          background: #F25C43;
          transform: scaleX(0); transform-origin: left center;
        }
        .cr-who.is-on .cr-progress i { transform: scaleX(1); }
        .is-running .cr-who.is-on .cr-progress i {
          animation: cr-fill ${ROTATE_MS}ms linear both;
        }
        @keyframes cr-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }

        @media (max-width: 900px) {
          .cr-body { grid-template-columns: 1fr; gap: 36px; }
          .cr-list { order: -1; display: grid; grid-template-columns: 1fr 1fr; column-gap: 16px; border-top: 0; }
          .cr-who { gap: 12px; padding: 12px 0; }
          .cr-thumb { width: 48px; height: 36px; }
          .cr-who-text span { display: none; }
          .cr-quote { min-height: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cr-swap { animation: none; }
          .cr-thumb { transition: none; }
        }
      `}</style>
    </section>
  );
}

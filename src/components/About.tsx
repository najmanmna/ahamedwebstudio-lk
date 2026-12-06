"use client";

import { useEffect, useRef, useState } from "react";

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function About() {
  const ref = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setEntered(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: "var(--color-cream)",
        paddingBlock: "clamp(5rem,10vw,8rem)",
        paddingInline: "clamp(1.25rem,6vw,4rem)",
        borderTop: "1px solid #E5E3DD",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* ── TOP: Photo + Bio ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr",
          gap: "clamp(2.5rem,5vw,6rem)",
          alignItems: "center",
          marginBottom: "clamp(4rem,8vw,6rem)",
        }} className="about-grid">

          {/* Photo column */}
          <div style={{
            opacity: entered ? 1 : 0,
            transform: entered ? "translateX(0)" : "translateX(-24px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}>
            {/* Photo frame */}
            <div style={{ position: "relative", display: "inline-block", width: "100%" }}>
              {/* Offset border decoration */}
              <div style={{
                position: "absolute",
                top: 12, left: 12,
                right: -12, bottom: -12,
                border: "1px solid #E5E3DD",
                borderRadius: 12,
                zIndex: 0,
              }} />
              {/* Photo */}
              <div style={{
                position: "relative", zIndex: 1,
                borderRadius: 10,
                overflow: "hidden",
                background: "#E8E4DC",
                aspectRatio: "4/5",
              }}>
                {/* Fallback gradient behind the photo */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(160deg, #1A2848 0%, #243660 50%, #F25C43 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{
                    fontFamily: "var(--font-display)", fontStretch: "118%", letterSpacing: "-0.025em",
                    fontSize: 80, fontWeight: 600,
                    color: "rgba(255,255,255,0.15)",
                  }}>N</span>
                </div>
                <img
                  src="/najman.jpeg"
                  alt="Najman — Ahamed Web Studio"
                  style={{
                    position: "absolute", inset: 0,
                    width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "top center",
                    display: "block",
                    zIndex: 1,
                  }}
                  onError={e => { e.currentTarget.style.display = "none"; }}
                />
                {/* Caption on the photo */}
                <div style={{
                  position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 2,
                  padding: "56px 20px 18px",
                  background: "linear-gradient(to top, rgba(14,15,18,0.72) 0%, rgba(14,15,18,0) 100%)",
                }}>
                  <p style={{
                    display: "flex", alignItems: "center", gap: 9,
                    fontFamily: "var(--font-sans)",
                    fontSize: 15, fontWeight: 500,
                    color: "#fff", lineHeight: 1.3,
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" />
                      <path d="M6 11.3v4.2c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.2" />
                      <path d="M22 9.5v5" />
                    </svg>
                    Computer Systems Engineer
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Bio column */}
          <div style={{
            opacity: entered ? 1 : 0,
            transform: entered ? "translateX(0)" : "translateX(24px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}>
            <h2 style={{
              fontFamily: "var(--font-display)", fontStretch: "118%", letterSpacing: "-0.025em",
              fontSize: "clamp(2rem,4vw,3rem)",
              fontWeight: 600, color: "#1C1C1A",
              lineHeight: 1.1, marginBottom: 24,
            }}>
              I&apos;m Najman. I build websites that work.
            </h2>

            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: 16, fontWeight: 400,
              color: "#4E4E4B", lineHeight: 1.8,
              marginBottom: 20,
            }}>
              Solution architect and developer in Colombo. I understand the business first, then design and engineer what it needs.
            </p>

            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: 16, fontWeight: 400,
              color: "#4E4E4B", lineHeight: 1.8,
              marginBottom: 20,
            }}>
              I also build for agencies in the UK and Dubai. You work with me directly, from first call to launch.
            </p>

            {/* Signature-style sign-off */}
            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              paddingTop: 20,
              borderTop: "1px solid #E5E3DD",
            }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: "50%",
                background: "#1A2848",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <span style={{
                  fontFamily: "var(--font-display)", fontStretch: "118%", letterSpacing: "-0.025em",
                  fontSize: 20, fontWeight: 600, color: "#fff",
                }}>N</span>
              </div>
              <div>
                <p style={{
                  fontFamily: "var(--font-display)", fontStretch: "118%", letterSpacing: "-0.025em",
                  fontSize: 16, fontWeight: 600,
                  color: "#1C1C1A", marginBottom: 2,
                }}>Ahamed Najman</p>
                <p style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 13, letterSpacing: "0.01em",
                  color: "#4E4E4B",
                }}>Founder · Ahamed Web Studio · Colombo</p>
              </div>
              <a
                href="https://wa.me/94717411188"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginLeft: "auto",
                  display: "flex", alignItems: "center", gap: 7,
                  padding: "9px 16px",
                  background: "#25D366",
                  borderRadius: 6,
                  fontFamily: "var(--font-sans)",
                  fontSize: 14, letterSpacing: "0.01em",
                  color: "#fff", textDecoration: "none", flexShrink: 0,
                  boxShadow: "0 4px 16px rgba(37,211,102,0.3)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(37,211,102,0.4)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(37,211,102,0.3)";
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Say hello
              </a>
            </div>
          </div>
        </div>


      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import StudioChat from "./chat/StudioChat";

// The chat replaces the floating WhatsApp button. It's on in development; in
// production it stays off until NEXT_PUBLIC_CHAT=on is set (with GEMINI_API_KEY).
const CHAT_ON = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_CHAT === "on";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [year] = useState(new Date().getFullYear());
  const [time, setTime] = useState("");

  // Live Colombo time
  useEffect(() => {
    const tick = () => {
      setTime(new Date().toLocaleTimeString("en-LK", {
        timeZone: "Asia/Colombo",
        hour: "2-digit", minute: "2-digit", hour12: true,
      }));
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  const waLink = "https://wa.me/94717411188?text=Hi%20Najman%2C%20I%27m%20interested%20in%20getting%20a%20website%20built.";

  return (
    <footer style={{
      background: "#111827",
      paddingBlock: "clamp(3rem,6vw,5rem)",
      paddingInline: "clamp(1.25rem,6vw,4rem)",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* ── Top row ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: "clamp(2rem,5vw,4rem)",
          paddingBottom: "clamp(2rem,4vw,3rem)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          marginBottom: "clamp(1.5rem,3vw,2.5rem)",
        }} className="footer-grid">

          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "left", gap: 10, marginBottom: 12 }}>
              <img
                src="/logo-trans.png"
                alt="Ahamed Web Studio"
                style={{ height: 84, width: "auto", display: "block" }}
              />
              {/* <div>
                <span style={{
                  fontFamily: "var(--font-display)", fontStretch: "118%", letterSpacing: "-0.025em",
                  fontSize: 14, fontWeight: 600,
                  color: "#fff", display: "block", lineHeight: 1.1,
                }}>Ahamed Web Studio</span>
                <span style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 12, letterSpacing: "0.01em",
                  color: "rgba(255,255,255,0.45)",
                }}>Colombo, Sri Lanka</span>
              </div> */}
            </div>
            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14, fontWeight: 400,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.75, maxWidth: 280,
              marginBottom: 20,
            }}>
              Websites, stores and digital platforms, engineered to grow your business. Colombo, working worldwide.
            </p>
            {/* Live time */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#25D366",
                boxShadow: "0 0 0 3px rgba(37,211,102,0.15)",
              }} />
              <span style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13, letterSpacing: "0.01em",
                color: "rgba(255,255,255,0.5)",
              }}>Colombo · {time}</span>
            </div>

            {/* Registered business */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
              <span style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13, letterSpacing: "0.01em",
                color: "rgba(255,255,255,0.5)",
              }}>Registered Business in Sri Lanka</span>
            </div>
          </div>

          {/* Nav column */}
          <div>
            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13, letterSpacing: "0.01em",
              color: "rgba(255,255,255,0.45)", marginBottom: 16,
            }}>Navigate</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Work",          href: "/#work" },
                { label: "Services",      href: "/#services" },
                { label: "Online stores", href: "/online-stores" },
                { label: "Approach",      href: "/#process" },
                { label: "About",         href: "/#about" },
                { label: "Contact",       href: "/#contact" },
              ].map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={e => {
                    if (!l.href.includes("#") || !isHome) return;
                    e.preventDefault();
                    document.querySelector(`#${l.href.split("#")[1]}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14, fontWeight: 400,
                    color: "rgba(255,255,255,0.65)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    width: "fit-content",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.95)"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.65)"}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact column */}
          <div>
            <p style={{
              fontFamily: "var(--font-sans)",
              fontSize: 13, letterSpacing: "0.01em",
              color: "rgba(255,255,255,0.45)", marginBottom: 16,
            }}>Get in touch</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: "#25D366",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, letterSpacing: "0.01em", color: "rgba(255,255,255,0.45)", marginBottom: 1 }}>WhatsApp</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "rgba(255,255,255,0.8)", fontWeight: 400 }}>+94 71 741 1188</p>
                </div>
              </a>

              <a
                href="mailto:hello@ahamedwebstudio.lk"
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, letterSpacing: "0.01em", color: "rgba(255,255,255,0.45)", marginBottom: 1 }}>Email</p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, color: "rgba(255,255,255,0.8)", fontWeight: 400 }}>hello@ahamedwebstudio.lk</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom row ── */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13, letterSpacing: "0.01em",
            color: "rgba(255,255,255,0.4)",
          }}>
            © {year} Ahamed Web Studio · All rights reserved
          </p>
          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13, letterSpacing: "0.01em",
            color: "rgba(255,255,255,0.4)",
          }}>
            Built by Ahamed Web Studio · Colombo 🇱🇰
          </p>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      {/* ── Studio chat, or the floating WhatsApp button while chat is off ── */}
      {CHAT_ON ? (
        <StudioChat />
      ) : (
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-float"
          aria-label="Chat on WhatsApp"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>
      )}
    </footer>
  );
}
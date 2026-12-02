"use client";

import { useEffect, useRef, useState } from "react";
import s from "./spaeti.module.css";
import { NAV } from "./data";

const Chevron = ({ open }: { open: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform 0.15s" }}>
    <path d="M6 9.5l6 6 6-6" />
  </svg>
);

/**
 * A working preview of the proposed spaeti4you.de menu: a bar with a Company
 * dropdown on wide screens, a Menu button with a Company group on phones.
 * Items are labels only; this is an illustration, not site navigation.
 */
export default function NavPreview() {
  const [dropOpen, setDropOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Desktop mice: open on hover, close shortly after leaving (the delay lets
  // the pointer cross the gap into the dropdown). Touch and keyboard use click.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);

  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!dropOpen) openedByHover.current = true;
    setDropOpen(true);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setDropOpen(false), 200);
  };
  const clickToggle = () => {
    // A click right after hover-opening should keep it open, not close it.
    if (openedByHover.current) {
      openedByHover.current = false;
      setDropOpen(true);
      return;
    }
    setDropOpen((o) => !o);
  };

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    if (!dropOpen) openedByHover.current = false;
  }, [dropOpen]);

  useEffect(() => {
    if (!dropOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setDropOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [dropOpen, menuOpen]);

  return (
    <div ref={ref} className={s.navPrev}>
      <div className={s.navBar}>
        <span className={s.navBrand}>Späti&nbsp;4&nbsp;You</span>

        {/* Wide screens: inline menu with a Company dropdown */}
        <ul className={s.navItems} aria-label="Proposed main navigation">
          {NAV.map((item) =>
            item.children ? (
              <li key={item.label} className={s.navDropWrap} onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                <button
                  type="button"
                  className={s.navItem}
                  aria-expanded={dropOpen}
                  aria-controls="nav-prev-company"
                  onClick={clickToggle}
                >
                  {item.label}
                  <Chevron open={dropOpen} />
                </button>
                <ul id="nav-prev-company" className={s.navDrop} hidden={!dropOpen}>
                  {item.children.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.label}>
                <span className={`${s.navItem} ${item.label === "Home" ? s.navItemOn : ""}`}>{item.label}</span>
              </li>
            )
          )}
        </ul>

        {/* Phones: menu button */}
        <button
          type="button"
          className={s.navMenuBtn}
          aria-expanded={menuOpen}
          aria-controls="nav-prev-mobile"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <ul id="nav-prev-mobile" className={s.navMobile} hidden={!menuOpen} aria-label="Proposed mobile navigation">
        {NAV.map((item) =>
          item.children ? (
            <li key={item.label}>
              <button
                type="button"
                className={s.navMobileRow}
                aria-expanded={groupOpen}
                aria-controls="nav-prev-mobile-company"
                onClick={() => setGroupOpen((o) => !o)}
              >
                {item.label}
                <Chevron open={groupOpen} />
              </button>
              <ul id="nav-prev-mobile-company" className={s.navMobileSub} hidden={!groupOpen}>
                {item.children.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ) : (
            <li key={item.label}>
              <span className={s.navMobileRow}>{item.label}</span>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

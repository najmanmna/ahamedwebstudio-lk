"use client";

import { useEffect, useState } from "react";
import s from "./spaeti.module.css";
import { SECTIONS } from "./data";

/** Highlights the section currently being read; works without JS as plain anchors. */
function useActiveSection() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  useEffect(() => {
    const els = SECTIONS.map((x) => document.getElementById(x.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function TocRail() {
  const active = useActiveSection();
  return (
    <nav className={s.rail} aria-label="Proposal contents">
      <p className={s.railTitle}>Contents</p>
      <ol>
        {SECTIONS.map((x, i) => (
          <li key={x.id}>
            <a href={`#${x.id}`} aria-current={active === x.id ? "true" : undefined} className={active === x.id ? s.railActive : undefined}>
              <span className={s.railNum}>{String(i + 1).padStart(2, "0")}</span>
              {x.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TocMobile() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const current = SECTIONS.find((x) => x.id === active) ?? SECTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={s.mobileToc}>
      <button
        type="button"
        className={s.mobileTocBtn}
        aria-expanded={open}
        aria-controls="spaeti-toc-sheet"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={s.mobileTocLabel}>Contents</span>
        <span className={s.mobileTocCurrent}>{current.label}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined }}>
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </button>
      <ol id="spaeti-toc-sheet" className={s.mobileTocSheet} hidden={!open}>
        {SECTIONS.map((x, i) => (
          <li key={x.id}>
            <a href={`#${x.id}`} onClick={() => setOpen(false)} aria-current={active === x.id ? "true" : undefined}>
              <span className={s.railNum}>{String(i + 1).padStart(2, "0")}</span>
              {x.label}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

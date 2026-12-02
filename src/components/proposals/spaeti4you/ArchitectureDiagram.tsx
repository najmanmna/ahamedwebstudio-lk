"use client";

import { useState } from "react";
import s from "./spaeti.module.css";
import { ARCH_FLOW, ARCH_PACKAGES } from "./data";

/**
 * Visitors → domain → Next.js → Sanity, with the shared packages underneath.
 * Each part is a button; the explanation below updates to the selected part.
 */
export default function ArchitectureDiagram() {
  const all = [...ARCH_FLOW, ARCH_PACKAGES];
  const [selected, setSelected] = useState("nextjs");
  const current = all.find((n) => n.id === selected) ?? ARCH_FLOW[2];

  return (
    <div className={s.arch}>
      <p className={s.archHint}>Select any part of the diagram to see what it does.</p>
      <ol className={s.archFlow} aria-label="How a visit reaches the website">
        {ARCH_FLOW.map((n, i) => (
          <li key={n.id} className={s.archStep}>
            <button
              type="button"
              className={`${s.archNode} ${n.id === "nextjs" ? s.archNodeKey : ""} ${selected === n.id ? s.archNodeOn : ""}`}
              aria-pressed={selected === n.id}
              aria-controls="arch-explain"
              onClick={() => setSelected(n.id)}
            >
              <span className={s.archNodeTitle}>{n.title}</span>
              <span className={s.archNodeSub}>{n.sub}</span>
            </button>
            {i < ARCH_FLOW.length - 1 && <span className={s.archArrow} aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <button
        type="button"
        className={`${s.archPackages} ${selected === ARCH_PACKAGES.id ? s.archNodeOn : ""}`}
        aria-pressed={selected === ARCH_PACKAGES.id}
        aria-controls="arch-explain"
        onClick={() => setSelected(ARCH_PACKAGES.id)}
      >
        <span className={s.archPkgHead}>
          <span className={s.archNodeTitle}>{ARCH_PACKAGES.title}</span>
          <span className={s.archNodeSub}>{ARCH_PACKAGES.sub}</span>
        </span>
        <span className={s.archPkgList}>
          {ARCH_PACKAGES.items.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </span>
      </button>

      <div id="arch-explain" className={s.archExplain} aria-live="polite">
        {/* Keyed so the fade replays on every selection. */}
        <div key={current.id} className={s.archExplainBody}>
          <p className={s.archExplainTitle}>{current.title}</p>
          <p>{current.body}</p>
        </div>
      </div>
    </div>
  );
}

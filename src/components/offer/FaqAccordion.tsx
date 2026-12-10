"use client";

import { useId, useState } from "react";

/** Accessible accordion: real buttons, aria-expanded/controls, all collapsed by default. */
export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <div className="divide-y divide-[#DAD7CF] border-y border-[#DAD7CF]">
      {items.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={f.q}>
            <h3 className="m-0 text-inherit [font-stretch:100%]">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight text-[#16161A] transition-colors hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral sm:text-xl"
              >
                {f.q}
                <svg
                  width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" aria-hidden="true"
                  className={`shrink-0 text-ink-muted motion-safe:transition-transform motion-safe:duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="pb-6 pr-10"
            >
              <p className="max-w-[68ch] text-base leading-relaxed text-[#55554F]">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HANDOFF_MARKER } from "@/lib/chat/shared";
import "./chat.css";

// ── Config ───────────────────────────────────────────────────────────────────
const WA_NUMBER = "94717411188";
const MAX_CHARS = 500;
const MAX_TURNS = 12; // keep in step with LIMITS.userTurns in src/lib/chat/limits.ts
const STORE_KEY = "aws-chat-v1";
const SEEN_KEY = "aws-chat-seen"; // sessionStorage: the "1" badge and preview go once the chat is opened

// Has the visitor opened the chat in this tab? Server render says no, so the badge is in the HTML.
const seenListeners = new Set<() => void>();
const seenStore = {
  subscribe(fn: () => void) {
    seenListeners.add(fn);
    return () => seenListeners.delete(fn);
  },
  get() {
    try {
      return sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  },
  mark() {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    seenListeners.forEach((fn) => fn());
  },
};

const STARTERS = [
  "How much does an online store cost?",
  "How long does a website take?",
  "Can I see your work?",
  "What's in the Year-End Offer?",
];

// Page paths and client domains in replies become links.
const LINKS: Record<string, string> = {
  "/year-end-offer": "/year-end-offer",
  "/online-stores": "/online-stores",
  "/prayerstop": "/prayerstop",
  "elvynstore.com": "https://elvynstore.com",
  "elda.lk": "https://elda.lk",
  "ambrinsfabrics.lk": "https://ambrinsfabrics.lk",
  "thebalancedpantry.lk": "https://thebalancedpantry.lk",
};

type Msg = {
  role: "user" | "assistant";
  content: string;
  /** Client-side notes (errors, limits). Never sent to the AI. */
  note?: boolean;
};

type Status = "idle" | "thinking" | "streaming";

// ── Helpers ──────────────────────────────────────────────────────────────────
/** WhatsApp link with every question the visitor asked, so Najman sees what they care about. */
function waHref(questions: string[] = []) {
  const base = "Hi Najman, I was chatting on your website.";
  const recent = questions
    .map((q) => q.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(-8) // keep the link a sensible length
    .map((q) => (q.length > 200 ? `${q.slice(0, 197)}...` : q));
  let text = base;
  if (recent.length === 1) text = `${base} My question: ${recent[0]}`;
  else if (recent.length > 1) text = `${base} I asked:\n${recent.map((q, n) => `${n + 1}. ${q}`).join("\n")}`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Hides the handoff marker, including a half-streamed one at the end. */
function visibleText(raw: string) {
  let text = raw.split(HANDOFF_MARKER).join("");
  for (let n = HANDOFF_MARKER.length - 1; n > 0; n--) {
    if (text.endsWith(HANDOFF_MARKER.slice(0, n))) {
      text = text.slice(0, -n);
      break;
    }
  }
  return text.trim();
}

function Linked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((tok, i) => {
        const core = tok.replace(/[.,!?;:)]+$/, "");
        const href = LINKS[core.toLowerCase()];
        if (!href) return tok;
        const external = href.startsWith("http");
        return (
          <span key={i}>
            <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{core}</a>
            {tok.slice(core.length)}
          </span>
        );
      })}
    </>
  );
}

/** Words fade in as they stream. Spans are keyed by position, so earlier words don't re-animate. */
function LiveText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=\s)/).map((w, i) => (
        <span key={i} className="sc-w">{w}</span>
      ))}
    </>
  );
}

// ── Icons (hand-drawn SVG) ───────────────────────────────────────────────────
const WaIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4" />
  </svg>
);

const ArrowUp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Close = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/** Speech bubble for the launcher */
const ChatIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" />
    <path d="M8.5 9.5h.01M12 9.5h.01M15.5 9.5h.01" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

/** The "thinking" pen stroke: a coral line that keeps writing itself. */
const PenStroke = () => (
  <svg className="sc-pen" width="64" height="18" viewBox="0 0 64 18" fill="none" aria-hidden="true">
    <path d="M2 11c5-7 9-7 11-1s6 6 9 0 7-7 10-1 6 6 10 0 7-6 10-1 6 4 10 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength={1} />
  </svg>
);

// ── Component ────────────────────────────────────────────────────────────────
export default function StudioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [demo, setDemo] = useState(false);
  const [drag, setDrag] = useState(0);
  const [teaserClosed, setTeaserClosed] = useState(false);
  const seen = useSyncExternalStore(seenStore.subscribe, seenStore.get, () => false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const restored = useRef(false);
  const dragStart = useRef<number | null>(null);

  const userTurns = messages.filter((m) => m.role === "user").length;
  const atLimit = userTurns >= MAX_TURNS;
  const busy = status !== "idle";
  const questions = messages.filter((m) => m.role === "user").map((m) => m.content);
  const lastReply = messages.at(-1);
  const showHandoff =
    !busy &&
    !!lastReply &&
    lastReply.role === "assistant" &&
    (lastReply.note || lastReply.content.includes(HANDOFF_MARKER) || atLimit);

  // ── Open / close ──
  const openChat = useCallback(() => {
    if (!restored.current) {
      restored.current = true;
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
        if (Array.isArray(saved)) setMessages(saved);
      } catch {}
    }
    setOpen(true);
    seenStore.mark();
    // Don't pop the keyboard up on phones; do focus on desktop.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
    }
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    setDrag(0);
    setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  // Escape closes; phones get a scroll lock while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    document.addEventListener("keydown", onKey);
    const phone = window.matchMedia("(max-width: 640px)").matches;
    const prev = document.body.style.overflow;
    if (phone) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      if (phone) document.body.style.overflow = prev;
    };
  }, [open, closeChat]);

  // Keep the conversation across pages in this tab.
  useEffect(() => {
    if (!restored.current || busy) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages, busy]);

  // Follow new text to the bottom.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: status === "streaming" ? "auto" : "smooth" });
  }, [messages, status]);

  useEffect(() => () => abortRef.current?.abort(), []);

  // ── Sending ──
  const send = useCallback(
    async (text: string) => {
      const q = text.trim().slice(0, MAX_CHARS);
      if (!q || busy || atLimit) return;

      const history: Msg[] = [...messages, { role: "user", content: q }];
      setMessages(history);
      setInput("");
      setStatus("thinking");

      const fail = (content: string) => {
        setMessages((m) => [...m, { role: "assistant", content, note: true }]);
        setStatus("idle");
      };

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.filter((m) => !m.note).map(({ role, content }) => ({ role, content })),
          }),
          signal: ctrl.signal,
        });
        if (res.status === 429) return fail("You've sent a lot of messages in a short time. Najman can pick this up on WhatsApp.");
        if (!res.ok || !res.body) return fail("The assistant is taking a short break. Najman can answer you directly on WhatsApp.");
        setDemo(res.headers.get("X-Chat-Provider") === "demo");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let reply = "";
        setMessages((m) => [...m, { role: "assistant", content: "" }]);
        setStatus("streaming");
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          const snapshot = reply;
          setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: snapshot }]);
        }
        if (!visibleText(reply)) {
          setMessages((m) => m.slice(0, -1));
          return fail("I couldn't answer that one. Najman can help on WhatsApp.");
        }
        setStatus("idle");
      } catch {
        if (ctrl.signal.aborted) return;
        setMessages((m) => (m.at(-1)?.role === "assistant" && !m.at(-1)?.content ? m.slice(0, -1) : m));
        fail("The connection dropped. Najman can answer you directly on WhatsApp.");
      }
    },
    [messages, busy, atLimit],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setStatus("idle");
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {}
  };

  // ── Swipe down to close (phones) ──
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return;
    dragStart.current = e.clientY;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    setDrag(Math.max(0, e.clientY - dragStart.current));
  };
  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (drag > 110) closeChat();
    else setDrag(0);
  };

  const empty = messages.length === 0;

  return (
    <div className="sc" data-open={open || undefined} data-dragging={drag > 0 || undefined}>
      {/* Phones: dims the page above the sheet; tap to close */}
      <div className="sc-backdrop" onClick={closeChat} aria-hidden="true" />

      {/* Phones: the "1" sits outside the round button, over its corner (the shell's clip would cut it off) */}
      {!seen && !open && <span className="sc-badge sc-badge--out" aria-hidden="true">1</span>}

      {/* ── Message preview beside the launcher, until the chat is opened ── */}
      {!seen && !teaserClosed && !open && (
        <div className="sc-teaser">
          <button type="button" className="sc-teaser-body" onClick={openChat}>
            <span className="sc-teaser-from">Ahamed Web Studio</span>
            <span className="sc-teaser-text">Hi! Planning a website or online store? Ask us anything.</span>
          </button>
          <button type="button" className="sc-teaser-close" onClick={() => setTeaserClosed(true)} aria-label="Dismiss message">
            <Close />
          </button>
        </div>
      )}
      <div className="sc-shell" style={drag ? { transform: `translateY(${drag}px)` } : undefined}>
        {/* ── Launcher: the pill that grows into the panel ── */}
        <button
          ref={launcherRef}
          type="button"
          className="sc-launcher"
          onClick={openChat}
          aria-haspopup="dialog"
          aria-expanded={open}
          inert={open}
        >
          <span className="sc-launch-icon">
            <ChatIcon />
            {!seen && <span className="sc-badge" aria-hidden="true">1</span>}
          </span>
          <span className="sc-launch-text">Ask the studio</span>
          {!seen && <span className="sr-only">, 1 new message</span>}
        </button>

        {/* ── Panel ── */}
        <section className="sc-panel" role="dialog" aria-label="Ask Ahamed Web Studio" inert={!open}>
          <header
            className="sc-head"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <span className="sc-grip" aria-hidden="true" />
            <div className="sc-id">
              <span className="sc-title">Ask the studio</span>
              <span className="sc-sub">
                <span className="sc-live sc-live--sm" aria-hidden="true" />
                {demo ? "Demo replies" : "Answers in seconds"}
              </span>
            </div>
            <div className="sc-actions">
              {!empty && (
                <button type="button" className="sc-text-btn" onClick={reset} disabled={busy}>
                  New chat
                </button>
              )}
              <a className="sc-icon-btn sc-icon-btn--wa" href={waHref(questions)} target="_blank" rel="noopener" aria-label="Message Najman on WhatsApp">
                <WaIcon />
              </a>
              <button type="button" className="sc-icon-btn" onClick={closeChat} aria-label="Close chat">
                <Close />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="sc-scroll" aria-live="polite" aria-busy={busy}>
            {empty ? (
              <div className="sc-intro">
                <h2 className="sc-hello">
                  <span className="m-mask"><span className="m-line" style={{ "--d": "0.18s" } as React.CSSProperties}>How can</span></span>
                  <span className="m-mask"><span className="m-line" style={{ "--d": "0.26s" } as React.CSSProperties}>we help?</span></span>
                </h2>
                <p className="sc-lead">Ask about websites, online stores or timelines. Najman is one tap away on WhatsApp.</p>
                <ul className="sc-starters">
                  {STARTERS.map((s, i) => (
                    <li key={s} style={{ "--i": i } as React.CSSProperties}>
                      <button type="button" onClick={() => void send(s)}>
                        <span>{s}</span>
                        <ArrowRight />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ol className="sc-log">
                {messages.map((m, i) => {
                  const live = status === "streaming" && i === messages.length - 1;
                  const text = m.role === "assistant" ? visibleText(m.content) : m.content;
                  if (m.role === "assistant" && !text) return null;
                  return (
                    <li key={i} className={`sc-msg sc-msg--${m.role}${m.note ? " sc-msg--note" : ""}`}>
                      {m.role === "assistant" && !live ? <Linked text={text} /> : live ? <LiveText text={text} /> : text}
                    </li>
                  );
                })}
                {status === "thinking" && (
                  <li className="sc-thinking" aria-label="Thinking">
                    <PenStroke />
                  </li>
                )}
              </ol>
            )}

            {showHandoff && (
              <a className="sc-handoff" href={waHref(questions)} target="_blank" rel="noopener">
                <span className="sc-handoff-tile"><WaIcon size={22} /></span>
                <span className="sc-handoff-text">
                  <strong>Continue with Najman on WhatsApp</strong>
                  <span>Your question goes with you.</span>
                </span>
                <ArrowRight />
              </a>
            )}
          </div>

          <form className="sc-form" onSubmit={onSubmit}>
            {atLimit ? (
              <p className="sc-limit">This chat is full. Let&apos;s keep talking on WhatsApp.</p>
            ) : (
              <div className="sc-field">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
                  onKeyDown={onKeyDown}
                  placeholder="Ask anything about your website"
                  rows={1}
                  maxLength={MAX_CHARS}
                  aria-label="Your message"
                />
                <button type="submit" className="sc-send" disabled={!input.trim() || busy} aria-label="Send">
                  <ArrowUp />
                </button>
              </div>
            )}
            <p className="sc-fine">
              {input.length > MAX_CHARS - 80 ? `${MAX_CHARS - input.length} characters left` : "AI answers. Najman confirms the details on WhatsApp."}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}

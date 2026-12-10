// Demo provider: canned replies streamed word by word, so the whole chat can be
// tried without an API key. Only used in development (see provider.ts).
// Type "demo error" in the chat to test the WhatsApp fallback.

import type { ChatProvider } from "./provider";
import { HANDOFF_MARKER } from "./shared";

type Intent = { match: RegExp; reply: string };

const INTENTS: Intent[] = [
  {
    match: /offer|avurudu|95,?000|discount|deal|year.?end/i,
    reply:
      "Until 31 December, we're building complete online stores for LKR 95,000 instead of 130,000. That includes domain and hosting for a year, KOKO or Mintpay, and 3 months of support. There are only 5 spots for January, and you can see everything at /year-end-offer.",
  },
  {
    match: /price|cost|how much|budget|charge|rate|quote/i,
    reply:
      "It depends on what your business needs, so Najman gives every project a clear quote after a quick chat. If it's an online store, the Year-End Offer at /year-end-offer is the best value right now. " +
      HANDOFF_MARKER,
  },
  {
    match: /how long|time|timeline|fast|quick|deadline|when/i,
    reply:
      "About a week for a business website and about two weeks for an online store. A full store with online payments takes around three weeks. What are you thinking of building?",
  },
  {
    match: /work|portfolio|example|client|built|projects?/i,
    reply:
      "Our flagship is Elvyn Store, which went from WhatsApp orders to a growing online store. We also launched three stores for Ambrins in one month, plus sites for HEDONE Skincare, Ignite The Soul and Noorul Hudha. Want me to point you to one like yours?",
  },
  {
    match: /store|shop|e-?commerce|sell|products?|instagram/i,
    reply:
      "We build three kinds of store: WhatsApp ordering, a cart with order requests, and full e-commerce with online payments. Each one is custom designed and easy to update yourself. How do your customers order from you today?",
  },
  {
    match: /how.*work|process|steps|start|begin/i,
    reply:
      "Four steps: we talk about your business, plan the right solution, design and build it, then launch and help it grow. You work with Najman directly the whole way.",
  },
  {
    match: /who|najman|founder|about|team/i,
    reply:
      "Ahamed Web Studio is run by Ahamed Najman, a Computer Systems Engineer in Colombo. You work with him directly, from the first call to launch.",
  },
  {
    match: /hi\b|hello|hey|salam|assalam/i,
    reply: "Hi! Ask me anything about websites, online stores or how we work.",
  },
];

const FALLBACK =
  "Good question. I'm not sure I can answer that one properly, but Najman can, and he replies on WhatsApp. " + HANDOFF_MARKER;

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(t);
      reject(signal.reason);
    }, { once: true });
  });

export const demoProvider: ChatProvider = {
  name: "demo",
  async *stream({ messages, signal }) {
    const last = messages.at(-1)?.content ?? "";
    if (/demo error/i.test(last)) throw new Error("Demo error requested");

    const reply = INTENTS.find((i) => i.match.test(last))?.reply ?? FALLBACK;

    await sleep(900, signal); // "thinking"
    for (const word of reply.split(/(?<=\s)/)) {
      yield word;
      await sleep(28 + Math.random() * 40, signal);
    }
  },
};

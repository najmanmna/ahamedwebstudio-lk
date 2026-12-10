// Guards that keep the chat cheap and hard to abuse.

import type { ChatMessage } from "./provider";

export const LIMITS = {
  /** Characters per visitor message (the input box enforces this too). */
  messageChars: 500,
  /** Visitor messages per conversation before we hand off to WhatsApp. */
  userTurns: 12,
  /** Only the most recent messages are sent to the AI. */
  historySent: 12,
  /** Requests per visitor (by IP) per window. */
  requestsPerWindow: 20,
  windowMs: 10 * 60 * 1000,
} as const;

/** Checks the request body and returns clean messages, or an error string. */
export function validateMessages(body: unknown): { messages: ChatMessage[] } | { error: string } {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return { error: "No messages" };
  if (raw.length > LIMITS.userTurns * 2 + 1) return { error: "Conversation too long" };

  const messages: ChatMessage[] = [];
  for (const m of raw) {
    const role = (m as ChatMessage)?.role;
    const content = (m as ChatMessage)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return { error: "Bad message" };
    const text = content.trim();
    if (!text) continue;
    if (role === "user" && text.length > LIMITS.messageChars) return { error: "Message too long" };
    messages.push({ role, content: text.slice(0, 2000) });
  }
  if (messages.at(-1)?.role !== "user") return { error: "Last message must be from the visitor" };

  // Most providers want the conversation to start with the visitor.
  const recent = messages.slice(-LIMITS.historySent);
  while (recent[0]?.role === "assistant") recent.shift();
  return { messages: recent };
}

// Best-effort, per-server-instance rate limit. Vercel may run several instances,
// so this stops casual abuse; the provider's own spend cap is the hard limit.
const hits = new Map<string, number[]>();

export function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < LIMITS.windowMs);
  if (recent.length >= LIMITS.requestsPerWindow) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

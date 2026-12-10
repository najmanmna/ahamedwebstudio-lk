// The one place that knows which AI answers the chat. Everything else (the API
// route, the UI, the knowledge file) only sees `ChatProvider`.
//
// To switch providers, add a file next to demo.ts that implements ChatProvider
// with the provider's official SDK, then add it to `getProvider` below and set
// CHAT_PROVIDER in .env.local and in Vercel.

import { demoProvider } from "./demo";
import { geminiProvider } from "./gemini";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export interface ChatProvider {
  readonly name: string;
  /** Streams the reply as text chunks. Throws if the provider is unavailable. */
  stream(input: { system: string; messages: ChatMessage[]; signal: AbortSignal }): AsyncIterable<string>;
}

/**
 * Returns the configured provider, or null when chat is switched off.
 * With no CHAT_PROVIDER set, development uses the demo and production turns chat off,
 * so demo replies can never reach real visitors.
 */
export function getProvider(): ChatProvider | null {
  const choice = process.env.CHAT_PROVIDER ?? (process.env.NODE_ENV === "production" ? "" : "demo");
  switch (choice) {
    case "demo":
      return demoProvider;
    case "gemini":
      return geminiProvider;
    // case "anthropic": return anthropicProvider;
    // case "openai":    return openaiProvider;
    default:
      return null;
  }
}

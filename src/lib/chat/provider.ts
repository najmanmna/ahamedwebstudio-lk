// The one place that knows which AI answers the chat. Everything else (the API
// route, the UI, the knowledge file) only sees `ChatProvider`.
//
// To switch providers, add a file next to gemini.ts that implements ChatProvider
// with the provider's official SDK, and return it from `getProvider` below.

import { demoProvider } from "./demo";
import { geminiProvider } from "./gemini";
import { envValue } from "./env";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export interface ChatProvider {
  readonly name: string;
  /** Streams the reply as text chunks. Throws if the provider is unavailable. */
  stream(input: { system: string; messages: ChatMessage[]; signal: AbortSignal }): AsyncIterable<string>;
}

/**
 * The chat runs on Gemini. With no Gemini key, development falls back to the
 * demo and production turns chat off, so demo replies never reach real visitors.
 * To switch providers later, return a different adapter here.
 */
export function getProvider(): ChatProvider | null {
  if (envValue("GEMINI_API_KEY")) return geminiProvider;
  return process.env.NODE_ENV === "production" ? null : demoProvider;
}

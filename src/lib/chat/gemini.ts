// Gemini provider, using Google's official SDK (@google/genai).
// Needs GEMINI_API_KEY. Optional GEMINI_MODEL overrides the model.

import { ApiError, GoogleGenAI, ThinkingLevel } from "@google/genai";
import type { ChatProvider } from "./provider";
import { envValue } from "./env";

// Fastest, cheapest stable Flash-Lite. Thinking is kept at "minimal" for quick replies.
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

let client: GoogleGenAI | null = null;
function getClient() {
  const apiKey = envValue("GEMINI_API_KEY");
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");
  client ??= new GoogleGenAI({ apiKey });
  return client;
}

export const geminiProvider: ChatProvider = {
  name: "gemini",
  async *stream({ system, messages, signal }) {
    const model = envValue("GEMINI_MODEL") || DEFAULT_MODEL;
    try {
      const response = await getClient().models.generateContentStream({
        model,
        contents: messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        config: {
          systemInstruction: system,
          maxOutputTokens: 600, // replies are ~60 words; this also covers any thinking tokens
          abortSignal: signal,
          // "minimal" is only accepted by Flash-Lite and 3.6 Flash; other models use their default.
          ...(/flash-lite|3\.6-flash/.test(model) ? { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } } : {}),
        },
      });
      for await (const chunk of response) {
        const text = chunk.text;
        if (text) yield text;
      }
    } catch (err) {
      if (err instanceof ApiError) {
        // 429 = free-tier quota used up for today, 400/403 = bad key or model.
        throw new Error(`Gemini ${err.status}: ${err.message}`);
      }
      throw err;
    }
  },
};

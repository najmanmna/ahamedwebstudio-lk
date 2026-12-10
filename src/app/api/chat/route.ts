import { buildSystemPrompt } from "@/lib/chat/knowledge";
import { getProvider } from "@/lib/chat/provider";
import { envValue } from "@/lib/chat/env";
import { rateLimited, validateMessages } from "@/lib/chat/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const json = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Setup check: which provider the server sees and whether a key is present.
 * Add ?ping=1 to make one tiny test call and report only the outcome. Never returns the key.
 */
export async function GET(req: Request) {
  const key = envValue("GEMINI_API_KEY");
  const provider = getProvider();
  const info: Record<string, unknown> = {
    provider: provider?.name ?? null,
    geminiKeySet: key.length > 0,
    geminiKeyLength: key.length,
  };
  if (provider && new URL(req.url).searchParams.has("ping")) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (rateLimited(ip)) return json(429, "Too many messages");
    try {
      let reply = "";
      for await (const chunk of provider.stream({ system: "Reply with one word.", messages: [{ role: "user", content: "Say ok" }], signal: req.signal })) reply += chunk;
      info.ping = reply.trim() ? "ok" : "empty reply";
    } catch (err) {
      // Error text from the provider only, e.g. "Gemini 403: ..."; it never contains the key.
      info.ping = String(err instanceof Error ? err.message : err).slice(0, 300);
    }
  }
  return Response.json(info, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const provider = getProvider();
  if (!provider) return json(503, "Chat is not available");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return json(429, "Too many messages");

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, "Invalid JSON");
  }
  const checked = validateMessages(body);
  if ("error" in checked) return json(400, checked.error);

  const system = buildSystemPrompt();
  const iterator = provider.stream({ system, messages: checked.messages, signal: req.signal })[Symbol.asyncIterator]();

  // Wait for the first chunk before answering, so a provider failure becomes a
  // clean 502 the UI can turn into the WhatsApp fallback.
  let first: IteratorResult<string>;
  try {
    first = await iterator.next();
  } catch (err) {
    console.error(`[chat] ${provider.name} failed`, err);
    return json(502, "The assistant is unavailable");
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        if (!first.done) controller.enqueue(encoder.encode(first.value));
        if (!first.done) {
          for (let r = await iterator.next(); !r.done; r = await iterator.next()) {
            controller.enqueue(encoder.encode(r.value));
          }
        }
        controller.close();
      } catch (err) {
        if (!req.signal.aborted) console.error(`[chat] ${provider.name} stream broke`, err);
        controller.error(err);
      }
    },
    cancel() {
      void iterator.return?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Chat-Provider": provider.name,
    },
  });
}

import { NextResponse } from "next/server";
import type { Locale } from "@/i18n/config";
import { applyPreferredTerms } from "@/lib/translate";

export const runtime = "nodejs";

const TARGETS: Locale[] = ["mr", "hi", "en"];
const GOOGLE_URL = "https://translate.googleapis.com/translate_a/single";
const MAX_CHUNK = 1500;
const cache = new Map<string, string>();

/** Split long text into sentence-sized chunks that fit in one request URL. */
function splitChunks(text: string): string[] {
  const trimmed = text.trim();
  if (trimmed.length <= MAX_CHUNK) return [trimmed];
  const sentences = trimmed.match(/[^.!?।\n]+[.!?।\n]*/g) ?? [trimmed];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (sentence.length > MAX_CHUNK) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      for (let i = 0; i < sentence.length; i += MAX_CHUNK) {
        chunks.push(sentence.slice(i, i + MAX_CHUNK));
      }
      continue;
    }
    if (current.length + sentence.length > MAX_CHUNK) {
      chunks.push(current);
      current = "";
    }
    current += sentence;
  }
  if (current) chunks.push(current);
  return chunks.filter((chunk) => chunk.trim().length > 0);
}

async function translateChunk(text: string, target: Locale): Promise<string> {
  const key = `${target}:${text}`;
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  const url = `${GOOGLE_URL}?client=gtx&sl=auto&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Translate request failed: ${res.status}`);
  const data = (await res.json()) as unknown;
  const segments = Array.isArray(data) && Array.isArray(data[0]) ? data[0] : [];
  const translated = segments
    .map((segment) =>
      Array.isArray(segment) && typeof segment[0] === "string" ? segment[0] : "",
    )
    .join("");
  const result = translated.trim() ? translated : text;
  cache.set(key, result);
  return result;
}

async function translateAll(text: string): Promise<Record<Locale, string>> {
  // Failed languages stay empty so the client retries them later instead of
  // saving the original text as a translation.
  const result: Record<Locale, string> = { mr: "", hi: "", en: "" };
  const trimmed = text.trim();
  if (!trimmed) return result;
  const chunks = splitChunks(trimmed);
  for (const target of TARGETS) {
    try {
      const parts: string[] = [];
      for (const chunk of chunks) {
        parts.push(await translateChunk(chunk, target));
      }
      const joined = parts.join(" ").trim();
      if (joined) result[target] = applyPreferredTerms(joined, target);
    } catch (err) {
      console.error("Translate failed", target, err);
    }
  }
  return result;
}

/** Run tasks with a small concurrency limit to avoid rate limits. */
async function runPool<T>(tasks: Array<() => Promise<T>>, limit = 4): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, async () => {
    while (next < tasks.length) {
      const index = next++;
      results[index] = await tasks[index]();
    }
  });
  await Promise.all(workers);
  return results;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { texts?: unknown };
    if (!Array.isArray(body.texts)) {
      return NextResponse.json({ error: "texts array is required" }, { status: 400 });
    }
    const texts = body.texts.map((text) => (typeof text === "string" ? text : ""));
    const translations = await runPool(
      texts.map((text) => () => translateAll(text)),
    );
    return NextResponse.json({ translations });
  } catch (err) {
    console.error("Translate API error", err);
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}

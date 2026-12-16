import type { Locale } from "@/i18n/config";

export type LocalizedText = Record<Locale, string>;

export function sameText(text: string): LocalizedText {
  return { mr: text, hi: text, en: text };
}

/** Ask the server to translate each text to Marathi, Hindi and English. */
export async function translateTexts(texts: string[]): Promise<LocalizedText[]> {
  if (texts.length === 0) return [];
  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts }),
    });
    if (!res.ok) throw new Error(`Translate request failed: ${res.status}`);
    const data = (await res.json()) as {
      translations?: Array<Partial<LocalizedText> | null>;
    };
    if (!Array.isArray(data.translations)) {
      throw new Error("Invalid translate response");
    }
    return texts.map((text, index) => {
      const tr = data.translations?.[index];
      const fallback = sameText(text);
      return {
        mr: tr?.mr?.trim() ? tr.mr : fallback.mr,
        hi: tr?.hi?.trim() ? tr.hi : fallback.hi,
        en: tr?.en?.trim() ? tr.en : fallback.en,
      };
    });
  } catch (err) {
    console.error("Translation failed", err);
    return texts.map(sameText);
  }
}

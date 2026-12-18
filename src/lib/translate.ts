import type { Locale } from "@/i18n/config";

export type LocalizedText = Record<Locale, string>;
export type I18nMap = Partial<Record<Locale, string>>;

const LOCALES: Locale[] = ["mr", "hi", "en"];
const DEVANAGARI = /[\u0900-\u097F]/;

/** Words that must stay the same in a language instead of the machine translation. */
const PREFERRED_TERMS: Partial<Record<Locale, Array<[RegExp, string]>>> = {
  mr: [[/गुरेढोऱ्या|गुरेढोरे|गुरेढोरा|गुरेढोरी/g, "मवेशी"]],
};

/** Words for cattle that must become "मवेशी" when the source text says मवेशी. */
const CATTLE_WORD = /गुर(?!ु|ू)[\p{L}\p{M}]*|पशुधन|पशु|जनावर[\p{L}\p{M}]*/gu;

/**
 * Keep the word "मवेशी" exactly as typed by the admin. When the source text
 * has मवेशी, Marathi and Hindi output must not replace it with another word.
 */
export function preserveMaveshi(
  source: string,
  value: string,
  locale: Locale,
): string {
  if (locale === "en" || !source.includes("मवेशी")) return value;
  return value.replace(CATTLE_WORD, "मवेशी");
}

/** Replace machine-translated words with the preferred word for a language. */
export function applyPreferredTerms(text: string, locale: Locale): string {
  const rules = PREFERRED_TERMS[locale];
  if (!rules || !text) return text;
  let result = text;
  for (const [pattern, replacement] of rules) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

/**
 * True when a saved translation is empty or still looks like the original
 * text (for example a failed translation saved as the same word).
 */
export function looksUntranslated(
  text: string,
  locale: Locale,
  value?: string,
): boolean {
  const source = text.trim();
  const saved = value?.trim() ?? "";
  if (!saved) return true;
  if (saved === source) {
    if (locale === "en" && DEVANAGARI.test(source)) return true;
    if (
      (locale === "mr" || locale === "hi") &&
      /[A-Za-z]/.test(source) &&
      !DEVANAGARI.test(source)
    ) {
      return true;
    }
  }
  return false;
}

/** True when any language still needs a real translation for this text. */
export function needsTranslation(text: string, i18n?: I18nMap): boolean {
  if (!text.trim()) return false;
  return LOCALES.some((locale) => looksUntranslated(text, locale, i18n?.[locale]));
}

/** Read a stored i18n map from an unknown Firestore value. */
export function readI18nMap(value: unknown): I18nMap | undefined {
  if (!value || typeof value !== "object") return undefined;
  const raw = value as Record<string, unknown>;
  const result: I18nMap = {};
  for (const locale of LOCALES) {
    const text = raw[locale];
    if (typeof text === "string" && text.trim()) result[locale] = text;
  }
  return result;
}

/** Resolve one text for every language, with the original as final fallback. */
export function localizedFromMap(text: string, i18n?: I18nMap): LocalizedText {
  const result: LocalizedText = { mr: text, hi: text, en: text };
  for (const locale of LOCALES) {
    const value = i18n?.[locale]?.trim();
    if (value && !looksUntranslated(text, locale, value)) {
      result[locale] = preserveMaveshi(
        text,
        applyPreferredTerms(value, locale),
        locale,
      );
    }
  }
  return result;
}

/**
 * Merge stored translations with fresh ones. A failed translation never
 * overwrites a language with the original text, so it can be retried later.
 */
export function mergeI18n(
  text: string,
  existing: I18nMap | undefined,
  found: LocalizedText | null,
): I18nMap {
  const result: I18nMap = {};
  for (const locale of LOCALES) {
    const current = existing?.[locale];
    if (current?.trim() && !looksUntranslated(text, locale, current)) {
      result[locale] = current;
    } else if (
      found?.[locale]?.trim() &&
      !looksUntranslated(text, locale, found[locale])
    ) {
      result[locale] = found[locale];
    } else if (current?.trim()) {
      result[locale] = current;
    }
  }
  return result;
}

async function requestTranslations(
  texts: string[],
): Promise<Array<Partial<LocalizedText> | null>> {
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
  return data.translations;
}

/**
 * Ask the server to translate each text to Marathi, Hindi and English.
 * A failed text gives null, so callers never save the original as a translation.
 */
export async function translateTexts(
  texts: string[],
): Promise<Array<LocalizedText | null>> {
  if (texts.length === 0) return [];
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const translations = await requestTranslations(texts);
      return texts.map((_, index) => {
        const tr = translations[index];
        const mr = tr?.mr?.trim();
        const hi = tr?.hi?.trim();
        const en = tr?.en?.trim();
        if (!mr || !hi || !en) return null;
        return { mr, hi, en };
      });
    } catch (err) {
      if (attempt === 1) console.error("Translation failed", err);
    }
  }
  return texts.map(() => null);
}

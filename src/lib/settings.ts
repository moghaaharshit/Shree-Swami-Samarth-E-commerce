import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { SITE } from "@/lib/constants";
import { getDictionary } from "@/i18n/dictionaries";
import {
  mergeI18n,
  needsTranslation,
  readI18nMap,
  translateTexts,
  type I18nMap,
  type LocalizedText,
} from "@/lib/translate";

export type SiteSettings = {
  name: string;
  nameEn: string;
  logoUrl: string;
  tagline: string;
  description: string;
  phones: string[];
  whatsapp: string;
  email: string;
  addressLines: string[];
  mapsUrl: string;
  nameI18n?: I18nMap;
  descriptionI18n?: I18nMap;
};

const DEFAULT_NAME_I18N: I18nMap = {
  mr: SITE.name,
  hi: getDictionary("hi").brand.legal,
  en: SITE.nameEn,
};

const DEFAULT_DESCRIPTION_I18N: I18nMap = {
  mr: SITE.description,
  hi: getDictionary("hi").brand.description,
  en: getDictionary("en").brand.description,
};

export const DEFAULT_SETTINGS: SiteSettings = {
  name: SITE.name,
  nameEn: SITE.nameEn,
  logoUrl: "/images/logo-cow.png",
  tagline: SITE.tagline,
  description: SITE.description,
  phones: [...SITE.phones],
  whatsapp: SITE.whatsapp,
  email: "",
  addressLines: [...SITE.addressLines],
  mapsUrl: SITE.mapsUrl,
  nameI18n: DEFAULT_NAME_I18N,
  descriptionI18n: DEFAULT_DESCRIPTION_I18N,
};

const SETTINGS_COLLECTION = "settings";
const SETTINGS_DOC = "general";

function cleanString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function cleanList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const list = value.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
  return list.length > 0 ? list : fallback;
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const snap = await getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC));
  if (!snap.exists()) return DEFAULT_SETTINGS;
  const data = snap.data() as Partial<SiteSettings>;
  const name = cleanString(data.name, DEFAULT_SETTINGS.name);
  const description = cleanString(data.description, DEFAULT_SETTINGS.description);
  return {
    name,
    nameEn: cleanString(data.nameEn, DEFAULT_SETTINGS.nameEn),
    logoUrl: cleanString(data.logoUrl, DEFAULT_SETTINGS.logoUrl),
    tagline: cleanString(data.tagline, DEFAULT_SETTINGS.tagline),
    description,
    phones: cleanList(data.phones, DEFAULT_SETTINGS.phones),
    whatsapp: cleanString(data.whatsapp, DEFAULT_SETTINGS.whatsapp),
    email:
      typeof data.email === "string" && data.email.trim() ? data.email.trim() : "",
    addressLines: cleanList(data.addressLines, DEFAULT_SETTINGS.addressLines),
    mapsUrl: cleanString(data.mapsUrl, DEFAULT_SETTINGS.mapsUrl),
    nameI18n:
      readI18nMap(data.nameI18n) ??
      (name === DEFAULT_SETTINGS.name ? { ...DEFAULT_NAME_I18N } : undefined),
    descriptionI18n:
      readI18nMap(data.descriptionI18n) ??
      (description === DEFAULT_SETTINGS.description
        ? { ...DEFAULT_DESCRIPTION_I18N }
        : undefined),
  };
}

export async function saveSiteSettings(input: SiteSettings): Promise<void> {
  await setDoc(
    doc(db, SETTINGS_COLLECTION, SETTINGS_DOC),
    {
      ...input,
      nameI18n: input.nameI18n ?? {},
      descriptionI18n: input.descriptionI18n ?? {},
      updatedAtMs: Date.now(),
    },
    { merge: true },
  );
}

/** Fill missing website name/description translations and save them back. */
export async function ensureSettingsTranslations(
  input: SiteSettings,
): Promise<SiteSettings> {
  const uniqueTexts = new Set<string>();
  if (needsTranslation(input.name, input.nameI18n)) uniqueTexts.add(input.name);
  if (needsTranslation(input.description, input.descriptionI18n)) {
    uniqueTexts.add(input.description);
  }
  if (uniqueTexts.size === 0) return input;

  const sourceTexts = [...uniqueTexts];
  const translated = await translateTexts(sourceTexts);
  const byText = new Map<string, LocalizedText | null>();
  sourceTexts.forEach((text, index) => byText.set(text, translated[index]));

  const nextNameI18n = needsTranslation(input.name, input.nameI18n)
    ? mergeI18n(input.name, input.nameI18n, byText.get(input.name) ?? null)
    : input.nameI18n;
  const nextDescriptionI18n = needsTranslation(
    input.description,
    input.descriptionI18n,
  )
    ? mergeI18n(
        input.description,
        input.descriptionI18n,
        byText.get(input.description) ?? null,
      )
    : input.descriptionI18n;

  const changed =
    JSON.stringify(nextNameI18n ?? {}) !== JSON.stringify(input.nameI18n ?? {}) ||
    JSON.stringify(nextDescriptionI18n ?? {}) !==
      JSON.stringify(input.descriptionI18n ?? {});
  if (!changed) return input;

  const next: SiteSettings = {
    ...input,
    nameI18n: nextNameI18n,
    descriptionI18n: nextDescriptionI18n,
  };
  try {
    await setDoc(
      doc(db, SETTINGS_COLLECTION, SETTINGS_DOC),
      {
        nameI18n: nextNameI18n ?? {},
        descriptionI18n: nextDescriptionI18n ?? {},
        updatedAtMs: Date.now(),
      },
      { merge: true },
    );
  } catch (err) {
    console.error("Could not save site translations", err);
  }
  return next;
}

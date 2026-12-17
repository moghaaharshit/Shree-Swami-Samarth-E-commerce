import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  mergeI18n,
  needsTranslation,
  readI18nMap,
  translateTexts,
  type I18nMap,
  type LocalizedText,
} from "@/lib/translate";

const BANNERS_COLLECTION = "banners";

export type StoredBanner = {
  id?: string;
  image: string;
  /** Main heading shown on the banner (required). */
  text: string;
  /** Small line below the heading. */
  subtitle?: string;
  /** Short badge above the heading (optional). */
  badge?: string;
  /** Small line at the bottom. */
  footer?: string;
  textI18n?: I18nMap;
  subtitleI18n?: I18nMap;
  badgeI18n?: I18nMap;
  footerI18n?: I18nMap;
  createdAtMs?: number;
};

export type BannerInput = {
  image: string;
  text: string;
  subtitle?: string;
  badge?: string;
  footer?: string;
  textI18n?: I18nMap;
  subtitleI18n?: I18nMap;
  badgeI18n?: I18nMap;
  footerI18n?: I18nMap;
};

const BANNER_FIELDS = [
  ["text", "textI18n"],
  ["subtitle", "subtitleI18n"],
  ["badge", "badgeI18n"],
  ["footer", "footerI18n"],
] as const;

export async function fetchStoredBanners(): Promise<StoredBanner[]> {
  const snap = await getDocs(query(collection(db, BANNERS_COLLECTION)));
  const list = snap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    return {
      id: d.id,
      image: typeof data.image === "string" ? data.image : "",
      text: typeof data.text === "string" ? data.text : "",
      subtitle: typeof data.subtitle === "string" ? data.subtitle : "",
      badge: typeof data.badge === "string" ? data.badge : "",
      footer: typeof data.footer === "string" ? data.footer : "",
      textI18n: readI18nMap(data.textI18n),
      subtitleI18n: readI18nMap(data.subtitleI18n),
      badgeI18n: readI18nMap(data.badgeI18n),
      footerI18n: readI18nMap(data.footerI18n),
      createdAtMs: typeof data.createdAtMs === "number" ? data.createdAtMs : undefined,
    };
  });
  return list
    .filter((b) => b.image && b.text)
    .sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0));
}

export async function addStoredBanner(input: BannerInput): Promise<string> {
  const docRef = await addDoc(collection(db, BANNERS_COLLECTION), {
    image: input.image,
    text: input.text,
    subtitle: input.subtitle ?? "",
    badge: input.badge ?? "",
    footer: input.footer ?? "",
    textI18n: input.textI18n ?? {},
    subtitleI18n: input.subtitleI18n ?? {},
    badgeI18n: input.badgeI18n ?? {},
    footerI18n: input.footerI18n ?? {},
    createdAtMs: Date.now(),
  });
  return docRef.id;
}

export async function updateStoredBanner(
  id: string,
  input: BannerInput,
): Promise<void> {
  await updateDoc(doc(db, BANNERS_COLLECTION, id), {
    image: input.image,
    text: input.text,
    subtitle: input.subtitle ?? "",
    badge: input.badge ?? "",
    footer: input.footer ?? "",
    textI18n: input.textI18n ?? {},
    subtitleI18n: input.subtitleI18n ?? {},
    badgeI18n: input.badgeI18n ?? {},
    footerI18n: input.footerI18n ?? {},
  });
}

export async function deleteStoredBanner(id: string): Promise<void> {
  await deleteDoc(doc(db, BANNERS_COLLECTION, id));
}

/** Fill missing banner translations and save them back to Firestore. */
export async function ensureBannerTranslations(
  items: StoredBanner[],
): Promise<StoredBanner[]> {
  const uniqueTexts = new Set<string>();
  for (const item of items) {
    for (const [field, i18nField] of BANNER_FIELDS) {
      const text = (item[field] ?? "").trim();
      if (text && needsTranslation(text, item[i18nField])) uniqueTexts.add(text);
    }
  }
  if (uniqueTexts.size === 0) return items;

  const sourceTexts = [...uniqueTexts];
  const translated = await translateTexts(sourceTexts);
  const byText = new Map<string, LocalizedText | null>();
  sourceTexts.forEach((text, index) => byText.set(text, translated[index]));

  const updated: StoredBanner[] = [];
  for (const item of items) {
    const next: StoredBanner = { ...item };
    let changed = false;
    for (const [field, i18nField] of BANNER_FIELDS) {
      const text = (item[field] ?? "").trim();
      if (!text || !needsTranslation(text, item[i18nField])) continue;
      const merged = mergeI18n(text, item[i18nField], byText.get(text) ?? null);
      if (JSON.stringify(merged) !== JSON.stringify(item[i18nField] ?? {})) {
        next[i18nField] = merged;
        changed = true;
      }
    }
    updated.push(changed ? next : item);
    if (changed && item.id) {
      try {
        await updateDoc(doc(db, BANNERS_COLLECTION, item.id), {
          textI18n: next.textI18n ?? {},
          subtitleI18n: next.subtitleI18n ?? {},
          badgeI18n: next.badgeI18n ?? {},
          footerI18n: next.footerI18n ?? {},
        });
      } catch (err) {
        console.error("Could not save banner translations", err);
      }
    }
  }
  return updated;
}

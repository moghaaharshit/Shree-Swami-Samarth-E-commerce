import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { SITE } from "@/lib/constants";

export type SiteSettings = {
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  phones: string[];
  whatsapp: string;
  email: string;
  addressLines: string[];
  mapsUrl: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  name: SITE.name,
  nameEn: SITE.nameEn,
  tagline: SITE.tagline,
  description: SITE.description,
  phones: [...SITE.phones],
  whatsapp: SITE.whatsapp,
  email: "",
  addressLines: [...SITE.addressLines],
  mapsUrl: SITE.mapsUrl,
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
  return {
    name: cleanString(data.name, DEFAULT_SETTINGS.name),
    nameEn: cleanString(data.nameEn, DEFAULT_SETTINGS.nameEn),
    tagline: cleanString(data.tagline, DEFAULT_SETTINGS.tagline),
    description: cleanString(data.description, DEFAULT_SETTINGS.description),
    phones: cleanList(data.phones, DEFAULT_SETTINGS.phones),
    whatsapp: cleanString(data.whatsapp, DEFAULT_SETTINGS.whatsapp),
    email:
      typeof data.email === "string" && data.email.trim() ? data.email.trim() : "",
    addressLines: cleanList(data.addressLines, DEFAULT_SETTINGS.addressLines),
    mapsUrl: cleanString(data.mapsUrl, DEFAULT_SETTINGS.mapsUrl),
  };
}

export async function saveSiteSettings(input: SiteSettings): Promise<void> {
  await setDoc(
    doc(db, SETTINGS_COLLECTION, SETTINGS_DOC),
    { ...input, updatedAtMs: Date.now() },
    { merge: true },
  );
}

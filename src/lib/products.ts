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
import type { Product, Variant } from "@/data/site";
import type { Locale, Localized } from "@/i18n/config";
import { translateTexts, type LocalizedText } from "@/lib/translate";

const LOCALES: Locale[] = ["mr", "hi", "en"];

const PRODUCTS_COLLECTION = "products";

/** Cloudinary unsigned upload settings (public, no secret needed on the client). */
const CLOUDINARY_CLOUD_NAME = "diavzcw31";
const CLOUDINARY_UPLOAD_PRESET = "Shree Swami Smarth E-Commerce";
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export type StoredSize = {
  label: string;
  price: number;
  labelI18n?: Partial<Record<Locale, string>>;
};

export type StoredProduct = {
  id?: string;
  slug: string;
  name: string;
  description: string;
  nameI18n?: Partial<Record<Locale, string>>;
  descriptionI18n?: Partial<Record<Locale, string>>;
  image: string;
  images?: string[];
  sizes: StoredSize[];
  categorySlug?: string;
  categoryName?: string;
  createdAtMs?: number;
};

/** Upload a product image to Cloudinary with an unsigned upload preset. */
export async function uploadProductImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(CLOUDINARY_UPLOAD_URL, {
    method: "POST",
    body: form,
  });
  const data = (await res.json()) as {
    secure_url?: string;
    error?: { message?: string };
  };
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || "इमेज अपलोड झाली नाही");
  }
  return data.secure_url;
}

export async function fetchStoredProducts(): Promise<StoredProduct[]> {
  const snap = await getDocs(query(collection(db, PRODUCTS_COLLECTION)));
  const list = snap.docs.map((d) => {
    const data = d.data() as Omit<StoredProduct, "id">;
    return { id: d.id, ...data };
  });
  return list.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
}

export async function addStoredProduct(
  input: Omit<StoredProduct, "id" | "slug" | "createdAtMs">,
): Promise<{ id: string; slug: string }> {
  const asciiSlug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const slug = `${asciiSlug || "product"}-${Date.now().toString(36)}`;
  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
    ...input,
    slug,
    createdAtMs: Date.now(),
  });
  return { id: docRef.id, slug };
}

export async function updateStoredProduct(
  id: string,
  input: Omit<StoredProduct, "id" | "slug" | "createdAtMs">,
): Promise<void> {
  await updateDoc(doc(db, PRODUCTS_COLLECTION, id), { ...input });
}

export async function deleteStoredProduct(id: string): Promise<void> {
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
}

/** Merge one original text with any stored translations, using the original as fallback. */
function localizedText(
  text: string,
  i18n?: Partial<Record<Locale, string>>,
): Localized {
  return {
    mr: i18n?.mr?.trim() ? i18n.mr : text,
    hi: i18n?.hi?.trim() ? i18n.hi : text,
    en: i18n?.en?.trim() ? i18n.en : text,
  };
}

function hasMissingTranslation(
  text: string,
  i18n?: Partial<Record<Locale, string>>,
): boolean {
  if (!text.trim()) return false;
  return LOCALES.some((locale) => !i18n?.[locale]?.trim());
}

/**
 * Fill missing Marathi/Hindi/English translations for admin-added products.
 * Older products without stored translations are translated once and saved back.
 */
export async function ensureStoredTranslations(
  items: StoredProduct[],
): Promise<StoredProduct[]> {
  const uniqueTexts = new Set<string>();
  for (const item of items) {
    if (hasMissingTranslation(item.name, item.nameI18n)) uniqueTexts.add(item.name);
    if (hasMissingTranslation(item.description, item.descriptionI18n)) {
      uniqueTexts.add(item.description);
    }
    for (const size of item.sizes ?? []) {
      if (hasMissingTranslation(size.label, size.labelI18n)) {
        uniqueTexts.add(size.label);
      }
    }
  }
  if (uniqueTexts.size === 0) return items;

  const sourceTexts = [...uniqueTexts];
  const translated = await translateTexts(sourceTexts);
  const byText = new Map<string, LocalizedText>();
  sourceTexts.forEach((text, index) => byText.set(text, translated[index]));

  const merge = (
    text: string,
    i18n?: Partial<Record<Locale, string>>,
  ): Partial<Record<Locale, string>> => {
    if (!text.trim()) return { mr: "", hi: "", en: "" };
    const found = byText.get(text);
    const result: Partial<Record<Locale, string>> = { ...(i18n ?? {}) };
    for (const locale of LOCALES) {
      if (!result[locale]?.trim()) {
        result[locale] = found?.[locale]?.trim() ? found[locale] : text;
      }
    }
    return result;
  };

  const updated: StoredProduct[] = [];
  for (const item of items) {
    const needsUpdate =
      hasMissingTranslation(item.name, item.nameI18n) ||
      hasMissingTranslation(item.description, item.descriptionI18n) ||
      (item.sizes ?? []).some((size) =>
        hasMissingTranslation(size.label, size.labelI18n),
      );
    if (!needsUpdate) {
      updated.push(item);
      continue;
    }
    const nextNameI18n = merge(item.name, item.nameI18n);
    const nextDescriptionI18n = merge(item.description, item.descriptionI18n);
    const nextSizes: StoredSize[] = (item.sizes ?? []).map((size) => ({
      ...size,
      labelI18n: merge(size.label, size.labelI18n),
    }));
    const nextItem: StoredProduct = {
      ...item,
      nameI18n: nextNameI18n,
      descriptionI18n: nextDescriptionI18n,
      sizes: nextSizes,
    };
    updated.push(nextItem);
    if (item.id) {
      try {
        await updateDoc(doc(db, PRODUCTS_COLLECTION, item.id), {
          nameI18n: nextNameI18n,
          descriptionI18n: nextDescriptionI18n,
          sizes: nextSizes,
        });
      } catch (err) {
        console.error("Could not save product translations", err);
      }
    }
  }
  return updated;
}

/** Convert a stored admin product into the storefront Product shape. */
export function storedToProduct(item: StoredProduct): Product | null {
  const sizes = (item.sizes ?? []).filter(
    (s) => s && typeof s.label === "string" && Number.isFinite(s.price) && s.price >= 0,
  );
  if (!item.slug || !item.name || sizes.length === 0) return null;

  const variants: Variant[] = sizes.map((size, index) => ({
    id: `size-${index + 1}`,
    price: size.price,
    label: size.label,
    labelI18n: size.labelI18n ? localizedText(size.label, size.labelI18n) : undefined,
  }));
  const unitPrice = Math.min(...variants.map((v) => v.price));
  const description = item.description ?? "";

  const extraImages = Array.isArray(item.images)
    ? item.images.filter((img) => typeof img === "string" && img.length > 0)
    : [];
  const images = [
    ...new Set([item.image, ...extraImages].filter(Boolean)),
  ];
  const name = localizedText(item.name, item.nameI18n);
  const desc = localizedText(description, item.descriptionI18n);

  return {
    slug: item.slug,
    name,
    image: item.image,
    images,
    imageAlt: name,
    unitPrice,
    unitKey: "piece",
    groups: [],
    featured: true,
    description: desc,
    longDescription: desc,
    keywords: [name.mr, name.hi, name.en, desc.mr, desc.hi, desc.en].filter(Boolean),
    variants,
  };
}

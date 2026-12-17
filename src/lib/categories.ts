import {
  addDoc,
  arrayUnion,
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

const CATEGORIES_COLLECTION = "categories";

export type StoredCategory = {
  id?: string;
  slug: string;
  name: string;
  nameI18n?: I18nMap;
  image: string;
  productSlugs: string[];
  createdAtMs?: number;
};

export async function fetchStoredCategories(): Promise<StoredCategory[]> {
  const snap = await getDocs(query(collection(db, CATEGORIES_COLLECTION)));
  const list = snap.docs.map((d) => {
    const data = d.data() as Omit<StoredCategory, "id">;
    return {
      id: d.id,
      ...data,
      nameI18n: readI18nMap(data.nameI18n),
      productSlugs: Array.isArray(data.productSlugs)
        ? data.productSlugs.filter((s): s is string => typeof s === "string")
        : [],
    };
  });
  return list.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
}

export async function addStoredCategory(input: {
  name: string;
  nameI18n?: I18nMap;
  image: string;
  productSlugs: string[];
}): Promise<{ id: string; slug: string }> {
  const asciiSlug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const slug = `cat-${asciiSlug || "category"}-${Date.now().toString(36)}`;
  const docRef = await addDoc(collection(db, CATEGORIES_COLLECTION), {
    slug,
    name: input.name,
    nameI18n: input.nameI18n ?? {},
    image: input.image,
    productSlugs: input.productSlugs,
    createdAtMs: Date.now(),
  });
  return { id: docRef.id, slug };
}

export async function updateStoredCategory(
  id: string,
  input: { name: string; nameI18n?: I18nMap; image: string; productSlugs: string[] },
): Promise<void> {
  await updateDoc(doc(db, CATEGORIES_COLLECTION, id), {
    name: input.name,
    nameI18n: input.nameI18n ?? {},
    image: input.image,
    productSlugs: input.productSlugs,
  });
}

export async function deleteStoredCategory(id: string): Promise<void> {
  await deleteDoc(doc(db, CATEGORIES_COLLECTION, id));
}

export async function addProductToCategory(
  categoryId: string,
  productSlug: string,
): Promise<void> {
  await updateDoc(doc(db, CATEGORIES_COLLECTION, categoryId), {
    productSlugs: arrayUnion(productSlug),
  });
}

/** Fill missing category name translations and save them back to Firestore. */
export async function ensureCategoryTranslations(
  items: StoredCategory[],
): Promise<StoredCategory[]> {
  const uniqueTexts = new Set<string>();
  for (const item of items) {
    if (item.name?.trim() && needsTranslation(item.name, item.nameI18n)) {
      uniqueTexts.add(item.name);
    }
  }
  if (uniqueTexts.size === 0) return items;

  const sourceTexts = [...uniqueTexts];
  const translated = await translateTexts(sourceTexts);
  const byText = new Map<string, LocalizedText | null>();
  sourceTexts.forEach((text, index) => byText.set(text, translated[index]));

  const updated: StoredCategory[] = [];
  for (const item of items) {
    if (!item.name?.trim() || !needsTranslation(item.name, item.nameI18n)) {
      updated.push(item);
      continue;
    }
    const merged = mergeI18n(item.name, item.nameI18n, byText.get(item.name) ?? null);
    const changed = JSON.stringify(merged) !== JSON.stringify(item.nameI18n ?? {});
    const next = changed ? { ...item, nameI18n: merged } : item;
    updated.push(next);
    if (changed && item.id) {
      try {
        await updateDoc(doc(db, CATEGORIES_COLLECTION, item.id), {
          nameI18n: merged,
        });
      } catch (err) {
        console.error("Could not save category translations", err);
      }
    }
  }
  return updated;
}

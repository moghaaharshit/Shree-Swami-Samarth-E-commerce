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

const CATEGORIES_COLLECTION = "categories";

export type StoredCategory = {
  id?: string;
  slug: string;
  name: string;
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
      productSlugs: Array.isArray(data.productSlugs)
        ? data.productSlugs.filter((s): s is string => typeof s === "string")
        : [],
    };
  });
  return list.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
}

export async function addStoredCategory(input: {
  name: string;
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
    image: input.image,
    productSlugs: input.productSlugs,
    createdAtMs: Date.now(),
  });
  return { id: docRef.id, slug };
}

export async function updateStoredCategory(
  id: string,
  input: { name: string; image: string; productSlugs: string[] },
): Promise<void> {
  await updateDoc(doc(db, CATEGORIES_COLLECTION, id), {
    name: input.name,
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

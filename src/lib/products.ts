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

const PRODUCTS_COLLECTION = "products";

/** Cloudinary unsigned upload settings (public, no secret needed on the client). */
const CLOUDINARY_CLOUD_NAME = "diavzcw31";
const CLOUDINARY_UPLOAD_PRESET = "Shree Swami Smarth E-Commerce";
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export type StoredSize = {
  label: string;
  price: number;
};

export type StoredProduct = {
  id?: string;
  slug: string;
  name: string;
  description: string;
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
  }));
  const unitPrice = Math.min(...variants.map((v) => v.price));
  const description = item.description ?? "";

  const extraImages = Array.isArray(item.images)
    ? item.images.filter((img) => typeof img === "string" && img.length > 0)
    : [];
  const images = [
    ...new Set([item.image, ...extraImages].filter(Boolean)),
  ];

  return {
    slug: item.slug,
    name: { mr: item.name, hi: item.name, en: item.name },
    image: item.image,
    images,
    imageAlt: {
      mr: item.name,
      hi: item.name,
      en: item.name,
    },
    unitPrice,
    unitKey: "piece",
    groups: [],
    featured: true,
    description: { mr: description, hi: description, en: description },
    longDescription: { mr: description, hi: description, en: description },
    keywords: [item.name, description],
    variants,
  };
}

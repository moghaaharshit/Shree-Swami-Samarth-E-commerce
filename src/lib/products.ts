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

/** Use the exact text entered by the admin for each language; fall back to the base text. */
function manualLocalized(
  text: string,
  i18n?: Partial<Record<Locale, string>>,
): Localized {
  const base = text.trim();
  const pickText = (locale: Locale) => i18n?.[locale]?.trim() || base;
  return { mr: pickText("mr"), hi: pickText("hi"), en: pickText("en") };
}

const PRODUCTS_COLLECTION = "products";

/** Cloudinary unsigned upload settings (public, no secret needed on the client). */
const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";
const CLOUDINARY_UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "";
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
  /** Main price for one piece, entered by the admin. */
  piecePrice?: number;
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
  const slugSource = input.nameI18n?.en?.trim() || input.name;
  const asciiSlug = slugSource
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
    labelI18n: size.labelI18n
      ? manualLocalized(size.label, size.labelI18n)
      : undefined,
  }));
  const piecePrice =
    typeof item.piecePrice === "number" && item.piecePrice > 0
      ? item.piecePrice
      : undefined;
  const unitPrice = piecePrice ?? Math.min(...variants.map((v) => v.price));
  const description = item.description ?? "";

  const extraImages = Array.isArray(item.images)
    ? item.images.filter((img) => typeof img === "string" && img.length > 0)
    : [];
  const images = [
    ...new Set([item.image, ...extraImages].filter(Boolean)),
  ];
  const name = manualLocalized(item.name, item.nameI18n);
  const desc = manualLocalized(description, item.descriptionI18n);

  return {
    slug: item.slug,
    name,
    image: item.image,
    images,
    imageAlt: name,
    unitPrice,
    piecePrice,
    unitKey: "piece",
    groups: [],
    featured: true,
    description: desc,
    longDescription: desc,
    keywords: [name.mr, name.hi, name.en, desc.mr, desc.hi, desc.en].filter(Boolean),
    variants,
  };
}

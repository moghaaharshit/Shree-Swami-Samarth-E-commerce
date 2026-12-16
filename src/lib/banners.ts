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
  createdAtMs?: number;
};

export type BannerInput = {
  image: string;
  text: string;
  subtitle?: string;
  badge?: string;
  footer?: string;
};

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
  });
}

export async function deleteStoredBanner(id: string): Promise<void> {
  await deleteDoc(doc(db, BANNERS_COLLECTION, id));
}

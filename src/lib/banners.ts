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
  text: string;
  createdAtMs?: number;
};

export async function fetchStoredBanners(): Promise<StoredBanner[]> {
  const snap = await getDocs(query(collection(db, BANNERS_COLLECTION)));
  const list = snap.docs.map((d) => {
    const data = d.data() as Omit<StoredBanner, "id">;
    return {
      id: d.id,
      image: typeof data.image === "string" ? data.image : "",
      text: typeof data.text === "string" ? data.text : "",
      createdAtMs: data.createdAtMs,
    };
  });
  return list
    .filter((b) => b.image && b.text)
    .sort((a, b) => (a.createdAtMs ?? 0) - (b.createdAtMs ?? 0));
}

export async function addStoredBanner(input: {
  image: string;
  text: string;
}): Promise<string> {
  const docRef = await addDoc(collection(db, BANNERS_COLLECTION), {
    image: input.image,
    text: input.text,
    createdAtMs: Date.now(),
  });
  return docRef.id;
}

export async function updateStoredBanner(
  id: string,
  input: { image: string; text: string },
): Promise<void> {
  await updateDoc(doc(db, BANNERS_COLLECTION, id), {
    image: input.image,
    text: input.text,
  });
}

export async function deleteStoredBanner(id: string): Promise<void> {
  await deleteDoc(doc(db, BANNERS_COLLECTION, id));
}

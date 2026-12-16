import { collection, doc, getDocs, query, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const HIDDEN_DEMOS_COLLECTION = "hiddenDemos";

/** Ids of demo products/categories that the admin deleted or edited. */
export async function fetchHiddenDemos(): Promise<string[]> {
  const snap = await getDocs(query(collection(db, HIDDEN_DEMOS_COLLECTION)));
  return snap.docs.map((d) => d.id);
}

export async function hideDemo(id: string): Promise<void> {
  await setDoc(doc(db, HIDDEN_DEMOS_COLLECTION, id), {
    hiddenAtMs: Date.now(),
  });
}

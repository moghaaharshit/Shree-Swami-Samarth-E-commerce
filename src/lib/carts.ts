import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type CartDbItem = {
  slug: string;
  name: string;
  variantIndex: number;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
  lineTotal: number;
};

export type CartDbPayload = {
  userId: string;
  userEmail?: string;
  userName?: string;
  items: CartDbItem[];
  itemCount: number;
  total: number;
};

const CARTS_COLLECTION = "carts";

/** Save the signed-in user's cart in the database. One document per user. */
export async function saveCartToDb(cart: CartDbPayload): Promise<void> {
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
    updatedAtMs: Date.now(),
  };
  for (const [key, value] of Object.entries(cart)) {
    if (value !== undefined) payload[key] = value;
  }
  await setDoc(doc(db, CARTS_COLLECTION, cart.userId), payload, {
    merge: true,
  });
}

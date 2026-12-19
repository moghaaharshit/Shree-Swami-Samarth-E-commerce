import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type WishlistDbPayload = {
  userId: string;
  userEmail?: string;
  userName?: string;
  slugs: string[];
};

const WISHLISTS_COLLECTION = "wishlists";

/** Save the signed-in user's favorite products in the database. One document per user. */
export async function saveWishlistToDb(wishlist: WishlistDbPayload): Promise<void> {
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
    updatedAtMs: Date.now(),
  };
  for (const [key, value] of Object.entries(wishlist)) {
    if (value !== undefined) payload[key] = value;
  }
  await setDoc(doc(db, WISHLISTS_COLLECTION, wishlist.userId), payload, {
    merge: true,
  });
}

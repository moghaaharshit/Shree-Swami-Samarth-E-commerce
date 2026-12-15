import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PRODUCTS } from "@/data/site";

export type OrderPaymentMethod = "cod" | "online";

export type OrderItem = {
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
  lineTotal: number;
};

export type OrderCustomer = {
  fullName: string;
  phone: string;
  address: string;
};

export type Order = {
  id?: string;
  customer: OrderCustomer;
  paymentMethod: OrderPaymentMethod;
  items: OrderItem[];
  total: number;
  status: "placed" | "confirmed" | "delivered" | "cancelled";
  createdAt?: Timestamp | null;
  createdAtMs?: number;
  locationLink?: string;
  userId?: string;
  userEmail?: string;
};

const ORDERS_COLLECTION = "orders";

export function variantLabelFor(
  product: (typeof PRODUCTS)[number],
  variant: (typeof product.variants)[number],
): string {
  if (variant.weightGrams) return `${variant.weightGrams} ग्रॅम`;
  return `${variant.pieces ?? 1} पीस`;
}

export async function placeOrder(order: Omit<Order, "id" | "createdAt" | "createdAtMs" | "status">): Promise<string> {
  const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
    ...order,
    status: "placed",
    createdAt: serverTimestamp(),
    createdAtMs: Date.now(),
  });
  return docRef.id;
}

export async function fetchOrders(): Promise<Order[]> {
  const q = query(collection(db, ORDERS_COLLECTION), orderBy("createdAtMs", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Omit<Order, "id">;
    return { id: d.id, ...data };
  });
}

export async function fetchOrdersByUser(userId: string): Promise<Order[]> {
  if (!userId) return [];
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where("userId", "==", userId),
  );
  const snap = await getDocs(q);
  const list = snap.docs.map((d) => {
    const data = d.data() as Omit<Order, "id">;
    return { id: d.id, ...data };
  });
  return list.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
}
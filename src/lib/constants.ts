export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://shreeswamisamarth.in"
).replace(/\/$/, "");

export const SITE = {
  phones: ["9518728249", "7448283095"],
  whatsapp: "919518728249",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Lavangaon%2C%20Satara%2C%20Maharashtra",
  established: "2026",
};

/** localStorage keys used by the store. */
export const STORAGE_KEYS = {
  store: "sss-gaushala-store-v1",
  orders: "sss-gaushala-orders-v1",
  customer: "sss-gaushala-customer-v1",
} as const;

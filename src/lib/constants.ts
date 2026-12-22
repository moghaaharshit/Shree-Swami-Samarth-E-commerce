export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.shreeswamisamarthgaushallawngha.com"
).replace(/\/$/, "");

export const SITE = {
  name: "श्री स्वामी समर्थ गौशाळा",
  legalName: "श्री स्वामी समर्थ गौशाळा",
  nameEn: "Shree Swami Samarth Gaushala",
  description:
    "शुद्ध गोमय व गौउत्पादने – गोवऱ्या, तूप, कपूर, तांदूळ व धार्मिक साहित्य. श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा.",
  tagline: "गोमाता आधारित पारंपरिक व धार्मिक उपयोगी उत्पादने",
  addressLines: [
    "श्री स्वामी समर्थ गौशाळा",
    "लावणगेरे, सातारा",
    "महाराष्ट्र, भारत",
  ],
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

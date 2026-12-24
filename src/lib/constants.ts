const DEFAULT_SITE_URL = "https://www.shreeswamisamarthgaushallawngha.com";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  const value = raw.replace(/\/$/, "");
  // The old shreeswamisamarth.in domain is not connected to this site.
  // Never let a stale env value send canonical, robots or sitemap links there.
  if (/(^|\/\/)(www\.)?shreeswamisamarth\.in$/i.test(value)) {
    return DEFAULT_SITE_URL;
  }
  return value;
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  name: "श्री स्वामी समर्थ गौशाळा",
  legalName: "श्री स्वामी समर्थ गौशाळा",
  nameEn: "Shree Swami Samarth Gaushala",
  alternateNames: [
    "श्री स्वामी समर्थ गौशाळा",
    "श्री स्वामी समर्थ गौशाला",
    "स्वामी समर्थ गौशाळा",
    "स्वामी समर्थ गौशाला",
    "Shree Swami Samarth Gaushala",
    "Shri Swami Samarth Gaushala",
    "Shree Swami Samarth Gaushala Lavangaon",
    "Shree Swami Samarth Gaushala Lavangaon Satara",
    "Swami Samarth Gaushala",
    "Swami Samarth Gaushala Lavangaon Satara",
  ],
  description:
    "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – शुद्ध गोवऱ्या, गावठी शेणी, देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ, हवन समिधा व गोमय चप्पल. ऑनलाइन ऑर्डर, संपूर्ण भारतात डिलिव्हरी.",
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

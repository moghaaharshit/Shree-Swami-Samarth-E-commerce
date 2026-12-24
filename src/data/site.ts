import type { Localized } from "@/i18n/config";
import { SITE, SITE_URL } from "@/lib/constants";

export { SITE, SITE_URL };

export type GroupKey = "gomay" | "ghee" | "puja" | "gowcha" | "sheni" | "chappal";

export type UnitKey = "piece" | "kg" | "packet" | "pair";

export type PackKey = "pack" | "bag" | "pcs" | "packet" | "pair";

export type Variant = {
  id: string;
  price: number;
  /** For piece-based packs: number of pieces in this option. */
  pieces?: number;
  /** For weight-based products: weight in grams. */
  weightGrams?: number;
  /** Label shape for piece-based options. */
  pack?: PackKey;
  /** Custom size text (from admin products, e.g. "५०० ग्रॅम"). */
  label?: string;
  /** Translated custom size text for each language. */
  labelI18n?: Localized;
};

export type Product = {
  slug: string;
  name: Localized;
  line2?: Localized;
  image: string;
  /** All product images; the main image is first. */
  images?: string[];
  imageAlt: Localized;
  /** Price for one unit (one piece, one kg, one packet or one pair). */
  unitPrice: number;
  /** Admin-entered price for one piece, shown on the card by default. */
  piecePrice?: number;
  unitKey: UnitKey;
  groups: GroupKey[];
  featured: boolean;
  /** True when the item is made only after an order (booking required). */
  madeToOrder?: boolean;
  description: Localized;
  longDescription: Localized;
  keywords: string[];
  variants: Variant[];
};

/** Small helper to write localized values in order: Marathi, Hindi, English. */
const L = (mr: string, hi: string, en: string): Localized => ({ mr, hi, en });
const LA = (
  mr: [string, string],
  hi: [string, string],
  en: [string, string],
): Localized<[string, string]> => ({ mr, hi, en });

/* --------------------------------------------------------------------------
   Products – rates taken from the price lists shared by the user:
   - गोवऱ्या, तूप, कपूर, तांदूळ: १ ऑक्टोबर २०२६ पासून लागू (Ved Organic Farm list)
   - ४/३/२.५ इंच गोल, शेणी, चप्पल, समिधा: श्री कृष्ण गौशाळा गोमय उत्पादन दर
   -------------------------------------------------------------------------- */

export const PRODUCTS: Product[] = [
  {
    slug: "gowcha-square",
    name: L("गोवऱ्या – चौकोनी", "गोवरी – चौकोनी", "Square Gowri"),
    line2: L("(बिस्किट)", "(बिस्किट)", "(Cow Dung Biscuit)"),
    image: "/images/gowcha-square.webp",
    imageAlt: L(
      "चौकोनी गोवऱ्या – शुद्ध गोमयाची चौकोनी बिस्किट",
      "चौकोनी गोवरी – शुद्ध गोमय की चौकोनी बिस्किट",
      "Square cow dung cakes – pure gomay biscuits",
    ),
    unitPrice: 1.5,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: true,
    description: L(
      "शुद्ध गोमयापासून तयार चौकोनी गोवऱ्या – हवन, पूजा व गृहोपयोगासाठी उत्तम.",
      "शुद्ध गोमय से बनी चौकोनी गोवरी – हवन, पूजा और घरेलू उपयोग के लिए उत्तम.",
      "Square cow dung cakes made from pure gomay – ideal for havan, puja and daily use.",
    ),
    longDescription: L(
      "शुद्ध गोमयापासून पारंपरिक पद्धतीने तयार केलेल्या चौकोनी गोवऱ्या (बिस्किट). ५० पीसचे पॅक व ४० पॅकेटची गोणी उपलब्ध. हवन, अग्निहोत्र, पूजा व गृहोपयोगासाठी उपयुक्त.",
      "शुद्ध गोमय से पारंपरिक विधि से बनी चौकोनी गोवरी (बिस्किट)। 50 पीस का पैक और 40 पैकेट की बोरी उपलब्ध। हवन, अग्निहोत्र, पूजा और घरेलू उपयोग के लिए उपयुक्त।",
      "Square cow dung biscuits made traditionally from pure gomay. Available in a 50-piece pack and a bag of 40 packs. Ideal for havan, agnihotra, puja and daily use.",
    ),
    keywords: [
      "gowri",
      "gowcha",
      "square cow dung cake",
      "cow dung biscuit",
      "गोवऱ्या",
      "गोवरी",
      "चौकोनी",
      "बिस्किट",
    ],
    variants: [
      { id: "pack50", price: 75, pieces: 50, pack: "pack" },
      { id: "bag", price: 3000, pieces: 2000, pack: "bag" },
    ],
  },
  {
    slug: "gowcha-rect",
    name: L("गोवऱ्या – आयताकृती", "गोवरी – आयताकार", "Rectangular Gowri"),
    line2: L("(बिस्किट)", "(बिस्किट)", "(Cow Dung Biscuit)"),
    image: "/images/gowcha.webp",
    imageAlt: L(
      "आयताकृती गोवऱ्या – शुद्ध गोमयाची आयताकृती बिस्किट",
      "आयताकार गोवरी – शुद्ध गोमय की आयताकार बिस्किट",
      "Rectangular cow dung cakes – pure gomay biscuits",
    ),
    unitPrice: 2.5,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    description: L(
      "शुद्ध गोमयापासून तयार आयताकृती गोवऱ्या – हवन व पूजेसाठी मजबूत आणि टिकाऊ.",
      "शुद्ध गोमय से बनी आयताकार गोवरी – हवन और पूजा के लिए मजबूत और टिकाऊ.",
      "Rectangular cow dung cakes made from pure gomay – strong and long-lasting for havan and puja.",
    ),
    longDescription: L(
      "शुद्ध गोमयापासून पारंपरिक पद्धतीने तयार केलेल्या आयताकृती गोवऱ्या (बिस्किट). ३० पीसचे पॅक व ४५ पॅकेटची गोणी (१३५० पीस) उपलब्ध. हवन, अग्निहोत्र व दैनंदिन पूजेसाठी उपयुक्त.",
      "शुद्ध गोमय से पारंपरिक विधि से बनी आयताकार गोवरी (बिस्किट)। 30 पीस का पैक और 45 पैकेट की बोरी (1350 पीस) उपलब्ध। हवन, अग्निहोत्र और दैनिक पूजा के लिए उपयुक्त।",
      "Rectangular cow dung biscuits made traditionally from pure gomay. Available in a 30-piece pack and a bag of 45 packs (1350 pieces). Ideal for havan, agnihotra and daily puja.",
    ),
    keywords: [
      "rectangular cow dung cake",
      "gowri",
      "gowcha",
      "गोवऱ्या",
      "गोवरी",
      "आयताकृती",
      "बिस्किट",
    ],
    variants: [
      { id: "pack30", price: 75, pieces: 30, pack: "pack" },
      { id: "bag", price: 3375, pieces: 1350, pack: "bag" },
    ],
  },
  {
    slug: "gol-8inch",
    name: L("८ इंच गोल गोवऱ्या", "8 इंच गोल गोवरी", "8 Inch Round Gowri"),
    line2: L("(मोठ्या)", "(बड़ी)", "(Large)"),
    image: "/images/gol-8inch.webp",
    imageAlt: L(
      "८ इंच गोल गोवऱ्या – मोठ्या आकाराच्या शुद्ध गोमयाच्या गोल उपल्या",
      "8 इंच गोल गोवरी – बड़े आकार की शुद्ध गोमय की गोल उपलें",
      "8 inch round cow dung cakes – large pure gomay cakes",
    ),
    unitPrice: 4,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    description: L(
      "आठ इंच व्यासाच्या मोठ्या गोल गोवऱ्या – हवन व धार्मिक विधींसाठी उत्तम.",
      "8 इंच व्यास की बड़ी गोल गोवरी – हवन और धार्मिक विधियों के लिए उत्तम.",
      "Large 8 inch round cow dung cakes – ideal for havan and religious rituals.",
    ),
    longDescription: L(
      "आठ इंच व्यासाच्या गोल गोवऱ्या शुद्ध गोमयापासून तयार केल्या जातात. एका गोणीत ८०/९० पीस असू शकतात. हवन, यज्ञ व धार्मिक विधींसाठी उपयुक्त.",
      "8 इंच व्यास की गोल गोवरी शुद्ध गोमय से बनाई जाती हैं। एक बोरी में 80/90 पीस हो सकते हैं। हवन, यज्ञ और धार्मिक विधियों के लिए उपयुक्त।",
      "Round cow dung cakes of 8 inch diameter made from pure gomay. A bag may hold 80 to 90 pieces. Ideal for havan, yajna and religious rituals.",
    ),
    keywords: [
      "round cow dung cake",
      "8 inch gowri",
      "gol gowri",
      "८ इंच",
      "गोल गोवऱ्या",
      "गोवरी",
    ],
    variants: [
      { id: "pack10", price: 40, pieces: 10, pack: "pack" },
      { id: "pack80", price: 320, pieces: 80, pack: "pack" },
    ],
  },
  {
    slug: "gol-6inch",
    name: L("६ इंच गोल गोवऱ्या", "6 इंच गोल गोवरी", "6 Inch Round Gowri"),
    image: "/images/gol-6inch.webp",
    imageAlt: L(
      "६ इंच गोल गोवऱ्या – शुद्ध गोमयाच्या गोल उपल्या",
      "6 इंच गोल गोवरी – शुद्ध गोमय की गोल उपलें",
      "6 inch round cow dung cakes – pure gomay cakes",
    ),
    unitPrice: 4,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    description: L(
      "६ इंच गोल गोवऱ्या – हवन, अग्निहोत्र व पूजेसाठी योग्य आकार.",
      "6 इंच गोल गोवरी – हवन, अग्निहोत्र और पूजा के लिए उपयुक्त आकार.",
      "6 inch round cow dung cakes – a convenient size for havan, agnihotra and puja.",
    ),
    longDescription: L(
      "शुद्ध गोमयापासून तयार केलेल्या ६ इंच गोल गोवऱ्या. १० पीसचा पॅक आणि २०० पीसची गोणी (₹८००) उपलब्ध. हवन व धार्मिक विधींसाठी उपयुक्त.",
      "शुद्ध गोमय से बनी 6 इंच गोल गोवरी। 10 पीस का पैक और 200 पीस की बोरी (₹800) उपलब्ध। हवन और धार्मिक विधियों के लिए उपयुक्त।",
      "6 inch round cow dung cakes made from pure gomay. Available as a 10-piece pack and a 200-piece bag (₹800). Ideal for havan and religious rituals.",
    ),
    keywords: [
      "round cow dung cake",
      "6 inch gowri",
      "gol gowri",
      "६ इंच",
      "गोल गोवऱ्या",
      "गोवरी",
    ],
    variants: [
      { id: "pack10", price: 40, pieces: 10, pack: "pack" },
      { id: "bag", price: 800, pieces: 200, pack: "bag" },
    ],
  },
  {
    slug: "gol-4inch",
    name: L("४ इंच गोल गोवऱ्या", "4 इंच गोल गोवरी", "4 Inch Round Gowri"),
    image: "/images/gol-4inch.webp",
    imageAlt: L(
      "४ इंच गोल गोवऱ्या – ऑर्डरप्रमाणे तयार होणाऱ्या गोल उपल्या",
      "4 इंच गोल गोवरी – ऑर्डर के अनुसार बनने वाली गोल उपलें",
      "4 inch round cow dung cakes – made-to-order round cakes",
    ),
    unitPrice: 3,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    madeToOrder: true,
    description: L(
      "ऑर्डरप्रमाणे तयार होणाऱ्या ४ इंच गोल गोवऱ्या – १० पीस पॅकमध्ये उपलब्ध. बुकिंग आवश्यक.",
      "ऑर्डर के अनुसार बनने वाली 4 इंच गोल गोवरी – 10 पीस पैक में उपलब्ध। बुकिंग आवश्यक।",
      "4 inch round cow dung cakes made to order – available in a 10-piece pack. Booking required.",
    ),
    longDescription: L(
      "४ इंच गोल गोवऱ्या ऑर्डरप्रमाणे बनवून दिल्या जातात. १० पीस प्लास्टिक पॅकिंगमध्ये मिळतात; एका गोणीत ६० ते ६५ पॅकेट असतात. ऑर्डर करण्यापूर्वी बुकिंग आवश्यक आहे.",
      "4 इंच गोल गोवरी ऑर्डर के अनुसार बनाकर दी जाती हैं। 10 पीस प्लास्टिक पैकिंग में मिलती हैं; एक बोरी में 60 से 65 पैकेट होते हैं। ऑर्डर से पहले बुकिंग आवश्यक है।",
      "4 inch round cow dung cakes are made to order. Supplied in 10-piece plastic packs; one bag holds 60 to 65 packs. Booking is required before dispatch.",
    ),
    keywords: [
      "4 inch gowri",
      "round cow dung cake",
      "made to order",
      "४ इंच",
      "गोल गोवऱ्या",
      "गोवरी",
    ],
    variants: [
      { id: "pack10", price: 30, pieces: 10, pack: "pack" },
      { id: "pack60", price: 180, pieces: 60, pack: "pack" },
    ],
  },
  {
    slug: "gol-3inch",
    name: L("३ इंच गोल गोवऱ्या", "3 इंच गोल गोवरी", "3 Inch Round Gowri"),
    image: "/images/gol-3inch.webp",
    imageAlt: L(
      "३ इंच गोल गोवऱ्या – ऑर्डरप्रमाणे तयार होणाऱ्या लहान गोल उपल्या",
      "3 इंच गोल गोवरी – ऑर्डर के अनुसार बनने वाली छोटी गोल उपलें",
      "3 inch round cow dung cakes – made-to-order small round cakes",
    ),
    unitPrice: 2.4,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    madeToOrder: true,
    description: L(
      "ऑर्डरप्रमाणे तयार होणाऱ्या ३ इंच गोल गोवऱ्या – १० पीस पॅकमध्ये उपलब्ध. बुकिंग आवश्यक.",
      "ऑर्डर के अनुसार बनने वाली 3 इंच गोल गोवरी – 10 पीस पैक में उपलब्ध। बुकिंग आवश्यक।",
      "3 inch round cow dung cakes made to order – available in a 10-piece pack. Booking required.",
    ),
    longDescription: L(
      "३ इंच गोल गोवऱ्या ऑर्डरप्रमाणे बनवून दिल्या जातात. १० पीस प्लास्टिक पॅकिंगमध्ये मिळतात; एका गोणीत ६० ते ६५ पॅकेट असतात. बुकिंग आवश्यक आहे.",
      "3 इंच गोल गोवरी ऑर्डर के अनुसार बनाकर दी जाती हैं। 10 पीस प्लास्टिक पैकिंग में मिलती हैं; एक बोरी में 60 से 65 पैकेट होते हैं। बुकिंग आवश्यक है।",
      "3 inch round cow dung cakes are made to order. Supplied in 10-piece plastic packs; one bag holds 60 to 65 packs. Booking is required.",
    ),
    keywords: [
      "3 inch gowri",
      "round cow dung cake",
      "made to order",
      "३ इंच",
      "गोल गोवऱ्या",
      "गोवरी",
    ],
    variants: [
      { id: "pack10", price: 24, pieces: 10, pack: "pack" },
      { id: "pack60", price: 144, pieces: 60, pack: "pack" },
    ],
  },
  {
    slug: "gol-2-5inch",
    name: L(
      "२.५ इंच गोल गोवऱ्या",
      "2.5 इंच गोल गोवरी",
      "2.5 Inch Round Gowri",
    ),
    line2: L("(१ इंच जाडी)", "(1 इंच मोटाई)", "(1 inch thick)"),
    image: "/images/gol-2-5inch.webp",
    imageAlt: L(
      "२.५ इंच गोल गोवऱ्या – एक इंच जाडीच्या शुद्ध गोमयाच्या गोल उपल्या",
      "2.5 इंच गोल गोवरी – एक इंच मोटाई की शुद्ध गोमय की गोल उपलें",
      "2.5 inch round cow dung cakes – one inch thick pure gomay cakes",
    ),
    unitPrice: 2,
    unitKey: "piece",
    groups: ["gomay", "gowcha"],
    featured: false,
    madeToOrder: true,
    description: L(
      "२.५ इंच गोल गोवऱ्या (१ इंच जाडी) – ऑर्डरप्रमाणे तयार, ६० पीस पॅकमध्ये. बुकिंग आवश्यक.",
      "2.5 इंच गोल गोवरी (1 इंच मोटाई) – ऑर्डर के अनुसार तैयार, 60 पीस पैक में। बुकिंग आवश्यक।",
      "2.5 inch round cow dung cakes (1 inch thick) – made to order in a 60-piece pack. Booking required.",
    ),
    longDescription: L(
      "२.५ इंच व्यासाच्या व १ इंच जाडीच्या गोल गोवऱ्या ऑर्डरप्रमाणे बनवून दिल्या जातात. ६० पीस प्लास्टिक पॅकिंगमध्ये उपलब्ध. बुकिंग आवश्यक आहे.",
      "2.5 इंच व्यास और 1 इंच मोटाई की गोल गोवरी ऑर्डर के अनुसार बनाकर दी जाती हैं। 60 पीस प्लास्टिक पैकिंग में उपलब्ध। बुकिंग आवश्यक है।",
      "2.5 inch diameter, 1 inch thick round cow dung cakes are made to order. Supplied in 60-piece plastic packs. Booking is required.",
    ),
    keywords: [
      "2.5 inch gowri",
      "round cow dung cake",
      "made to order",
      "२.५ इंच",
      "गोल गोवऱ्या",
      "गोवरी",
    ],
    variants: [{ id: "pack60", price: 120, pieces: 60, pack: "pack" }],
  },
  {
    slug: "sheni",
    name: L("गावठी शेणी", "गावठी शेणी", "Gavthi Sheni"),
    line2: L("(भाकरी शेणी)", "(भाकरी शेणी)", "(Bhakri Sheni)"),
    image: "/images/sheni.webp",
    imageAlt: L(
      "गावठी शेणी – भाकरी आकाराच्या शुद्ध गोमय शेणी",
      "गावठी शेणी – भाकरी आकार की शुद्ध गोमय शेणी",
      "Gavthi sheni – round bhakri-shaped pure cow dung patties",
    ),
    unitPrice: 8,
    unitKey: "piece",
    groups: ["gomay", "sheni"],
    featured: true,
    madeToOrder: true,
    description: L(
      "गाईच्या शेणापासून भाकरी आकारात तयार केलेल्या गावठी शेणी – हवन व धार्मिक विधींसाठी शुद्ध पर्याय.",
      "गाय के गोबर से भाकरी आकार में बनी गावठी शेणी – हवन और धार्मिक विधियों के लिए शुद्ध विकल्प.",
      "Gavthi sheni made in bhakri shape from cow dung – a pure choice for havan and religious rituals.",
    ),
    longDescription: L(
      "गावठी शेणी (भाकरी शेणी) १० ते १२ इंच आकाराची व ०.७५ इंच जाडीची असते. शुद्ध गोमयापासून ऑर्डरप्रमाणे बनवून दिली जाते; बुकिंग आवश्यक आहे.",
      "गावठी शेणी (भाकरी शेणी) 10 से 12 इंच आकार की और 0.75 इंच मोटाई की होती है। शुद्ध गोमय से ऑर्डर के अनुसार बनाकर दी जाती है; बुकिंग आवश्यक है।",
      "Gavthi sheni (bhakri sheni) is 10 to 12 inches wide and 0.75 inch thick. It is made to order from pure gomay; booking is required.",
    ),
    keywords: [
      "sheni",
      "gavthi sheni",
      "bhakri sheni",
      "cow dung patties",
      "गावठी शेणी",
      "भाकरी शेणी",
      "गवती शेणी",
    ],
    variants: [
      { id: "pcs12", price: 96, pieces: 12, pack: "pcs" },
      { id: "pcs50", price: 400, pieces: 50, pack: "pcs" },
    ],
  },
  {
    slug: "smashan-sheni",
    name: L("श्मशानभूमी शेणी", "श्मशानभूमि शेणी", "Shmashanbhoomi Sheni"),
    image: "/images/smashan-sheni.webp",
    imageAlt: L(
      "श्मशानभूमी शेणी – जाड शुद्ध गोमय शेणी",
      "श्मशानभूमि शेणी – मोटी शुद्ध गोमय शेणी",
      "Shmashanbhoomi sheni – thick pure cow dung patties",
    ),
    unitPrice: 6,
    unitKey: "piece",
    groups: ["gomay", "sheni"],
    featured: false,
    madeToOrder: true,
    description: L(
      "श्मशानभूमी शेणी – ६ इंच आकाराची, १ इंच जाडीची शुद्ध गोमय शेणी. ऑर्डरप्रमाणे तयार, बुकिंग आवश्यक.",
      "श्मशानभूमि शेणी – 6 इंच आकार की, 1 इंच मोटाई की शुद्ध गोमय शेणी। ऑर्डर के अनुसार तैयार, बुकिंग आवश्यक।",
      "Shmashanbhoomi sheni – 6 inch, 1 inch thick pure cow dung patties. Made to order; booking required.",
    ),
    longDescription: L(
      "श्मशानभूमी शेणी ६ इंच आकाराची व १ इंच जाडीची असते. शुद्ध गोमयापासून ऑर्डरप्रमाणे बनवून दिली जाते; बुकिंग आवश्यक आहे.",
      "श्मशानभूमि शेणी 6 इंच आकार की और 1 इंच मोटाई की होती है। शुद्ध गोमय से ऑर्डर के अनुसार बनाकर दी जाती है; बुकिंग आवश्यक है।",
      "Shmashanbhoomi sheni is 6 inches wide and 1 inch thick. It is made to order from pure gomay; booking is required.",
    ),
    keywords: [
      "shmashanbhoomi sheni",
      "shmashan sheni",
      "cow dung patties",
      "श्मशानभूमी शेणी",
      "शेणी",
    ],
    variants: [
      { id: "pcs12", price: 72, pieces: 12, pack: "pcs" },
      { id: "pcs50", price: 300, pieces: 50, pack: "pcs" },
    ],
  },
  {
    slug: "gomay-chappal",
    name: L(
      "बहुगुणी औषधी गोमय चप्पल",
      "बहुगुणी औषधीय गोमय चप्पल",
      "Herbal Gomay Chappal",
    ),
    image: "/images/gomay-chappal.webp",
    imageAlt: L(
      "बहुगुणी औषधी गोमय चप्पल – शुद्ध गोमयाची हस्तनिर्मित चप्पल",
      "बहुगुणी औषधीय गोमय चप्पल – शुद्ध गोमय की हस्तनिर्मित चप्पल",
      "Herbal gomay chappal – handmade cow dung slippers",
    ),
    unitPrice: 300,
    unitKey: "pair",
    groups: ["gomay", "chappal"],
    featured: false,
    madeToOrder: true,
    description: L(
      "औषधी गुणधर्म असलेल्या वनस्पतींसह शुद्ध गोमयापासून हाताने बनवलेली चप्पल – प्रति जोडी.",
      "औषधीय गुणों वाले पौधों के साथ शुद्ध गोमय से हाथ से बनी चप्पल – प्रति जोड़ी।",
      "Handmade slippers made from pure gomay with herbal ingredients – priced per pair.",
    ),
    longDescription: L(
      "बहुगुणी औषधी गोमय चप्पल शुद्ध गोमय व औषधी वनस्पतींपासून हाताने तयार केली जाते. ऑर्डरप्रमाणे बनवून दिली जाते; बुकिंग आवश्यक आहे.",
      "बहुगुणी औषधीय गोमय चप्पल शुद्ध गोमय और औषधीय पौधों से हाथ से बनाई जाती है। ऑर्डर के अनुसार बनाकर दी जाती है; बुकिंग आवश्यक है।",
      "Herbal gomay chappal is handmade from pure gomay and herbal ingredients. It is made to order; booking is required.",
    ),
    keywords: [
      "gomay chappal",
      "herbal chappal",
      "cow dung slippers",
      "गोमय चप्पल",
      "औषधी चप्पल",
    ],
    variants: [{ id: "pair", price: 300, pieces: 1, pack: "pair" }],
  },
  {
    slug: "ghee",
    name: L(
      "शुद्ध देशी गायीचे तूप",
      "शुद्ध देशी गाय का घी",
      "Pure Desi Cow Ghee",
    ),
    image: "/images/ghee.webp",
    imageAlt: L(
      "शुद्ध देशी गायीचे तूप – सोनेरी रंगाच्या काचेच्या बरणीत तयार तूप",
      "शुद्ध देशी गाय का घी – सुनहरे रंग की कांच की बरणी में तैयार घी",
      "Pure desi cow ghee – golden ghee in a glass jar",
    ),
    unitPrice: 3000,
    unitKey: "kg",
    groups: ["ghee"],
    featured: true,
    description: L(
      "गौशाळेतील देशी गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार केलेले शुद्ध, सुगंधी व सात्विक गायीचे तूप.",
      "गौशाला की देशी गायों के दूध से पारंपरिक विधि से बना शुद्ध, सुगंधित और सात्विक गाय का घी.",
      "Pure, aromatic and satvik ghee made traditionally from the milk of our desi cows.",
    ),
    longDescription: L(
      "शुद्ध देशी गायीचे तूप गौशाळेतील गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार केले जाते. १०० ग्रॅम, २५० ग्रॅम व ५०० ग्रॅममध्ये उपलब्ध; दर ₹३,००० प्रति किलो. पूजा, हवन व आरोग्यदायी आहारासाठी उत्तम.",
      "शुद्ध देशी गाय का घी गौशाला की गायों के दूध से पारंपरिक विधि से बनाया जाता है। 100 ग्राम, 250 ग्राम और 500 ग्राम में उपलब्ध; दर ₹3,000 प्रति किलो। पूजा, हवन और स्वास्थ्यवर्धक आहार के लिए उत्तम।",
      "Pure desi cow ghee is made traditionally from the milk of our gaushala cows. Available in 100 g, 250 g and 500 g packs at ₹3,000 per kg. Ideal for puja, havan and a healthy diet.",
    ),
    keywords: [
      "ghee",
      "desi cow ghee",
      "toop",
      "pure ghee",
      "तूप",
      "गायीचे तूप",
      "घी",
      "शुद्ध देशी तूप",
    ],
    variants: [
      { id: "100g", price: 300, weightGrams: 100 },
      { id: "250g", price: 750, weightGrams: 250 },
      { id: "500g", price: 1500, weightGrams: 500 },
    ],
  },
  {
    slug: "camphor",
    name: L("भीमसेनी कपूर", "भीमसेनी कपूर", "Bhimseni Camphor"),
    image: "/images/camphor.webp",
    imageAlt: L(
      "भीमसेनी कपूर – काचेच्या वाटीत पांढऱ्या गोल कपूर गोळ्या",
      "भीमसेनी कपूर – कांच की कटोरी में सफेद गोल कपूर गोलियाँ",
      "Bhimseni camphor – white camphor tablets in a glass bowl",
    ),
    unitPrice: 2500,
    unitKey: "kg",
    groups: ["puja"],
    featured: true,
    description: L(
      "शुद्ध भीमसेनी कपूर – आरती, पूजा व घरातील वातावरण पवित्र करण्यासाठी उत्तम.",
      "शुद्ध भीमसेनी कपूर – आरती, पूजा और घर के वातावरण को पवित्र करने के लिए उत्तम.",
      "Pure Bhimseni camphor – ideal for aarti, puja and purifying the home.",
    ),
    longDescription: L(
      "भीमसेनी कपूर शुद्ध व उच्च प्रतीचा असून आरती, पूजा व धूपासाठी उपयुक्त आहे. १०० ग्रॅम, २५० ग्रॅम व ५०० ग्रॅममध्ये उपलब्ध; दर ₹२,५०० प्रति किलो.",
      "भीमसेनी कपूर शुद्ध और उच्च गुणवत्ता का है, आरती, पूजा और धूप के लिए उपयुक्त है। 100 ग्राम, 250 ग्राम और 500 ग्राम में उपलब्ध; दर ₹2,500 प्रति किलो।",
      "Bhimseni camphor is pure and high quality, suitable for aarti, puja and dhoop. Available in 100 g, 250 g and 500 g packs at ₹2,500 per kg.",
    ),
    keywords: [
      "camphor",
      "bhimseni kapur",
      "kapoor",
      "कपूर",
      "भीमसेनी कपूर",
    ],
    variants: [
      { id: "100g", price: 250, weightGrams: 100 },
      { id: "250g", price: 625, weightGrams: 250 },
      { id: "500g", price: 1250, weightGrams: 500 },
    ],
  },
  {
    slug: "rice",
    name: L("अखंड तांदूळ", "अखंड चावल", "Akhand Rice"),
    image: "/images/rice.webp",
    imageAlt: L(
      "अखंड तांदूळ – लाकडी वाटीत भरलेले शुद्ध पांढरे अखंड तांदूळ",
      "अखंड चावल – लकड़ी की कटोरी में भरा शुद्ध सफेद अखंड चावल",
      "Akhand rice – pure white unbroken rice in a wooden bowl",
    ),
    unitPrice: 300,
    unitKey: "kg",
    groups: ["puja"],
    featured: false,
    description: L(
      "शुद्ध अखंड तांदूळ – पूजा, धार्मिक विधी, नैवेद्य व दैनंदिन स्वयंपाकासाठी उत्तम.",
      "शुद्ध अखंड चावल – पूजा, धार्मिक विधि, नैवेद्य और रोज़ के भोजन के लिए उत्तम.",
      "Pure unbroken rice – ideal for puja, religious rituals, naivedya and everyday cooking.",
    ),
    longDescription: L(
      "अखंड तांदूळ पूजा, सत्यनारायण पूजा, हवन व धार्मिक विधींसाठी तसेच रोजच्या स्वयंपाकासाठी उपयुक्त आहे. १०० ग्रॅम, २५० ग्रॅम व ५०० ग्रॅममध्ये उपलब्ध; दर ₹३०० प्रति किलो.",
      "अखंड चावल पूजा, सत्यनारायण पूजा, हवन और धार्मिक विधियों के साथ रोज़ के भोजन के लिए उपयुक्त है। 100 ग्राम, 250 ग्राम और 500 ग्राम में उपलब्ध; दर ₹300 प्रति किलो।",
      "Unbroken rice is ideal for puja, Satyanarayan puja, havan, religious rituals and everyday cooking. Available in 100 g, 250 g and 500 g packs at ₹300 per kg.",
    ),
    keywords: [
      "rice",
      "akhand tandul",
      "akhand chawal",
      "tandul",
      "अखंड तांदूळ",
      "तांदूळ",
      "चावल",
    ],
    variants: [
      { id: "100g", price: 30, weightGrams: 100 },
      { id: "250g", price: 75, weightGrams: 250 },
      { id: "500g", price: 150, weightGrams: 500 },
    ],
  },
  {
    slug: "havan-samidhi",
    name: L("हवन कुंड समिधा", "हवन कुंड समिधा", "Havan Kund Samidhi"),
    image: "/images/havan.webp",
    imageAlt: L(
      "हवन कुंड समिधा – लाकडी वाटीत भरलेल्या सुक्या औषधी लाकड्या व पाने",
      "हवन कुंड समिधा – लकड़ी की कटोरी में भरी सूखी औषधीय लकड़ियाँ और पत्ते",
      "Havan kund samidhi – dry herbal sticks and leaves in a wooden bowl",
    ),
    unitPrice: 20,
    unitKey: "packet",
    groups: ["puja"],
    featured: false,
    madeToOrder: true,
    description: L(
      "हवनासाठी सुक्या समिधा, लाकड्या व औषधी पानांचे शुद्ध मिश्रण – यज्ञ व गृहशांतीसाठी. प्रति पॅकेट.",
      "हवन के लिए सूखी समिधा, लकड़ियाँ और औषधीय पत्तों का शुद्ध मिश्रण – यज्ञ और गृहशांति के लिए। प्रति पैकेट।",
      "A pure mix of dry samidhi, sticks and herbal leaves for havan – for yajna and peace at home. Priced per packet.",
    ),
    longDescription: L(
      "हवन कुंड समिधा म्हणजे हवनासाठी तयार सुक्या समिधा, लाकड्या व सुक्या पानांचे मिश्रण. गृहशांती, सत्यनारायण पूजा व इतर धार्मिक हवनांसाठी सोयीचे व शुद्ध मिश्रण. ऑर्डरप्रमाणे तयार; बुकिंग आवश्यक.",
      "हवन कुंड समिधा का अर्थ है हवन के लिए तैयार सूखी समिधा, लकड़ियाँ और सूखे पत्तों का मिश्रण। गृहशांति, सत्यनारायण पूजा और अन्य धार्मिक हवन के लिए सुविधाजनक और शुद्ध मिश्रण। ऑर्डर के अनुसार तैयार; बुकिंग आवश्यक।",
      "Havan kund samidhi is a ready mix of dry samidhi, sticks and dry leaves for havan. A convenient, pure mix for grihashanti, Satyanarayan puja and other religious havans. Made to order; booking required.",
    ),
    keywords: [
      "havan samidhi",
      "havan samagri",
      "samidha",
      "हवन समिधा",
      "हवन कुंड",
      "समिधा",
    ],
    variants: [
      { id: "packet1", price: 20, pieces: 1, pack: "packet" },
      { id: "packet5", price: 100, pieces: 5, pack: "packet" },
      { id: "packet10", price: 200, pieces: 10, pack: "packet" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

/* --------------------------------------------------------------------------
   Category cards (home page)
   -------------------------------------------------------------------------- */

export type CategoryFilter = "gowcha" | `item:${string}`;

export type CategoryCard = {
  slug: string;
  filter: CategoryFilter;
  name: Localized;
  line2?: Localized;
  image: string;
  imageAlt: Localized;
};

export const CATEGORIES: CategoryCard[] = [
  {
    slug: "gowcha",
    filter: "gowcha",
    name: L("गोवऱ्या", "गोवरी", "Gowri"),
    line2: L("(सर्व आकार)", "(सभी आकार)", "(All sizes)"),
    image: "/images/gowcha-square.webp",
    imageAlt: L(
      "गोवऱ्या – शुद्ध गोमयाच्या उपल्या",
      "गोवरी – शुद्ध गोमय की उपलें",
      "Gowri – pure cow dung cakes",
    ),
  },
  {
    slug: "sheni",
    filter: "item:sheni",
    name: L("गावठी शेणी", "गावठी शेणी", "Gavthi Sheni"),
    line2: L("(भाकरी शेणी)", "(भाकरी शेणी)", "(Bhakri Sheni)"),
    image: "/images/sheni.webp",
    imageAlt: L(
      "गावठी शेणी – भाकरी आकाराच्या गोमय शेणी",
      "गावठी शेणी – भाकरी आकार की गोमय शेणी",
      "Gavthi sheni – bhakri-shaped cow dung patties",
    ),
  },
  {
    slug: "smashan-sheni",
    filter: "item:smashan-sheni",
    name: L("श्मशानभूमी शेणी", "श्मशानभूमि शेणी", "Shmashanbhoomi Sheni"),
    image: "/images/smashan-sheni.webp",
    imageAlt: L(
      "श्मशानभूमी शेणी – जाड गोमय शेणी",
      "श्मशानभूमि शेणी – मोटी गोमय शेणी",
      "Shmashanbhoomi sheni – thick cow dung patties",
    ),
  },
  {
    slug: "gomay-chappal",
    filter: "item:gomay-chappal",
    name: L("गोमय चप्पल", "गोमय चप्पल", "Gomay Chappal"),
    line2: L("(औषधी)", "(औषधीय)", "(Herbal)"),
    image: "/images/gomay-chappal.webp",
    imageAlt: L(
      "गोमय चप्पल – शुद्ध गोमयाची हस्तनिर्मित चप्पल",
      "गोमय चप्पल – शुद्ध गोमय की हस्तनिर्मित चप्पल",
      "Gomay chappal – handmade cow dung slippers",
    ),
  },
  {
    slug: "ghee",
    filter: "item:ghee",
    name: L("गायीचे तूप", "गाय का घी", "Cow Ghee"),
    line2: L("(शुद्ध देशी)", "(शुद्ध देशी)", "(Pure Desi)"),
    image: "/images/ghee.webp",
    imageAlt: L(
      "गायीचे तूप – शुद्ध देशी तूप बरणी",
      "गाय का घी – शुद्ध देशी घी की बरणी",
      "Cow ghee – pure desi ghee jar",
    ),
  },
  {
    slug: "camphor",
    filter: "item:camphor",
    name: L("भीमसेनी कपूर", "भीमसेनी कपूर", "Bhimseni Camphor"),
    image: "/images/camphor.webp",
    imageAlt: L(
      "भीमसेनी कपूर – पांढऱ्या कपूर गोळ्या",
      "भीमसेनी कपूर – सफेद कपूर गोलियाँ",
      "Bhimseni camphor – white camphor tablets",
    ),
  },
  {
    slug: "rice",
    filter: "item:rice",
    name: L("अखंड तांदूळ", "अखंड चावल", "Akhand Rice"),
    image: "/images/rice.webp",
    imageAlt: L(
      "अखंड तांदूळ – लाकडी वाटीत तांदूळ",
      "अखंड चावल – लकड़ी की कटोरी में चावल",
      "Akhand rice – rice in a wooden bowl",
    ),
  },
  {
    slug: "havan-samidhi",
    filter: "item:havan-samidhi",
    name: L("हवन कुंड समिधा", "हवन कुंड समिधा", "Havan Samidhi"),
    image: "/images/havan.webp",
    imageAlt: L(
      "हवन कुंड समिधा – हवनासाठी समिधा व औषधी पाने",
      "हवन कुंड समिधा – हवन के लिए समिधा और औषधीय पत्ते",
      "Havan samidhi – sticks and herbal leaves for havan",
    ),
  },
];

/* --------------------------------------------------------------------------
   Hero carousel slides
   -------------------------------------------------------------------------- */

export type HeroSlide = {
  image: string;
  imageAlt: Localized;
  title: Localized;
  subtitle: Localized;
  badge: Localized<[string, string]>;
  footer: Localized;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero-1.webp",
    imageAlt: L(
      "श्री स्वामी समर्थ गौशाळेतील देशी गाय, गोवऱ्या, गायीचे तूप, कपूर व तांदूळ – सूर्योदयाच्या वेळी शेतात",
      "श्री स्वामी समर्थ गौशाला की देशी गाय, गोवरी, गाय का घी, कपूर और चावल – सूर्योदय के समय खेत में",
      "Desi cow, cow dung cakes, cow ghee, camphor and rice at Shree Swami Samarth Gaushala at sunrise",
    ),
    title: L("श्री स्वामी समर्थ", "श्री स्वामी समर्थ", "Shree Swami Samarth"),
    subtitle: L(
      "गौशाळा, लावणगेरे, सातारा",
      "गौशाला, लावणगेरे, सातारा",
      "Gaushala, Lavangaon, Satara",
    ),
    badge: LA(
      ["शुद्ध, नैसर्गिक व सात्विक", "गोमय व गौउत्पादने"],
      ["शुद्ध, प्राकृतिक व सात्विक", "गोमय व गौउत्पाद"],
      ["Pure, natural and satvik", "Cow dung & gau products"],
    ),
    footer: L(
      "गोमाता आधारित पारंपरिक व धार्मिक उपयोगी उत्पादने",
      "गोमाता पर आधारित पारंपरिक व धार्मिक उपयोगी उत्पाद",
      "Traditional and devotional products based on Gomata",
    ),
  },
  {
    image: "/images/hero-2.webp",
    imageAlt: L(
      "देशी गाय, वासरू आणि शुद्ध गायीचे तूप – हिरव्या कुरणात सकाळच्या सोनेरी उन्हात",
      "देशी गाय, बछड़ा और शुद्ध गाय का घी – हरे चरागाह में सुबह की सुनहरी धूप में",
      "Desi cow, calf and pure cow ghee in a green pasture in golden morning light",
    ),
    title: L(
      "शुद्ध देशी गायीचे तूप",
      "शुद्ध देशी गाय का घी",
      "Pure Desi Cow Ghee",
    ),
    subtitle: L(
      "गावठी पद्धतीने तयार, सात्विक चव",
      "गावठी तरीके से तैयार, सात्विक स्वाद",
      "Made the traditional way, satvik taste",
    ),
    badge: LA(
      ["१००% शुद्ध व नैसर्गिक", "गायीचे तूप"],
      ["100% शुद्ध व प्राकृतिक", "गाय का घी"],
      ["100% pure & natural", "Cow ghee"],
    ),
    footer: L(
      "गौशाळेतील देशी गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार तूप",
      "गौशाला की देशी गायों के दूध से पारंपरिक विधि से बना घी",
      "Ghee made traditionally from the milk of our desi cows",
    ),
  },
  {
    image: "/images/hero-3.webp",
    imageAlt: L(
      "हवन कुंड, गोवऱ्या, कपूर, समिधा व तूप – पूजा आणि हवन साहित्याची मांडणी",
      "हवन कुंड, गोवरी, कपूर, समिधा और घी – पूजा और हवन सामग्री की सजावट",
      "Havan kund, cow dung cakes, camphor, samidhi and ghee arranged for puja and havan",
    ),
    title: L("पूजा व हवन साहित्य", "पूजा व हवन सामग्री", "Puja & Havan Essentials"),
    subtitle: L(
      "घरगुती व धार्मिक विधींसाठी उत्तम",
      "घरगुती व धार्मिक विधियों के लिए उत्तम",
      "Ideal for home rituals and poojas",
    ),
    badge: LA(
      ["शुद्ध व सात्विक", "हवन व पूजा साहित्य"],
      ["शुद्ध व सात्विक", "हवन व पूजा सामग्री"],
      ["Pure & satvik", "Havan and puja essentials"],
    ),
    footer: L(
      "गोवऱ्या, शेणी, कपूर व हवन समिधा – एकाच ठिकाणी",
      "गोवरी, शेणी, कपूर और हवन समिधा – एक ही स्थान पर",
      "Gowri, sheni, camphor and havan samidhi – all in one place",
    ),
  },
];

/** Localized address lines used in the footer and structured data. */
export const ADDRESS_LINES: Localized<string[]> = {
  mr: ["श्री स्वामी समर्थ गौशाळा", "लावणगेरे, सातारा", "महाराष्ट्र, भारत"],
  hi: ["श्री स्वामी समर्थ गौशाला", "लावणगेरे, सातारा", "महाराष्ट्र, भारत"],
  en: ["Shree Swami Samarth Gaushala", "Lavangaon, Satara", "Maharashtra, India"],
};


/* --------------------------------------------------------------------------\n   Compatibility exports used by the existing (Marathi) UI components\n   -------------------------------------------------------------------------- */

export const ABOUT_FEATURES: string[] = [
  "१००% शुद्ध व नैसर्गिक गोमय उत्पादने",
  "गोमातेवर आधारित पारंपरिक पद्धती",
  "धार्मिक व गृहस्थी उपयोगासाठी उत्तम",
  "संपूर्ण भारतात डिलिव्हरी",
];

export const TRUST_BADGES: { icon: "leaf" | "cow" | "flask" | "box" | "shield"; top: string; bottom: string }[] = [
  { icon: "leaf", top: "१००% शुद्ध", bottom: "नैसर्गिक गोमय उत्पादने" },
  { icon: "cow", top: "गोमाता आधारित", bottom: "पारंपरिक पद्धती" },
  { icon: "flask", top: "सात्विक", bottom: "धार्मिक उपयोग" },
  { icon: "box", top: "सुरक्षित पॅकिंग", bottom: "प्रत्येक ऑर्डरसाठी" },
  { icon: "shield", top: "विश्वासार्ह", bottom: "ग्राहक सेवा" },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "श्री स्वामी समर्थ गौशाळा कुठे आहे?",
    a: "श्री स्वामी समर्थ गौशाळा लावणगेरे, सातारा (महाराष्ट्र) येथे आहे. अधिक माहितीसाठी 9518728249 किंवा 7448283095 या क्रमांकावर संपर्क करा.",
  },
  {
    q: "येथील उत्पादने कशी तयार होतात?",
    a: "आमची सर्व उत्पादने गोमातेवर आधारित, शुद्ध, नैसर्गिक व सात्विक पद्धतीने तयार केली जातात. गोवऱ्या, शेणी, गोमय चप्पल, तूप, कपूर, तांदूळ व हवन समिधा यांचा त्यात समावेश आहे.",
  },
  {
    q: "ऑर्डर कशी करावी?",
    a: "वेबसाइटवर उत्पादन निवडा आणि 'कार्टमध्ये जोडा' किंवा 'आता खरेदी करा' वर क्लिक करा. चेकआउटमध्ये नाव, फोन नंबर व पत्ता भरा, Cash on Delivery किंवा Online Payment निवडा आणि ऑर्डर प्लेस करा. मदतीसाठी 9518728249 / 7448283095 वर फोन करा.",
  },
  {
    q: "डिलिव्हरी कुठे कुठे मिळते?",
    a: "आम्ही संपूर्ण भारतात डिलिव्हरी करतो. कुरियर व ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातात. ऑर्डरची पुष्टी झाल्यानंतर डिलिव्हरीची अधिक माहिती तुम्हाला फोनवर कळवली जाईल.",
  },
  {
    q: "काही उत्पादने ऑर्डरप्रमाणे का तयार होतात?",
    a: "गोल गोवऱ्या, शेणी, गोमय चप्पल व हवन समिधा यांसारखी काही उत्पादने ऑर्डरप्रमाणे तयार केली जातात; त्यासाठी आगाऊ बुकिंग आवश्यक असते. वेबसाइटवरील दर १ ऑक्टोबर २०२६ पासून लागू आहेत. कुरियर व ट्रान्सपोर्ट चार्जेस वेगळे आकारले जातात.",
  },
  {
    q: "गोवऱ्या ऑनलाइन कुठे मिळतील?",
    a: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा येथून तुम्ही शुद्ध गोमयाच्या गोवऱ्या ऑनलाइन मागवू शकता. चौकोनी, आयताकृती, ८ इंच, ६ इंच, ४ इंच, ३ इंच व २.५ इंच गोल गोवऱ्या पॅक व गोणीत उपलब्ध आहेत. हवन, अग्निहोत्र, यज्ञ व पूजेसाठी या गोवऱ्या उत्तम आहेत.",
  },
  {
    q: "गावठी शेणी व श्मशानभूमी शेणी कशासाठी वापरतात?",
    a: "गावठी शेणी (भाकरी शेणी) पारंपरिक चूल, होळी व धार्मिक विधींसाठी वापरली जाते. श्मशानभूमी शेणी जाड व मोठ्या आकाराची असून शवदाह व श्मशानविधीसाठी वापरली जाते. दोन्ही शेणी ऑनलाइन ऑर्डर करता येतात.",
  },
  {
    q: "गोमय चप्पल कशापासून बनते?",
    a: "बहुगुणी औषधी गोमय चप्पल शुद्ध गोमय व औषधी वनस्पतींपासून हाताने तयार केली जाते. ही चप्पल ऑर्डरप्रमाणे बनते; दर ₹३०० प्रति जोडी आहे.",
  },
  {
    q: "शुद्ध देशी गायीचे तूप किती दराने मिळते?",
    a: "गौशाळेतील देशी गाईंच्या दुधापासून पारंपरिक पद्धतीने तयार शुद्ध देशी गायीचे तूप ₹३,००० प्रति किलो दराने मिळते. १०० ग्रॅम (₹३००), २५० ग्रॅम (₹७५०) व ५०० ग्रॅम (₹१,५००) पॅक उपलब्ध आहेत.",
  },
  {
    q: "भीमसेनी कपूर व अखंड तांदूळ ऑनलाइन मिळतात का?",
    a: "होय. शुद्ध भीमसेनी कपूर ₹२,५०० प्रति किलो आणि अखंड तांदूळ ₹३०० प्रति किलो दराने ऑनलाइन उपलब्ध आहेत. १००, २५० व ५०० ग्रॅम पॅकमध्ये ऑर्डर करता येते.",
  },
  {
    q: "हवन कुंड समिधा व हवन सामग्री ऑनलाइन कुठे मिळेल?",
    a: "हवन कुंड समिधा (सुक्या समिधा, लाकड्या व औषधी पानांचे मिश्रण) श्री स्वामी समर्थ गौशाळेतून ऑनलाइन मिळते. १ पॅकेट ₹२०, ५ पॅकेट ₹१०० व १० पॅकेट ₹२०० दराने उपलब्ध आहे. गृहशांती, सत्यनारायण पूजा व यज्ञासाठी उपयुक्त.",
  },
  {
    q: "श्री स्वामी समर्थ गौशाळा सातारा येथून कोणकोणती उत्पादने मिळतात?",
    a: "गोवऱ्या (सर्व आकार), गावठी शेणी, श्मशानभूमी शेणी, औषधी गोमय चप्पल, शुद्ध देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ व हवन कुंड समिधा – ही सर्व उत्पादने एकाच ठिकाणी ऑनलाइन ऑर्डर करता येतात.",
  },
  {
    q: "पेमेंटचे पर्याय कोणते आहेत?",
    a: "Cash on Delivery (COD) व Online Payment (UPI) हे दोन्ही पर्याय उपलब्ध आहेत. ऑर्डरची पुष्टी फोन किंवा WhatsApp वर केली जाते.",
  },
];

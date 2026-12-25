import type { Metadata } from "next";
import Link from "next/link";
import CartDrawer from "@/components/CartDrawer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FlyToCart from "@/components/FlyToCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { StoreProvider } from "@/components/StoreProvider";
import Toast from "@/components/Toast";
import { PRODUCTS, SITE, SITE_URL } from "@/data/site";
import { SEO_KEYWORDS } from "@/lib/constants";

const PAGE_URL = `${SITE_URL}/gaushala-lavangaon-satara`;

const title =
  "Shree Swami Samarth Gaushala, Lavangaon Satara – गौशाळा सातारा | श्री स्वामी समर्थ गौशाळा";
const description =
  "Shree Swami Samarth Gaushala, Lavangaon, Satara (Maharashtra) – श्री स्वामी समर्थ गौशाळा येथील गोवऱ्या, गावठी शेणी, गोमय चप्पल, शुद्ध देशी तूप, भीमसेनी कपूर, अखंड तांदूळ व हवन समिधा ऑनलाइन. संपूर्ण भारतात डिलिव्हरी.";

export const metadata: Metadata = {
  title,
  description,
  keywords: SEO_KEYWORDS,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "mr_IN",
    url: PAGE_URL,
    siteName: SITE.nameEn,
    title,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/twitter-image.jpg", alt: "श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा" }],
  },
};

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.nameEn,
        alternateName: SITE.alternateNames,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo-cow.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description: SITE.description,
        telephone: `+91${SITE.phones[0]}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "लावणगेरे",
          addressLocality: "सातारा",
          addressRegion: "महाराष्ट्र",
          addressCountry: "IN",
        },
        areaServed: { "@type": "Country", name: "India" },
        priceRange: "₹",
        currenciesAccepted: "INR",
        sameAs: [SITE.mapsUrl],
      },
      {
        "@type": "ItemList",
        "@id": `${PAGE_URL}/#products`,
        name: "Shree Swami Samarth Gaushala – श्री स्वामी समर्थ गौशाळेतील उत्पादने",
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/products/${product.slug}`,
          name: `${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "मुख्यपृष्ठ", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "गौशाळा सातारा", item: PAGE_URL },
        ],
      },
    ],
  };
}

export default function GaushalaPage() {
  const jsonLd = buildJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <StoreProvider>
        <Header />
        <main id="main">
          <section className="seo-section">
            <div className="container seo-container">
              <nav aria-label="Breadcrumb" className="seo-breadcrumb">
                <Link href="/">मुख्यपृष्ठ</Link> / <span>गौशाळा सातारा</span>
              </nav>
              <h1 className="seo-title">
                गौशाळा सातारा – श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा
              </h1>
              <p className="seo-lead">
                श्री स्वामी समर्थ गौशाळा ही महाराष्ट्रातील सातारा जिल्ह्यातील लावणगेरे येथे
                असलेली गोमाता सेवेतील गौशाळा आहे. गोवऱ्या, गावठी शेणी, श्मशानभूमी शेणी,
                औषधी गोमय चप्पल, शुद्ध देशी गायीचे तूप, भीमसेनी कपूर, अखंड तांदूळ व हवन
                कुंड समिधा येथे तयार होतात आणि ऑनलाइन ऑर्डरने संपूर्ण भारतात पाठवली जातात.
              </p>

              <div className="seo-grid">
                <article className="seo-card">
                  <h2>गौशाळा कुठे आहे व कशी पोहोचावे?</h2>
                  <p>
                    श्री स्वामी समर्थ गौशाळा, लावणगेरे, तालुका सातारा, जिल्हा सातारा,
                    महाराष्ट्र – ४१५००१. सातारा शहराजवळ असलेल्या लावणगेरे येथे गौशाळा
                    आहे. Google Maps वर &ldquo;Lavangaon, Satara&rdquo; शोधून स्थान पाहता येते.
                    भेट व गौसेवेसाठी आगाऊ फोन करा: 9518728249 किंवा 7448283095.
                  </p>
                  <p className="seo-links">
                    <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                      Google Maps वर लावणगेरे, सातारा पहा
                    </a>
                  </p>
                </article>

                <article className="seo-card">
                  <h2>सातारा गौशाळेतून मिळणारी उत्पादने</h2>
                  <ul className="seo-product-list">
                    {PRODUCTS.map((product) => (
                      <li key={product.slug}>
                        <Link href={`/products/${product.slug}`}>
                          {product.name.mr}
                          {product.line2 ? ` ${product.line2.mr}` : ""}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="seo-card">
                  <h2>गोवऱ्या व शेणी – सातारा व संपूर्ण भारतात डिलिव्हरी</h2>
                  <p>
                    हवन, अग्निहोत्र, यज्ञ, पूजा व दैनंदिन वापरासाठी शुद्ध गोमयाच्या गोवऱ्या
                    (चौकोनी, आयताकृती व २.५ ते ८ इंच गोल) आणि गावठी शेणी ऑनलाइन मिळतात.
                    पॅक व गोणीत ऑर्डर करता येते. सातारा, पुणे, सांगली, कोल्हापूर, मुंबई व
                    संपूर्ण महाराष्ट्रासह भारतातील कोणत्याही राज्यात डिलिव्हरी उपलब्ध आहे.
                  </p>
                </article>

                <article className="seo-card">
                  <h2>ऑनलाइन ऑर्डर व संपर्क</h2>
                  <p>
                    वेबसाइटवर उत्पादन निवडा, पॅक निवडा आणि कार्टमध्ये जोडा. चेकआउटमध्ये नाव,
                    फोन व पत्ता भरून Cash on Delivery किंवा Online Payment (UPI) निवडा.
                    ऑर्डरची पुष्टी फोन किंवा WhatsApp वर केली जाईल.
                  </p>
                  <p className="seo-links">
                    <Link href="/">उत्पादने पहा</Link>
                    <a href={`tel:+91${SITE.phones[0]}`}>फोन: {SITE.phones[0]}</a>
                    <a href={`tel:+91${SITE.phones[1]}`}>फोन: {SITE.phones[1]}</a>
                  </p>
                </article>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <CartDrawer />
        <FlyToCart />
        <FloatingWhatsApp />
        <Toast />
      </StoreProvider>
    </>
  );
}

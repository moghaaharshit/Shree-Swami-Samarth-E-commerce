import About from "@/components/About";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import Categories from "@/components/Categories";
import Faq from "@/components/Faq";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import SeoContent from "@/components/SeoContent";
import SkipLink from "@/components/SkipLink";
import { StoreProvider } from "@/components/StoreProvider";
import Toast from "@/components/Toast";
import TrustStrip from "@/components/TrustStrip";
import { FAQS, PRODUCTS, SITE, SITE_URL } from "@/data/site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function buildJsonLd() {
  const productItems = PRODUCTS.map((product, index) => {
    const lowPrice = Math.min(...product.variants.map((v) => v.price));
    const highPrice = Math.max(...product.variants.map((v) => v.price));
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        "@id": `${SITE_URL}/products/${product.slug}#product`,
        name: `${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""}`,
        description: product.description.mr,
        image: `${SITE_URL}${product.image}`,
        sku: product.slug,
        category: product.groups.join(", "),
        brand: { "@type": "Brand", name: SITE.legalName },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice,
          highPrice,
          offerCount: product.variants.length,
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/products/${product.slug}`,
        },
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": ORG_ID,
        name: SITE.legalName,
        alternateName: SITE.alternateNames,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo-cow.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description: SITE.description,
        slogan: SITE.tagline,
        telephone: `+91${SITE.phones[0]}`,
        contactPoint: SITE.phones.map((phone, index) => ({
          "@type": "ContactPoint",
          telephone: `+91${phone}`,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["mr", "hi", "en"],
          ...(index === 0 ? { primary: true } : {}),
        })),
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "श्री स्वामी समर्थ गौशाळेतील उत्पादने",
          itemListElement: PRODUCTS.map((product) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: product.name.mr,
              url: `${SITE_URL}/products/${product.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE.legalName,
        alternateName: SITE.alternateNames,
        description: SITE.description,
        inLanguage: "mr-IN",
        publisher: { "@id": ORG_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#products`,
        name: "श्री स्वामी समर्थ गौशाळेतील उत्पादने",
        numberOfItems: PRODUCTS.length,
        itemListElement: productItems,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}

export default function HomePage() {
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
        <SkipLink />
        <Header />
        <main id="main">
          <Hero />
          <TrustStrip />
          <Categories />
          <Products />
          <About />
          <SeoContent />
          <Faq />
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

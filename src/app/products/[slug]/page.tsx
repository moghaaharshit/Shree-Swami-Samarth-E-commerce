import type { Metadata } from "next";
import { getProduct, PRODUCTS, SITE, SITE_URL } from "@/data/site";
import ProductDetail from "@/components/ProductDetail";
import ProductSeoContent from "@/components/ProductSeoContent";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlyToCart from "@/components/FlyToCart";
import CartDrawer from "@/components/CartDrawer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Toast from "@/components/Toast";
import { StoreProvider } from "@/components/StoreProvider";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

function fullName(product: (typeof PRODUCTS)[number]): string {
  return `${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "उत्पादन सापडले नाही" };
  const title = fullName(product);
  const image = product.images?.[0] ?? product.image;
  const url = `${SITE_URL}/products/${slug}`;
  const keywords = Array.from(
    new Set(
      [
        ...product.keywords,
        product.name.mr,
        product.name.hi,
        product.name.en,
        ...(product.line2
          ? [product.line2.mr, product.line2.hi, product.line2.en]
          : []),
        ...SITE.alternateNames,
        "Shree Swami Samarth Gaushala",
        "Shree Swami Smarth Gaushala",
        "श्री स्वामी समर्थ गौशाळा",
        "गौशाळा लावणगेरे सातारा",
        "Lavangaon Satara",
        "ऑनलाइन ऑर्डर",
        "संपूर्ण भारतात डिलिव्हरी",
      ].filter(Boolean) as string[],
    ),
  );
  return {
    title,
    description: product.description.mr,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "mr_IN",
      url,
      siteName: SITE.nameEn,
      title: `${title} | ${SITE.nameEn}`,
      description: product.description.mr,
      images: [
        {
          url: image,
          alt: product.imageAlt.mr,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.nameEn}`,
      description: product.description.mr,
      images: [{ url: image, alt: product.imageAlt.mr }],
    },
  };
}

function buildProductJsonLd(slug: string) {
  const product = getProduct(slug);
  if (!product) return null;
  const url = `${SITE_URL}/products/${slug}`;
  const images = (product.images?.length ? product.images : [product.image]).map(
    (img) => (img.startsWith("http") ? img : `${SITE_URL}${img}`),
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}/#product`,
        name: fullName(product),
        description: product.description.mr,
        image: images,
        sku: product.slug,
        mpn: product.slug,
        category: product.groups.join(", "),
        keywords: Array.from(new Set([...product.keywords, product.name.mr, product.name.hi, product.name.en].filter(Boolean))).join(", "),
        brand: {
          "@type": "Brand",
          name: SITE.nameEn,
          alternateName: SITE.alternateNames,
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: Math.min(...product.variants.map((v) => v.price)),
          highPrice: Math.max(...product.variants.map((v) => v.price)),
          offerCount: product.variants.length,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          priceValidUntil: "2027-12-31",
          url,
          seller: { "@type": "Organization", name: SITE.nameEn },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "मुख्यपृष्ठ",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: fullName(product),
            item: url,
          },
        ],
      },
    ],
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jsonLd = buildProductJsonLd(slug);
  // Static products and admin-added products (loaded on the client) both use this page.
  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <StoreProvider initialView="all">
        <Header />
        <ProductDetail />
        <ProductSeoContent slug={slug} />
        <Footer />
        <CartDrawer />
        <FlyToCart />
        <FloatingWhatsApp />
        <Toast />
      </StoreProvider>
    </>
  );
}

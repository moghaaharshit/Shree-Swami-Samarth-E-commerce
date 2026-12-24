import Link from "next/link";
import { getProduct, PRODUCTS } from "@/data/site";

/**
 * Server-rendered product information block below the product detail UI.
 * Adds keyword-rich text and internal links for search engines.
 */
export default function ProductSeoContent({ slug }: { slug: string }) {
  const product = getProduct(slug);
  if (!product) return null;

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.groups.some((g) => product.groups.includes(g)),
  ).slice(0, 6);

  return (
    <section className="seo-section" aria-labelledby="product-seo-title">
      <div className="container seo-container">
        <h2 id="product-seo-title" className="seo-title">
          {product.name.mr}
          {product.line2 ? ` ${product.line2.mr}` : ""} – ऑनलाइन ऑर्डर करा
        </h2>
        <div className="seo-grid">
          <article className="seo-card">
            <p>{product.longDescription.mr}</p>
            <p>
              श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा येथून हे उत्पादन संपूर्ण भारतात
              ऑनलाइन ऑर्डर करता येते. Cash on Delivery (COD) व Online Payment (UPI) पर्याय
              उपलब्ध आहेत. ऑर्डर व चौकशीसाठी 9518728249 किंवा 7448283095 वर संपर्क करा.
            </p>
            <p className="seo-keywords">
              {Array.from(
                new Set([
                  product.name.mr,
                  product.name.hi,
                  product.name.en,
                  ...product.keywords,
                ]),
              ).join(" • ")}
            </p>
          </article>
          <article className="seo-card">
            <h3>इतर उत्पादने</h3>
            <ul className="seo-product-list">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/products/${item.slug}`}>
                    {item.name.mr}
                    {item.line2 ? ` ${item.line2.mr}` : ""}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="seo-links" style={{ marginTop: "0.8rem" }}>
              <Link href="/">सर्व उत्पादने पहा</Link>
              <Link href="/gaushala-lavangaon-satara">गौशाळेबद्दल माहिती</Link>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

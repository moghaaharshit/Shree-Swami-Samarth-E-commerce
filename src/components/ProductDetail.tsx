"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { getProduct } from "@/data/site";
import { useStore } from "@/components/StoreProvider";
import { formatINR, variantText } from "@/lib/utils";
import {
  CartIcon,
  HeartIcon,
  TruckIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const router = useRouter();
  const { products, catalogReady, addToCart, toggleWishlist, wishlist } = useStore();
  const product = slug
    ? products.find((p) => p.slug === slug) ?? getProduct(slug)
    : undefined;
  const [variantIndex, setVariantIndex] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product && !catalogReady) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <p>लोड होत आहे...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <h1>उत्पादन सापडले नाही</h1>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          मुख्यपृष्ठावर जा
        </button>
      </div>
    );
  }

  const safeIndex =
    variantIndex >= 0 && variantIndex < product.variants.length
      ? variantIndex
      : 0;
  const variant = product.variants[safeIndex];
  const liked = wishlist.includes(product.slug);

  const handleAdd = async () => {
    await addToCart(product, safeIndex, qty);
  };

  const handleBuyNow = () => {
    // Checkout only this product. Keep the cart unchanged.
    try {
      sessionStorage.setItem(
        "sss-buy-now",
        JSON.stringify({ slug: product.slug, variantIndex: safeIndex, qty }),
      );
    } catch {}
    router.push("/checkout");
  };

  const related = products.filter(
    (p) => p.slug !== product.slug && p.groups.some((g) => product.groups.includes(g)),
  ).slice(0, 4);

  return (
    <>
      <section className="product-detail-section">
        <div className="container product-detail-grid">
        <div className="product-detail-image-wrap">
          <Image
            src={product.image}
            alt={product.imageAlt.mr}
            fill
            sizes="(max-width: 768px) 90vw, 480px"
            className="product-detail-img"
            priority
          />
        </div>
        <div className="product-detail-info">
          <h1 className="product-detail-name">
            {product.name.mr}
            {product.line2 && (
              <span className="product-detail-line2"> {product.line2.mr}</span>
            )}
          </h1>
          {product.madeToOrder && (
            <p className="made-to-order-badge">ऑर्डरप्रमाणे तयार • बुकिंग आवश्यक</p>
          )}
          <p className="product-detail-desc">{product.description.mr}</p>
          <p className="product-detail-long">{product.longDescription.mr}</p>

          <p className="product-detail-price">
            <span className="price-value">₹{formatINR(variant.price)}</span>
            <span className="price-unit"> ({variantText(variant)})</span>
          </p>

          <div className="product-detail-controls">
            <label htmlFor="pd-variant">पॅक निवडा</label>
            <div className="select-wrap">
              <select
                id="pd-variant"
                value={safeIndex}
                onChange={(e) => setVariantIndex(Number(e.target.value))}
              >
                {product.variants.map((v, i) => (
                  <option key={v.id} value={i}>
                    {variantText(v)} (₹{formatINR(v.price)})
                  </option>
                ))}
              </select>
            </div>

            <div className="qty-row">
              <label htmlFor="pd-qty">संख्या</label>
              <div className="qty-control">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  -
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-detail-buttons">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAdd}
              >
                <CartIcon />
                <span>कार्टमध्ये जोडा</span>
              </button>
              <button
                type="button"
                className="btn btn-gold"
                onClick={handleBuyNow}
              >
                <span>आता खरेदी करा</span>
              </button>
              <button
                type="button"
                className={`wish-btn${liked ? " is-active" : ""}`}
                onClick={() => toggleWishlist(product.slug)}
                aria-pressed={liked}
              >
                <HeartIcon filled={liked} />
              </button>
            </div>
          </div>

          <div className="product-detail-perks">
            <p>
              <TruckIcon /> संपूर्ण भारतात डिलिव्हरी
            </p>
            <p>
              <ShieldCheckIcon /> 100% शुद्ध व नैसर्गिक उत्पादने
            </p>
          </div>
        </div>
      </div>
    </section>

      {related.length > 0 && (
        <section className="related-products-section">
          <div className="container">
            <h2 className="related-title">संबंधित उत्पादने</h2>
            <div className="products-grid" data-count={related.length}>
              {related.map((p) => (
                <article key={p.slug} className="product-card" data-reveal>
                  <Link href={`/products/${p.slug}`} className="product-image-link">
                    <div className="product-image-wrap">
                      <Image
                        src={p.image}
                        alt={p.imageAlt.mr}
                        fill
                        sizes="(max-width: 600px) 86vw, (max-width: 1000px) 42vw, 280px"
                        className="product-img"
                      />
                    </div>
                  </Link>
                  <div className="product-body">
                    <h3 className="product-name">
                      <Link href={`/products/${p.slug}`}>
                        <span>{p.name.mr}</span>
                        {p.line2 && <span className="product-line2"> {p.line2.mr}</span>}
                      </Link>
                    </h3>
                    <p className="product-price">
                      <span className="price-value">₹{formatINR(p.unitPrice)}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProduct } from "@/data/site";
import { useStore } from "@/components/StoreProvider";
import { formatINR } from "@/lib/utils";
import {
  CartIcon,
  HeartIcon,
  TruckIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { customVariantLabel, fill, productName, variantLabel } from "@/i18n/format";

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const router = useRouter();
  const {
    products,
    hiddenDemoIds,
    catalogReady,
    addToCart,
    toggleWishlist,
    wishlist,
    showToast,
    lang,
    t,
  } = useStore();
  const staticProduct = slug ? getProduct(slug) : undefined;
  const staticHidden = slug ? hiddenDemoIds.includes(`demo-${slug}`) : false;
  const product = slug
    ? products.find((p) => p.slug === slug) ??
      (staticHidden ? undefined : staticProduct)
    : undefined;
  const [variantIndex, setVariantIndex] = useState(-1);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
    setVariantIndex(-1);
    setQty(1);
  }, [slug]);

  if (!product && !catalogReady) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <p>{t.common.loading}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <h1>{t.product.notFoundTitle}</h1>
        <p>{t.product.notFoundText}</p>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          {t.product.backToProducts}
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
  const pName = productName(product, lang);
  const gallery = [
    ...new Set(
      [product.image, ...(product.images ?? [])].filter(
        (img): img is string => typeof img === "string" && img.length > 0,
      ),
    ),
  ];
  const safeImage = Math.min(activeImage, Math.max(0, gallery.length - 1));
  const currentImage = gallery[safeImage] ?? product.image;

  const labelForVariant = (v: typeof variant) =>
    customVariantLabel(v, lang) ?? variantLabel(v, lang, t);

  const handleAdd = async () => {
    if (variantIndex < 0) {
      showToast(t.products.selectSizeFirst);
      return;
    }
    await addToCart(product, safeIndex, qty);
  };

  const handleBuyNow = () => {
    if (variantIndex < 0) {
      showToast(t.products.selectSizeFirst);
      return;
    }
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
          <div>
            <div className="product-detail-image-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage}
                alt={product.imageAlt[lang] ?? product.imageAlt.mr}
                className="product-detail-img product-detail-main-img"
              />
            </div>
            {gallery.length > 1 && (
              <div className="product-detail-thumbs" role="group" aria-label={pName}>
                {gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    className={`product-detail-thumb${i === safeImage ? " is-active" : ""}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`${pName} ${i + 1}`}
                    aria-pressed={i === safeImage}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="product-detail-info">
            <h1 className="product-detail-name">
              {product.name[lang] ?? product.name.mr}
              {product.line2 && (
                <span className="product-detail-line2">
                  {" "}
                  {product.line2[lang] ?? product.line2.mr}
                </span>
              )}
            </h1>
            {product.madeToOrder && (
              <p className="made-to-order-badge">{t.product.madeToOrder}</p>
            )}
            <p className="product-detail-desc">
              {product.description[lang] ?? product.description.mr}
            </p>
            <p className="product-detail-long">
              {product.longDescription[lang] ?? product.longDescription.mr}
            </p>

            <p className="product-detail-price">
              <span className="price-value">
                ₹
                {formatINR(
                  variantIndex >= 0
                    ? variant.price
                    : product.piecePrice ?? product.variants[0]?.price ?? 0,
                )}
              </span>
              <span className="price-unit">
                {" "}
                (
                {variantIndex >= 0
                  ? labelForVariant(variant)
                  : t.products.selectVariant}
                )
              </span>
            </p>

            <div className="product-detail-controls">
              <label htmlFor="pd-variant">{t.product.optionsLabel}</label>
              <div className="select-wrap">
                <select
                  id="pd-variant"
                  value={variantIndex < 0 ? "" : String(safeIndex)}
                  onChange={(e) =>
                    setVariantIndex(
                      e.target.value === "" ? -1 : Number(e.target.value),
                    )
                  }
                >
                  <option value="">— {t.products.selectVariant} —</option>
                  {product.variants.map((v, i) => (
                    <option key={v.id} value={i}>
                      {labelForVariant(v)} (₹{formatINR(v.price)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="qty-row">
                <label htmlFor="pd-qty">{t.product.quantity}</label>
                <div className="qty-control">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label={t.product.decQty}
                  >
                    -
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    aria-label={t.product.incQty}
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
                  <span>{t.product.addToCart}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={handleBuyNow}
                >
                  <span>{t.product.buyNow}</span>
                </button>
                <button
                  type="button"
                  className={`wish-btn${liked ? " is-active" : ""}`}
                  onClick={() => toggleWishlist(product.slug)}
                  aria-pressed={liked}
                  aria-label={
                    liked ? t.product.wishlistRemove : t.product.wishlistAdd
                  }
                >
                  <HeartIcon filled={liked} />
                </button>
              </div>
            </div>

            <div className="product-detail-perks">
              <p>
                <TruckIcon /> {t.product.deliveryValue}
              </p>
              <p>
                <ShieldCheckIcon /> {t.product.badgePure}
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-products-section">
          <div className="container">
            <h2 className="related-title">{t.product.relatedTitle}</h2>
            <div className="products-grid" data-count={related.length}>
              {related.map((p) => (
                <article key={p.slug} className="product-card" data-reveal>
                  <Link href={`/products/${p.slug}`} className="product-image-link">
                    <div className="product-image-wrap">
                      <Image
                        src={p.image}
                        alt={p.imageAlt[lang] ?? p.imageAlt.mr}
                        fill
                        sizes="(max-width: 600px) 86vw, (max-width: 1000px) 42vw, 280px"
                        className="product-img"
                      />
                    </div>
                  </Link>
                  <div className="product-body">
                    <h3 className="product-name">
                      <Link href={`/products/${p.slug}`}>
                        <span>{p.name[lang] ?? p.name.mr}</span>
                        {p.line2 && (
                          <span className="product-line2">
                            {" "}
                            {p.line2[lang] ?? p.line2.mr}
                          </span>
                        )}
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

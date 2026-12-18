"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import {
  CartIcon,
  ChevronDownIcon,
  HeartIcon,
  SearchIcon,
} from "@/components/Icons";
import { SectionTitle, Wheat } from "@/components/Ornaments";
import { useStore } from "@/components/StoreProvider";
import { formatINR } from "@/lib/utils";
import { customVariantLabel, fill, productName, variantLabel } from "@/i18n/format";

const CHIP_KEYS = ["featured", "all", "gomay", "ghee", "puja", "wishlist"] as const;
type ChipKey = (typeof CHIP_KEYS)[number];

export default function Products({
  title,
  clearShowsAll = false,
  simple = false,
}: {
  title?: string;
  clearShowsAll?: boolean;
  simple?: boolean;
}) {
  const {
    displayedProducts,
    activeFilterLabel,
    isFiltered,
    group,
    view,
    query,
    wishlistOnly,
    wishlist,
    clearFilters,
    showAll,
    showFeatured,
    showGroup,
    showWishlist,
    toggleWishlist,
    addToCart,
    lang,
    t,
  } = useStore();

  const [selectedVariant, setSelectedVariant] = useState<
    Record<string, number>
  >({});

  const isChipActive = (key: ChipKey) => {
    if (key === "wishlist") return wishlistOnly;
    if (wishlistOnly || query.trim()) return false;
    if (key === "featured") return group === "all" && view === "featured";
    if (key === "all") return group === "all" && view === "all";
    return group === key;
  };

  const handleChip = (key: ChipKey) => {
    if (key === "featured") showFeatured(false);
    else if (key === "all") showAll(false);
    else if (key === "wishlist") {
      if (!wishlistOnly) showWishlist(false);
    } else showGroup(key, false);
  };

  const heading = title ?? (view === "all" ? t.products.allLabel : t.products.title);

  return (
    <section
      className="products-section"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="container">
        <div data-reveal>
          <div className="products-heading-row">
            <Wheat className="products-wheat products-wheat-left" />
            <SectionTitle id="products-title" className="products-title">
              {heading}
            </SectionTitle>
            <Wheat className="products-wheat products-wheat-right" />
          </div>
        </div>

        {!simple && (
          <div
            className="filter-chips"
            role="group"
            aria-label={t.products.filterAria}
            data-reveal
          >
            {CHIP_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                className={`filter-chip${isChipActive(key) ? " is-active" : ""}`}
                aria-pressed={isChipActive(key)}
                onClick={() => handleChip(key)}
              >
                {t.products.chips[key]}
                {key === "wishlist" && wishlist.length > 0 && (
                  <span className="filter-chip-count">{wishlist.length}</span>
                )}
              </button>
            ))}
          </div>
        )}

        {!simple && isFiltered && (
          <div className="products-status" role="status">
            <p>
              <strong>{activeFilterLabel}</strong>
              <span className="status-dot" aria-hidden="true">
                •
              </span>
              {fill(t.products.countTemplate, displayedProducts.length)}
            </p>
            <button
              type="button"
              className="clear-filter"
              onClick={() => (clearShowsAll ? showAll(false) : clearFilters(false))}
            >
              {t.products.clear}
            </button>
          </div>
        )}

        {displayedProducts.length === 0 ? (
          <div className="products-empty" data-reveal>
            <span className="empty-icon" aria-hidden="true">
              {wishlistOnly ? <HeartIcon /> : <SearchIcon />}
            </span>
            <h3>
              {wishlistOnly
                ? t.products.emptyWishTitle
                : t.products.emptySearchTitle}
            </h3>
            <p>
              {wishlistOnly
                ? t.products.emptyWishText
                : t.products.emptySearchText}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => showAll(false)}
            >
              {t.products.viewAll}
            </button>
          </div>
        ) : (
          <div className="products-grid" data-count={displayedProducts.length}>
            {displayedProducts.map((product, i) => {
              const variantIndex = selectedVariant[product.slug] ?? 0;
              const safeIndex =
                variantIndex >= 0 && variantIndex < product.variants.length
                  ? variantIndex
                  : 0;
              const variant =
                product.variants[safeIndex] ?? product.variants[0];
              const sizeChosen = selectedVariant[product.slug] !== undefined;
              const cardPrice =
                !sizeChosen &&
                typeof product.piecePrice === "number" &&
                product.piecePrice > 0
                  ? product.piecePrice
                  : variant.price;
              const liked = wishlist.includes(product.slug);
              const name = productName(product, lang);
              return (
                <article
                  key={product.slug}
                  id={`product-${product.slug}`}
                  className="product-card"
                  data-reveal
                  style={{ "--d": `${i * 90}ms` } as CSSProperties}
                  aria-labelledby={`product-title-${product.slug}`}
                >
                  <button
                    type="button"
                    className={`wish-btn${liked ? " is-active" : ""}`}
                    onClick={() => toggleWishlist(product.slug)}
                    aria-pressed={liked}
                    aria-label={
                      liked
                        ? `${name} – ${t.products.wishlistRemove}`
                        : `${name} – ${t.products.wishlistAdd}`
                    }
                  >
                    <HeartIcon filled={liked} />
                  </button>

                  <Link href={`/products/${product.slug}`} className="product-image-link">
                    <div className="product-image-wrap">
                      <Image
                        src={product.image}
                        alt={product.imageAlt[lang] ?? product.imageAlt.mr}
                        fill
                        sizes="(max-width: 600px) 86vw, (max-width: 1000px) 42vw, 280px"
                        className="product-img"
                      />
                    </div>
                  </Link>

                  <div className="product-body">
                    <h3
                      id={`product-title-${product.slug}`}
                      className="product-name"
                    >
                      <Link href={`/products/${product.slug}`}>
                        <span>{product.name[lang] ?? product.name.mr}</span>
                        {product.line2 && (
                          <span className="product-line2">
                            {product.line2[lang] ?? product.line2.mr}
                          </span>
                        )}
                      </Link>
                    </h3>

                    <p className="product-price">
                      <span className="price-value">
                        ₹{formatINR(cardPrice)}
                      </span>{" "}
                      <span className="price-unit">{t.units[product.unitKey]}</span>
                    </p>

                    <div className="product-controls">
                      <label
                        htmlFor={`variant-${product.slug}`}
                        className="sr-only"
                      >
                        {name} – {t.products.selectVariant}
                      </label>
                      <div className="select-wrap">
                        <select
                          id={`variant-${product.slug}`}
                          value={safeIndex}
                          onChange={(event) =>
                            setSelectedVariant((prev) => ({
                              ...prev,
                              [product.slug]: Number(event.target.value),
                            }))
                          }
                        >
                          {product.variants.map((variant, vIndex) => {
                            const customLabel = customVariantLabel(variant, lang);
                            return (
                              <option key={variant.id} value={vIndex}>
                                {customLabel ?? variantLabel(variant, lang, t)} (₹
                                {formatINR(variant.price)})
                              </option>
                            );
                          })}
                        </select>
                        <ChevronDownIcon className="select-chevron" />
                      </div>

                      <button
                        type="button"
                        className="add-btn"
                        onClick={() => addToCart(product, safeIndex)}
                      >
                        <CartIcon />
                        <span>{t.products.addToCart}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

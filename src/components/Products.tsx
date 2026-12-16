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
import { formatINR, variantText } from "@/lib/utils";

const CHIPS = [
  { key: "featured", label: "लोकप्रिय" },
  { key: "all", label: "सर्व उत्पादने" },
  { key: "gomay", label: "गोमय उत्पादने" },
  { key: "ghee", label: "गायीचे तूप" },
  { key: "puja", label: "धार्मिक साहित्य" },
  { key: "wishlist", label: "आवडते" },
] as const;

type ChipKey = (typeof CHIPS)[number]["key"];

export default function Products({
  title = "लोकप्रिय उत्पादने",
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
              {title}
            </SectionTitle>
            <Wheat className="products-wheat products-wheat-right" />
          </div>
        </div>

        {!simple && (
          <div
            className="filter-chips"
            role="group"
            aria-label="उत्पादने फिल्टर करा"
            data-reveal
          >
            {CHIPS.map((chip) => (
              <button
                key={chip.key}
                type="button"
                className={`filter-chip${isChipActive(chip.key) ? " is-active" : ""}`}
                aria-pressed={isChipActive(chip.key)}
                onClick={() => handleChip(chip.key)}
              >
                {chip.label}
                {chip.key === "wishlist" && wishlist.length > 0 && (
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
              {displayedProducts.length} उत्पादने
            </p>
            <button
              type="button"
              className="clear-filter"
              onClick={() => (clearShowsAll ? showAll(false) : clearFilters(false))}
            >
              फिल्टर काढा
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
                ? "तुमची आवडती यादी रिकामी आहे"
                : "कोणतेही उत्पादन सापडले नाही"}
            </h3>
            <p>
              {wishlistOnly
                ? "उत्पादनावरील हृदयाच्या चिन्हावर क्लिक करून आवडती उत्पादने जोडा."
                : "कृपया दुसरा शब्द शोधा किंवा सर्व उत्पादने पहा."}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => showAll(false)}
            >
              सर्व उत्पादने पहा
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
              const liked = wishlist.includes(product.slug);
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
                        ? `${product.name.mr} आवडत्यांमधून काढा`
                        : `${product.name.mr} आवडत्यांमध्ये जोडा`
                    }
                  >
                    <HeartIcon filled={liked} />
                  </button>

                  <Link href={`/products/${product.slug}`} className="product-image-link">
                    <div className="product-image-wrap">
                      <Image
                        src={product.image}
                        alt={product.imageAlt.mr}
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
                        <span>{product.name.mr}</span>
                        {product.line2 && (
                          <span className="product-line2">{product.line2.mr}</span>
                        )}
                      </Link>
                    </h3>

                    <p className="product-price">
                      <span className="price-value">
                        ₹{formatINR(product.unitPrice)}
                      </span>{" "}
                      <span className="price-unit">{product.unitKey === "kg" ? "प्रति किलो" : product.unitKey === "pair" ? "प्रति जोडी" : product.unitKey === "packet" ? "प्रति पॅकेट" : "प्रति नग"}</span>
                    </p>

                    <div className="product-controls">
                      <label
                        htmlFor={`variant-${product.slug}`}
                        className="sr-only"
                      >
                        {product.name.mr} – पॅक निवडा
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
                          {product.variants.map((variant, vIndex) => (
                            <option key={variant.id} value={vIndex}>
                              {variantText(variant)} (₹{formatINR(variant.price)})
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon className="select-chevron" />
                      </div>

                      <button
                        type="button"
                        className="add-btn"
                        onClick={() => addToCart(product, safeIndex)}
                      >
                        <CartIcon />
                        <span>कार्टमध्ये जोडा</span>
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

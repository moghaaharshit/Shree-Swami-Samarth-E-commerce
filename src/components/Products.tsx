"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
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
    showToast,
    lang,
    t,
  } = useStore();

  const [selectedVariant, setSelectedVariant] = useState<
    Record<string, number>
  >({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
  } | null>(null);
  const openTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Place the floating dropdown right above or below its trigger button.
  const placeDropdown = (button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 230), 310);
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, window.innerWidth - width - 8),
    );
    const spaceBelow = window.innerHeight - rect.bottom;
    if (spaceBelow < 280 && rect.top > spaceBelow) {
      setDropdownPos({
        bottom: window.innerHeight - rect.top + 6,
        left,
        width,
      });
    } else {
      setDropdownPos({ top: rect.bottom + 6, left, width });
    }
  };

  const closeDropdown = () => {
    setOpenDropdown(null);
    setDropdownPos(null);
  };

  // Close the size dropdown on outside click or Escape, and keep it attached
  // to the trigger while the page scrolls or resizes.
  useEffect(() => {
    if (!openDropdown) return;
    const onDown = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest("[data-size-dropdown]")) closeDropdown();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDropdown();
    };
    const onReposition = () => {
      const button = openTriggerRef.current;
      if (button && button.isConnected) placeDropdown(button);
      else closeDropdown();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [openDropdown]);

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
              const qty = quantities[product.slug] ?? 1;
              const isOpen = openDropdown === product.slug;
              const sizeOptionLabel = (
                v: (typeof product.variants)[number],
              ) => {
                const custom = customVariantLabel(v, lang);
                if (custom) return custom;
                return variantLabel(v, lang, t).replace(/\s*\(₹[^)]*\)\s*$/, "");
              };
              const selectedSizeLabel = sizeChosen
                ? sizeOptionLabel(variant)
                : t.products.selectVariant;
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
                      <div className="size-dropdown-wrap" data-size-dropdown>
                        <button
                          type="button"
                          id={`size-trigger-${product.slug}`}
                          className={`size-trigger${sizeChosen ? " is-chosen" : ""}`}
                          aria-haspopup="listbox"
                          aria-expanded={isOpen}
                          aria-label={`${name} – ${t.products.selectVariant}`}
                          onClick={(event) => {
                            if (isOpen) {
                              closeDropdown();
                              return;
                            }
                            openTriggerRef.current = event.currentTarget;
                            placeDropdown(event.currentTarget);
                            setOpenDropdown(product.slug);
                          }}
                        >
                          <span className="size-trigger-text">
                            {sizeChosen
                              ? `${selectedSizeLabel} × ${qty}`
                              : t.products.selectVariant}
                          </span>
                          <ChevronDownIcon className="select-chevron" />
                        </button>
                      </div>

                      {isOpen &&
                        dropdownPos &&
                        createPortal(
                          <div
                            className="size-dropdown-panel is-floating"
                            data-size-dropdown
                            role="listbox"
                            aria-label={`${name} – ${t.products.selectVariant}`}
                            style={{
                              top: dropdownPos.top,
                              bottom: dropdownPos.bottom,
                              left: dropdownPos.left,
                              width: dropdownPos.width,
                            }}
                          >
                            <p className="size-dropdown-title">
                              {t.product.optionsLabel}
                            </p>
                            <div className="size-options">
                              {product.variants.map((v, vIndex) => {
                                const active =
                                  sizeChosen && safeIndex === vIndex;
                                return (
                                  <button
                                    key={v.id}
                                    type="button"
                                    role="option"
                                    aria-selected={active}
                                    className={`size-option${active ? " is-active" : ""}`}
                                    onClick={() =>
                                      setSelectedVariant((prev) => ({
                                        ...prev,
                                        [product.slug]: vIndex,
                                      }))
                                    }
                                  >
                                    <span>{sizeOptionLabel(v)}</span>
                                    <strong>₹{formatINR(v.price)}</strong>
                                  </button>
                                );
                              })}
                            </div>
                            <div className="size-qty-row">
                              <span>{t.product.quantity}</span>
                              <div
                                className="qty-control"
                                role="group"
                                aria-label={`${name} – ${t.product.quantity}`}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQuantities((prev) => ({
                                      ...prev,
                                      [product.slug]: Math.max(1, qty - 1),
                                    }))
                                  }
                                  aria-label={t.product.decQty}
                                >
                                  -
                                </button>
                                <span>{qty}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setQuantities((prev) => ({
                                      ...prev,
                                      [product.slug]: Math.min(99, qty + 1),
                                    }))
                                  }
                                  aria-label={t.product.incQty}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>,
                          document.body,
                        )}

                      <button
                        type="button"
                        className="add-btn"
                        onClick={() => {
                          if (!sizeChosen) {
                            showToast(t.products.selectSizeFirst);
                            const trigger = document.getElementById(
                              `size-trigger-${product.slug}`,
                            ) as HTMLButtonElement | null;
                            if (trigger) {
                              openTriggerRef.current = trigger;
                              placeDropdown(trigger);
                              setOpenDropdown(product.slug);
                            }
                            return;
                          }
                          closeDropdown();
                          void addToCart(product, safeIndex, qty);
                        }}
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

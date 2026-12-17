"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  CartIcon,
  CloseIcon,
  MinusIcon,
  PhoneIcon,
  PlusIcon,
  ShieldCheckIcon,
  TrashIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";
import { formatINR, scrollToId } from "@/lib/utils";
import {
  customVariantLabel,
  fill,
  productName,
  siteBrandName,
  variantLabel,
} from "@/i18n/format";

export default function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cartDetails,
    cartCount,
    cartTotal,
    updateQty,
    removeFromCart,
    clearCart,
    site,
    lang,
    t,
  } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 90);
    return () => window.clearTimeout(timer);
  }, [cartOpen]);

  const hasItems = cartDetails.length > 0;
  const brandName = siteBrandName(site, lang, t.brand.legal);

  const labelFor = (_product: (typeof cartDetails)[number]["product"], variant: (typeof cartDetails)[number]["variant"]) =>
    customVariantLabel(variant, lang) ?? variantLabel(variant, lang, t);

  const orderText = hasItems
    ? [
        `${t.cart.waOrderIntro} ${brandName}`,
        "",
        ...cartDetails.map(
          ({ product, variant, line }) =>
            `• ${productName(product, lang)} – ${labelFor(product, variant)} × ${line.qty} = ₹${formatINR(variant.price * line.qty)}`,
        ),
        "",
        `${t.cart.total}: ₹${formatINR(cartTotal)}`,
      ].join("\n")
    : t.cart.waInfoMsg.replace("{0}", brandName);

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderText)}`;

  return (
    <div className={`cart-layer${cartOpen ? " is-open" : ""}`} aria-hidden={!cartOpen}>
      <button
        type="button"
        className="cart-backdrop"
        onClick={closeCart}
        aria-label={t.cart.closeAria}
        tabIndex={cartOpen ? 0 : -1}
      />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <header className="cart-head">
          <h2 id="cart-title">
            <CartIcon />
            <span>{t.cart.title}</span>
            <span className="cart-head-count">({cartCount})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label={t.cart.closeAria}
          >
            <CloseIcon />
          </button>
        </header>

        {hasItems ? (
          <>
            <div className="cart-body" data-lenis-prevent>
              <ul className="cart-list">
                {cartDetails.map(({ line, product, variant }) => {
                  const pName = productName(product, lang);
                  return (
                    <li className="cart-item" key={line.id}>
                      <div className="cart-item-image">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="cart-item-img"
                        />
                      </div>
                      <div className="cart-item-info">
                        <p className="cart-item-name">{pName}</p>
                        <p className="cart-item-variant">{labelFor(product, variant)}</p>
                        <p className="cart-item-price">
                          ₹{formatINR(variant.price)} × {line.qty} ={" "}
                          <strong>₹{formatINR(variant.price * line.qty)}</strong>
                        </p>
                        <div className="cart-item-row">
                          <div
                            className="qty-control"
                            role="group"
                            aria-label={`${pName} – ${t.cart.qtyAria}`}
                          >
                            <button
                              type="button"
                              onClick={() => updateQty(line.id, -1)}
                              aria-label={`${pName} – ${t.cart.decAria}`}
                            >
                              <MinusIcon />
                            </button>
                            <span aria-live="polite">{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(line.id, 1)}
                              disabled={line.qty >= 99}
                              aria-label={`${pName} – ${t.cart.incAria}`}
                            >
                              <PlusIcon />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="cart-remove"
                            onClick={() => removeFromCart(line.id)}
                            aria-label={`${pName} – ${t.cart.removeAria}`}
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="cart-perks">
                <p>
                  <TruckIcon /> {t.cart.perksDelivery}
                </p>
                <p>
                  <ShieldCheckIcon /> {t.cart.perksPure}
                </p>
              </div>
            </div>

            <footer className="cart-foot">
              <div className="cart-total">
                <span>{t.cart.total}</span>
                <strong>₹{formatINR(cartTotal)}</strong>
              </div>
              <p className="cart-note">{t.cart.note}</p>
              <Link
                href="/checkout"
                className="btn btn-primary cart-checkout"
                onClick={() => {
                  try {
                    sessionStorage.removeItem("sss-buy-now");
                  } catch {}
                  closeCart();
                }}
              >
                <CartIcon />
                <span>{t.cart.checkout}</span>
              </Link>
              <a
                className="btn btn-whatsapp cart-wa"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>{t.cart.waHelp}</span>
              </a>
              <a
                className="btn btn-outline cart-call"
                href={`tel:+91${site.phones[0] ?? ""}`}
              >
                <PhoneIcon />
                <span>
                  {fill(t.cart.call, site.phones[0] ?? "")}
                </span>
              </a>
              <button type="button" className="cart-clear" onClick={clearCart}>
                {t.cart.clear}
              </button>
            </footer>
          </>
        ) : (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">
              <CartIcon />
            </span>
            <h3>{t.cart.emptyTitle}</h3>
            <p>{t.cart.emptyText}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeCart();
                window.setTimeout(() => scrollToId("products"), 120);
              }}
            >
              {t.cart.browse}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

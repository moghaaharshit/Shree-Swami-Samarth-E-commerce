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
import { formatINR, scrollToId, variantText } from "@/lib/utils";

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
  } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 90);
    return () => window.clearTimeout(timer);
  }, [cartOpen]);

  const hasItems = cartDetails.length > 0;

  const orderText = hasItems
    ? [
        `नमस्कार ${site.name} 🙏`,
        "मला खालील उत्पादने ऑर्डर करायची आहेत:",
        "",
        ...cartDetails.map(
          ({ product, variant, line }) =>
            `• ${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""} – ${variantText(variant)} × ${line.qty} = ₹${formatINR(variant.price * line.qty)}`,
        ),
        "",
        `एकूण रक्कम: ₹${formatINR(cartTotal)}`,
        "कृपया ऑर्डरची पुष्टी करा.",
      ].join("\n")
    : `नमस्कार, मला ${site.name} च्या उत्पादनांबद्दल माहिती हवी आहे.`;

  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderText)}`;

  return (
    <div className={`cart-layer${cartOpen ? " is-open" : ""}`} aria-hidden={!cartOpen}>
      <button
        type="button"
        className="cart-backdrop"
        onClick={closeCart}
        aria-label="कार्ट बंद करा"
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
            <span>तुमचे कार्ट</span>
            <span className="cart-head-count">({cartCount})</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label="कार्ट बंद करा"
          >
            <CloseIcon />
          </button>
        </header>

        {hasItems ? (
          <>
            <div className="cart-body" data-lenis-prevent>
              <ul className="cart-list">
                {cartDetails.map(({ line, product, variant }) => (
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
                      <p className="cart-item-name">
                        {product.name.mr}
                        {product.line2 && (
                          <span className="cart-item-line2">{product.line2.mr}</span>
                        )}
                      </p>
                      <p className="cart-item-variant">{variantText(variant)}</p>
                      <p className="cart-item-price">
                        ₹{formatINR(variant.price)} × {line.qty} ={" "}
                        <strong>₹{formatINR(variant.price * line.qty)}</strong>
                      </p>
                      <div className="cart-item-row">
                        <div
                          className="qty-control"
                          role="group"
                          aria-label={`${product.name.mr} नग संख्या`}
                        >
                          <button
                            type="button"
                            onClick={() => updateQty(line.id, -1)}
                            aria-label={`${product.name.mr} संख्या कमी करा`}
                          >
                            <MinusIcon />
                          </button>
                          <span aria-live="polite">{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(line.id, 1)}
                            disabled={line.qty >= 99}
                            aria-label={`${product.name.mr} संख्या वाढवा`}
                          >
                            <PlusIcon />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => removeFromCart(line.id)}
                          aria-label={`${product.name.mr} कार्टमधून काढा`}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-perks">
                <p>
                  <TruckIcon /> संपूर्ण भारतात डिलिव्हरी
                </p>
                <p>
                  <ShieldCheckIcon /> 100% शुद्ध व नैसर्गिक उत्पादने
                </p>
              </div>
            </div>

            <footer className="cart-foot">
              <div className="cart-total">
                <span>एकूण रक्कम</span>
                <strong>₹{formatINR(cartTotal)}</strong>
              </div>
              <p className="cart-note">
                ऑर्डरची पुष्टी व डिलिव्हरीची माहिती फोनवर कळवली जाईल.
              </p>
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
                <span>चेकआउट करा</span>
              </Link>
              <a
                className="btn btn-whatsapp cart-wa"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>WhatsApp वर ऑर्डर पाठवा</span>
              </a>
              <a
                className="btn btn-outline cart-call"
                href={`tel:+91${site.phones[0] ?? ""}`}
              >
                <PhoneIcon />
                <span>{site.phones[0] ?? ""} वर फोन करा</span>
              </a>
              <button type="button" className="cart-clear" onClick={clearCart}>
                कार्ट रिकामे करा
              </button>
            </footer>
          </>
        ) : (
          <div className="cart-empty">
            <span className="cart-empty-icon" aria-hidden="true">
              <CartIcon />
            </span>
            <h3>तुमचे कार्ट रिकामे आहे</h3>
            <p>
              उत्पादने निवडून कार्टमध्ये जोडा आणि WhatsApp वर सहज ऑर्डर करा.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeCart();
                window.setTimeout(() => scrollToId("products"), 120);
              }}
            >
              उत्पादने पहा
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

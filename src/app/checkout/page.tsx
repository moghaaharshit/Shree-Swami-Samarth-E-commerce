"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import Toast from "@/components/Toast";
import { placeOrder } from "@/lib/orders";
import { formatINR } from "@/lib/utils";
import {
  customVariantLabel,
  fill,
  productName,
  siteBrandName,
  variantLabel,
} from "@/i18n/format";
import { CartIcon, PhoneIcon, MapPinIcon } from "@/components/Icons";

type BuyNow = { slug: string; variantIndex: number; qty: number };

type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = {
  open: () => void;
  on: (event: string, callback: () => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

type PaymentOutcome =
  | { status: "success"; payment: RazorpaySuccess }
  | { status: "cancelled" }
  | { status: "failed" };

function resolveRazorpayLogo(logoUrl: string | undefined): string {
  const raw = (logoUrl || "").trim() || "/images/logo-cow.png";
  if (/^https?:\/\//i.test(raw)) return raw;
  if (typeof window === "undefined") return raw;
  return `${window.location.origin}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const src = "https://checkout.razorpay.com/v1/checkout.js";
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mbgyzpzy";

function notifyNewOrderByEmail(order: {
  orderId: string;
  customer: { fullName: string; phone: string; address: string };
  items: CheckoutItem[];
  total: number;
  paymentMethod: "cod" | "online";
  locationLink?: string;
  userEmail?: string;
}): void {
  const lines = order.items
    .map(
      (it) =>
        `- ${it.name} (${it.variantLabel}) x ${it.qty} = Rs.${formatINR(it.lineTotal)}`,
    )
    .join("\n");
  fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      subject: `New Order ${order.orderId} - Rs.${formatINR(order.total)}`,
      orderId: order.orderId,
      name: order.customer.fullName,
      phone: order.customer.phone,
      address: order.customer.address,
      email: order.userEmail || "Not signed in",
      paymentMethod: order.paymentMethod === "online" ? "Online (Paid)" : "Cash on Delivery",
      items: lines,
      total: `Rs.${formatINR(order.total)}`,
      locationLink: order.locationLink || "-",
    }),
  }).catch((err) => console.error("Formspree order email failed", err));
}

type CheckoutItem = {
  key: string;
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
  lineTotal: number;
};

function CheckoutInner() {
  const router = useRouter();
  const {
    cartDetails,
    cartTotal,
    cartCount,
    clearCart,
    showToast,
    user,
    signInWithGoogle,
    products,
    catalogReady,
    site,
    lang,
    t,
  } = useStore();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");
  const [submitting, setSubmitting] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [locationLink, setLocationLink] = useState("");
  const [locating, setLocating] = useState(false);

  const [buyNow, setBuyNow] = useState<BuyNow | null>(null);
  const [buyChecked, setBuyChecked] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("sss-buy-now");
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<BuyNow>;
        if (typeof parsed?.slug === "string") {
          setBuyNow({
            slug: parsed.slug,
            variantIndex:
              typeof parsed.variantIndex === "number" ? parsed.variantIndex : 0,
            qty: typeof parsed.qty === "number" && parsed.qty > 0 ? parsed.qty : 1,
          });
        }
      }
    } catch {}
    setBuyChecked(true);
  }, []);

  const isBuyNow = buyNow !== null;

  const buyProduct = useMemo(
    () => (buyNow ? products.find((p) => p.slug === buyNow.slug) : undefined),
    [buyNow, products],
  );

  const labelFor = (
    variant: Parameters<typeof variantLabel>[0],
  ) => customVariantLabel(variant, lang) ?? variantLabel(variant, lang, t);

  const buyItem = useMemo<CheckoutItem | null>(() => {
    if (!buyNow || !buyProduct) return null;
    const safeIndex =
      buyNow.variantIndex >= 0 && buyNow.variantIndex < buyProduct.variants.length
        ? buyNow.variantIndex
        : 0;
    const variant = buyProduct.variants[safeIndex];
    if (!variant) return null;
    const qty = Math.min(99, Math.max(1, Math.floor(buyNow.qty)));
    return {
      key: `buy-${buyProduct.slug}-${safeIndex}`,
      slug: buyProduct.slug,
      name: productName(buyProduct, lang),
      variantId: variant.id,
      variantLabel: labelFor(variant),
      price: variant.price,
      qty,
      lineTotal: variant.price * qty,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buyNow, buyProduct, lang, t]);

  const items = useMemo<CheckoutItem[]>(() => {
    if (isBuyNow) return buyItem ? [buyItem] : [];
    return cartDetails.map(({ line, product, variant }) => ({
      key: line.id,
      slug: product.slug,
      name: productName(product, lang),
      variantId: variant.id,
      variantLabel: labelFor(variant),
      price: variant.price,
      qty: line.qty,
      lineTotal: variant.price * line.qty,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBuyNow, buyItem, cartDetails, lang, t]);

  const total = useMemo(
    () => (isBuyNow ? (buyItem?.lineTotal ?? 0) : cartTotal),
    [isBuyNow, buyItem, cartTotal],
  );
  const itemCount = useMemo(
    () => (isBuyNow ? (buyItem?.qty ?? 0) : cartCount),
    [isBuyNow, buyItem, cartCount],
  );

  const hasItems = items.length > 0;
  const buyLoading = isBuyNow && !buyProduct && !catalogReady;

  const handleUseLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      showToast(t.checkout.locationError);
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const link = `https://www.google.com/maps?q=${latitude},${longitude}`;
        setLocationLink(link);
        setLocating(false);
        showToast(t.checkout.locationAppended);
      },
      (err) => {
        console.error(err);
        setLocating(false);
        showToast(t.checkout.locationError);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const payWithRazorpay = async (): Promise<PaymentOutcome> => {
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) throw new Error("Razorpay checkout did not load");
    const orderRes = await fetch("/api/razorpay/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: total,
        receipt: `sss-${Date.now()}`,
        notes: { name: fullName.trim(), phone: phone.trim() },
      }),
    });
    const orderData = (await orderRes.json()) as {
      keyId?: string;
      orderId?: string;
      error?: string;
    };
    if (!orderRes.ok || !orderData.keyId || !orderData.orderId) {
      throw new Error(orderData.error || "Could not start Razorpay payment");
    }
    const orderId = orderData.orderId;
    const outcome = await new Promise<PaymentOutcome>((resolve) => {
      const rzp = new window.Razorpay!({ 
        key: orderData.keyId,
        amount: Math.round(total * 100),
        currency: "INR",
        name: siteBrandName(site, lang, t.brand.legal),
        image: resolveRazorpayLogo(site.logoUrl),
        description: t.checkout.onlineText,
        order_id: orderId,
        prefill: {
          name: fullName.trim(),
          contact: phone.trim(),
          email: user?.email ?? "",
        },
        notes: { address: address.trim() },
        theme: { color: "#6b1010" },
        handler: (payment: RazorpaySuccess) =>
          resolve({ status: "success", payment }),
        modal: { ondismiss: () => resolve({ status: "cancelled" }) },
      });
      rzp.on("payment.failed", () => resolve({ status: "failed" }));
      rzp.open();
    });
    if (outcome.status !== "success") return outcome;
    const verifyRes = await fetch("/api/razorpay/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(outcome.payment),
    });
    const verifyData = (await verifyRes.json()) as { verified?: boolean };
    if (!verifyRes.ok || !verifyData.verified) {
      throw new Error("Razorpay payment verification failed");
    }
    return outcome;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let activeUser = user;
    if (!activeUser) {
      try {
        activeUser = await signInWithGoogle();
      } catch {
        showToast(t.common.signInFail);
        return;
      }
    }
    if (!hasItems) {
      showToast(isBuyNow ? t.product.notFoundTitle : t.checkout.errCart);
      return;
    }
    if (!fullName.trim()) {
      showToast(t.checkout.errName);
      return;
    }
    if (!phone.trim()) {
      showToast(t.checkout.errPhone);
      return;
    }
    if (!address.trim()) {
      showToast(t.checkout.errAddress);
      return;
    }
    setSubmitting(true);
    try {
      let paymentId: string | undefined;
      let razorpayOrderId: string | undefined;
      if (paymentMethod === "online") {
        let outcome: PaymentOutcome;
        try {
          outcome = await payWithRazorpay();
        } catch (err) {
          console.error(err);
          showToast(t.checkout.paymentFailed);
          return;
        }
        if (outcome.status === "cancelled") {
          showToast(t.checkout.paymentCancelled);
          return;
        }
        if (outcome.status !== "success") {
          showToast(t.checkout.paymentFailed);
          return;
        }
        paymentId = outcome.payment.razorpay_payment_id;
        razorpayOrderId = outcome.payment.razorpay_order_id;
      }
      const id = await placeOrder({
        customer: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
        paymentMethod,
        paymentId,
        razorpayOrderId,
        paymentStatus: paymentMethod === "online" ? "paid" : "cod",
        items: items.map((it) => ({
          slug: it.slug,
          name: it.name,
          variantId: it.variantId,
          variantLabel: it.variantLabel,
          price: it.price,
          qty: it.qty,
          lineTotal: it.lineTotal,
        })),
        total,
        locationLink: locationLink || undefined,
        userId: activeUser?.uid,
        userEmail: activeUser?.email ?? undefined,
      });
      setOrderId(id);
      notifyNewOrderByEmail({
        orderId: id,
        customer: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
        items,
        total,
        paymentMethod,
        locationLink: locationLink || undefined,
        userEmail: activeUser?.email ?? undefined,
      });
      if (isBuyNow) {
        try {
          sessionStorage.removeItem("sss-buy-now");
        } catch {}
      } else {
        clearCart();
      }
      setPlaced(true);
      showToast(t.order.confirmedTitle);
    } catch (err) {
      console.error(err);
      showToast(t.orders.error);
    } finally {
      setSubmitting(false);
    }
  };

  if (!buyChecked || buyLoading) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <p>{t.common.loading}</p>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="order-success-wrap">
        <div className="success-tick">
          <svg viewBox="0 0 52 52" className="success-tick-svg">
            <circle className="success-tick-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="success-tick-check" fill="none" d="M14 27 l8 8 l16 -18" />
          </svg>
        </div>
        <h1 className="success-title">{t.order.confirmedTitle}</h1>
        <p className="success-sub">
          {t.order.idLabel}: <strong>{orderId}</strong>
        </p>
        <p className="success-sub">{t.order.confirmedText}</p>
        <button
          className="btn btn-primary"
          onClick={() => router.push("/")}
        >
          {t.order.homeBtn}
        </button>
      </div>
    );
  }

  if (!hasItems) {
    if (isBuyNow) {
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
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <h1>{t.checkout.emptyTitle}</h1>
        <p>{t.checkout.emptyText}</p>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          {t.checkout.browse}
        </button>
      </div>
    );
  }

  return (
    <div className="container checkout-container">
      <h1 className="checkout-title">{t.checkout.title}</h1>
      <p className="checkout-lead">{t.checkout.lead}</p>
      {!user && (
        <div className="auth-notice">
          <p>{t.common.signInRequired}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => signInWithGoogle().catch(() => showToast(t.common.signInFail))}
          >
            {t.common.continueGoogle}
          </button>
        </div>
      )}
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="fullName">{t.checkout.nameLabel}</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.checkout.namePlaceholder}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phone">
              <PhoneIcon /> {t.checkout.phoneLabel}
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.checkout.phonePlaceholder}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="address">
              <MapPinIcon /> {t.checkout.addressLabel}
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={t.checkout.addressPlaceholder}
              rows={4}
              required
            />
            <button
              type="button"
              className="btn btn-outline location-btn"
              onClick={handleUseLocation}
              disabled={locating}
            >
              📍 {locating ? t.checkout.locating : t.checkout.useLocation}
            </button>
            {locationLink && (
              <p className="location-link">
                Google Maps: <a href={locationLink} target="_blank" rel="noopener noreferrer">{locationLink}</a>
              </p>
            )}
          </div>
          <div className="form-field">
            <label>{t.checkout.paymentTitle}</label>
            <div className="payment-options">
              <label className={`payment-option${paymentMethod === "cod" ? " is-active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span>{t.checkout.codTitle}</span>
              </label>
              <label className={`payment-option${paymentMethod === "online" ? " is-active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={() => setPaymentMethod("online")}
                />
                <span>{t.checkout.onlineTitle}</span>
              </label>
            </div>
          </div>
          {paymentMethod === "online" && (
            <p className="checkout-note">{t.checkout.onlineNote}</p>
          )}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting
              ? paymentMethod === "online"
                ? t.checkout.paying
                : t.checkout.placing
              : t.checkout.placeOrder}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>{t.checkout.summaryTitle}</h2>
          <ul className="checkout-items">
            {items.map((it) => (
              <li key={it.key}>
                <span>
                  {it.name} – {it.variantLabel} × {it.qty}
                </span>
                <strong>₹{formatINR(it.lineTotal)}</strong>
              </li>
            ))}
          </ul>
          <div className="checkout-total">
            <span>{t.checkout.total}</span>
            <strong>₹{formatINR(total)}</strong>
          </div>
          <p className="checkout-note">
            {fill(t.checkout.itemsCount, itemCount)} • {t.checkout.shippingNote}
          </p>
          <p className="checkout-note">
            <CartIcon /> {t.checkout.secureNote}
          </p>
        </aside>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <StoreProvider>
      <Header />
      <CheckoutInner />
      <Footer />
      <CartDrawer />
      <FlyToCart />
      <Toast />
    </StoreProvider>
  );
}

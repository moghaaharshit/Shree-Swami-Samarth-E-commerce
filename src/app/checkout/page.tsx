"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import Toast from "@/components/Toast";
import { placeOrder, variantLabelFor } from "@/lib/orders";
import { formatINR } from "@/lib/utils";
import { CartIcon, PhoneIcon, MapPinIcon } from "@/components/Icons";

type BuyNow = { slug: string; variantIndex: number; qty: number };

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
      name: `${buyProduct.name.mr}${buyProduct.line2 ? ` ${buyProduct.line2.mr}` : ""}`,
      variantId: variant.id,
      variantLabel: variantLabelFor(buyProduct, variant),
      price: variant.price,
      qty,
      lineTotal: variant.price * qty,
    };
  }, [buyNow, buyProduct]);

  const items = useMemo<CheckoutItem[]>(() => {
    if (isBuyNow) return buyItem ? [buyItem] : [];
    return cartDetails.map(({ line, product, variant }) => ({
      key: line.id,
      slug: product.slug,
      name: `${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""}`,
      variantId: variant.id,
      variantLabel: variantLabelFor(product, variant),
      price: variant.price,
      qty: line.qty,
      lineTotal: variant.price * line.qty,
    }));
  }, [isBuyNow, buyItem, cartDetails]);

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
      showToast("लोकेशन सपोर्ट नाही");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const link = `https://www.google.com/maps?q=${latitude},${longitude}`;
        setLocationLink(link);
        setLocating(false);
        showToast("लोकेशन मिळाले");
      },
      (err) => {
        console.error(err);
        setLocating(false);
        showToast("लोकेशन मिळाले नाही");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      try {
        await signInWithGoogle();
      } catch {
        showToast("साइन इन अयशस्वी");
        return;
      }
    }
    if (!hasItems) {
      showToast(isBuyNow ? "उत्पादन सापडले नाही" : "कार्ट रिकामे आहे");
      return;
    }
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      showToast("कृपया सर्व माहिती भरा");
      return;
    }
    setSubmitting(true);
    try {
      const id = await placeOrder({
        customer: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
        paymentMethod,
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
        userId: user?.uid,
        userEmail: user?.email ?? undefined,
      });
      setOrderId(id);
      if (isBuyNow) {
        try {
          sessionStorage.removeItem("sss-buy-now");
        } catch {}
      } else {
        clearCart();
      }
      setPlaced(true);
      showToast("ऑर्डर यशस्वीरित्या झाला");
    } catch (err) {
      console.error(err);
      showToast("ऑर्डर झाला नाही, पुन्हा प्रयत्न करा");
    } finally {
      setSubmitting(false);
    }
  };

  if (!buyChecked || buyLoading) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <p>लोड होत आहे...</p>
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
        <h1 className="success-title">ऑर्डर यशस्वी!</h1>
        <p className="success-sub">
          तुमचा ऑर्डर नंबर: <strong>{orderId}</strong>
        </p>
        <p className="success-sub">
          आम्ही लवकरच तुमच्याशी संपर्क साधू. धन्यवाद!
        </p>
        <button
          className="btn btn-primary"
          onClick={() => router.push("/")}
        >
          मुख्यपृष्ठावर जा
        </button>
      </div>
    );
  }

  if (!hasItems) {
    if (isBuyNow) {
      return (
        <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
          <h1>उत्पादन सापडले नाही</h1>
          <p>हे उत्पादन आता उपलब्ध नाही.</p>
          <button className="btn btn-primary" onClick={() => router.push("/")}>
            उत्पादने पहा
          </button>
        </div>
      );
    }
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <h1>कार्ट रिकामे आहे</h1>
        <p>खरेदी करण्यासाठी प्रथम उत्पादने जोडा.</p>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          उत्पादने पहा
        </button>
      </div>
    );
  }

  return (
    <div className="container checkout-container">
      <h1 className="checkout-title">चेकआउट</h1>
      {isBuyNow && (
        <p className="checkout-buy-now-note">थेट खरेदी – फक्त हेच उत्पादन ऑर्डर होईल.</p>
      )}
      {!user && (
        <div className="auth-notice">
          <p>ऑर्डर करण्यासाठी Google ने साइन इन करा.</p>
          <button type="button" className="btn btn-primary" onClick={() => signInWithGoogle().catch(() => showToast("साइन इन अयशस्वी"))}>
            Continue with Google
          </button>
        </div>
      )}
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="fullName">पूर्ण नाव</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="तुमचे पूर्ण नाव"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phone">
              <PhoneIcon /> फोन नंबर
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 अंकी फोन नंबर"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="address">
              <MapPinIcon /> संपूर्ण पत्ता
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="घर नंबर, रस्ता, गाव/शहर, जिल्हा, राज्य, पिनकोड"
              rows={4}
              required
            />
            <button
              type="button"
              className="btn btn-outline location-btn"
              onClick={handleUseLocation}
              disabled={locating}
            >
              {locating ? "लोकेशन मिळवत आहे..." : "📍 माझे लोकेशन वापरा"}
            </button>
            {locationLink && (
              <p className="location-link">
                Google Maps: <a href={locationLink} target="_blank" rel="noopener noreferrer">{locationLink}</a>
              </p>
            )}
          </div>
          <div className="form-field">
            <label>पेमेंट पद्धत</label>
            <div className="payment-options">
              <label className={`payment-option${paymentMethod === "cod" ? " is-active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span>कॅश ऑन डिलिव्हरी (COD)</span>
              </label>
              <label className={`payment-option${paymentMethod === "online" ? " is-active" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={() => setPaymentMethod("online")}
                />
                <span>ऑनलाइन पेमेंट</span>
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={submitting}
          >
            {submitting ? "प्लेस होत आहे..." : "ऑर्डर प्लेस करा"}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>ऑर्डर सारांश</h2>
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
            <span>एकूण</span>
            <strong>₹{formatINR(total)}</strong>
          </div>
          <p className="checkout-note">
            {itemCount} वस्तू • डिलिव्हरी शुल्क फोनवर कळवले जाईल.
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

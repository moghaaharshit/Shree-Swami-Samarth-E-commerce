"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  addStoredBanner,
  deleteStoredBanner,
  fetchStoredBanners,
  updateStoredBanner,
  type StoredBanner,
} from "@/lib/banners";
import { uploadProductImage } from "@/lib/products";
import { HERO_SLIDES } from "@/data/site";
import { translateTexts } from "@/lib/translate";

/** Default (demo) banners shown when no custom banner is added yet. */
const DEMO_BANNERS: StoredBanner[] = HERO_SLIDES.map((slide, i) => ({
  id: `demo-${i}`,
  image: slide.image,
  text: slide.title.mr,
  subtitle: slide.subtitle.mr,
  badge: slide.badge.mr.join(" "),
  footer: slide.footer.mr,
}));

export default function AdminBanners() {
  const [banners, setBanners] = useState<StoredBanner[]>([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<StoredBanner | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [text, setText] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [badge, setBadge] = useState("");
  const [footer, setFooter] = useState("");
  const [isDemoEdit, setIsDemoEdit] = useState(false);
  const [demoIndex, setDemoIndex] = useState(-1);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const loadBanners = async () => {
    setLoading(true);
    setListError("");
    try {
      const data = await fetchStoredBanners();
      setBanners(data);
    } catch (err) {
      console.error(err);
      setListError("बॅनर लोड झाले नाहीत");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanners();
  }, []);

  const resetForm = () => {
    setImageUrl("");
    setText("");
    setSubtitle("");
    setBadge("");
    setFooter("");
          setFormError("");
      setIsDemoEdit(false);
      setDemoIndex(-1);
      setUploading(false);
      setSaving(false);
  };

  const openForm = () => {
    resetForm();
    setEditing(null);
    setIsDemoEdit(false);
    setFormOpen(true);
  };

  const openEdit = (item: StoredBanner) => {
    resetForm();
    const isDemo = Boolean(item.id?.startsWith("demo-"));
    setEditing(isDemo ? null : item);
    setIsDemoEdit(isDemo);
    setDemoIndex(isDemo ? DEMO_BANNERS.findIndex((d) => d.id === item.id) : -1);
    setImageUrl(item.image);
    setText(item.text);
    setSubtitle(item.subtitle ?? "");
    setBadge(item.badge ?? "");
    setFooter(item.footer ?? "");
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving || uploading) return;
    setFormOpen(false);
    setEditing(null);
    resetForm();
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("कृपया इमेज फाइल निवडा");
      return;
    }
    setFormError("");
    setUploading(true);
    try {
      const url = await uploadProductImage(file);
      setImageUrl(url);
    } catch (err) {
      console.error(err);
      setFormError(
        err instanceof Error && err.message
          ? `इमेज अपलोड झाली नाही: ${err.message}`
          : "इमेज अपलोड झाली नाही",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError("");
    if (!imageUrl) {
      setFormError("बॅनरची इमेज निवडा");
      return;
    }
    if (!text.trim()) {
      setFormError("बॅनरचा मुख्य मजकूर टाका");
      return;
    }
    setSaving(true);
    try {
      const cleanText = text.trim();
      const cleanSubtitle = subtitle.trim();
      const cleanBadge = badge.trim();
      const cleanFooter = footer.trim();
      const texts = [
        cleanText,
        ...(cleanSubtitle ? [cleanSubtitle] : []),
        ...(cleanBadge ? [cleanBadge] : []),
        ...(cleanFooter ? [cleanFooter] : []),
      ];
      const translated = await translateTexts(texts);
      let textIndex = 0;
      const textI18n = translated[textIndex++] ?? {};
      const subtitleI18n = cleanSubtitle ? translated[textIndex++] ?? {} : {};
      const badgeI18n = cleanBadge ? translated[textIndex++] ?? {} : {};
      const footerI18n = cleanFooter ? translated[textIndex++] ?? {} : {};
      const payload = {
        image: imageUrl,
        text: cleanText,
        subtitle: cleanSubtitle,
        badge: cleanBadge,
        footer: cleanFooter,
        textI18n,
        subtitleI18n,
        badgeI18n,
        footerI18n,
      };
      if (editing?.id) {
        await updateStoredBanner(editing.id, payload);
      } else if (isDemoEdit && demoIndex >= 0 && banners.length === 0) {
        // First edit of a demo banner: save all demo banners, with this one changed.
        for (let i = 0; i < DEMO_BANNERS.length; i++) {
          const demo = DEMO_BANNERS[i];
          const slide = HERO_SLIDES[i];
          await addStoredBanner(
            i === demoIndex
              ? payload
              : {
                  image: demo.image,
                  text: demo.text,
                  subtitle: demo.subtitle,
                  badge: demo.badge,
                  footer: demo.footer,
                  textI18n: slide ? { ...slide.title } : undefined,
                  subtitleI18n: slide ? { ...slide.subtitle } : undefined,
                  badgeI18n: slide
                    ? {
                        mr: slide.badge.mr.join(" "),
                        hi: slide.badge.hi.join(" "),
                        en: slide.badge.en.join(" "),
                      }
                    : undefined,
                  footerI18n: slide ? { ...slide.footer } : undefined,
                },
          );
        }
      } else {
        await addStoredBanner(payload);
      }
      await loadBanners();
      setFormOpen(false);
      setEditing(null);
      resetForm();
    } catch (err) {
      console.error(err);
      setFormError("बॅनर सेव्ह झाला नाही, पुन्हा प्रयत्न करा");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: StoredBanner) => {
    if (!item.id) return;
    if (!window.confirm("हा बॅनर काढायचा आहे का?")) return;
    try {
      await deleteStoredBanner(item.id);
      setBanners((prev) => prev.filter((b) => b.id !== item.id));
    } catch (err) {
      console.error(err);
      setListError("बॅनर काढला गेला नाही");
    }
  };

  return (
    <>
      <div className="admin-main-head">
        <div>
          <h1 className="admin-main-title">बॅनर</h1>
          <p className="admin-main-sub">
            बॅनर जोडा. ते मुख्य पृष्ठावर एकामागून एक दिसतील.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button className="btn btn-outline" onClick={loadBanners} disabled={loading}>
            {loading ? "Loading..." : "🔄 Refresh"}
          </button>
          <button className="btn btn-primary" onClick={openForm}>
            ➕ Add Banner
          </button>
        </div>
      </div>

      {listError && <p className="admin-error">{listError}</p>}

      {banners.length === 0 && !loading && (
        <div className="admin-empty">
          <span className="admin-empty-icon">💡</span>
          <p>
            अजून कस्टम बॅनर जोडलेला नाही. खाली डेमो बॅनर दिसत आहेत — तुम्ही त्यांना Edit
            करून सेव्ह करू शकता.
          </p>
        </div>
      )}

      <div className="admin-orders">
        {(banners.length > 0 ? banners : DEMO_BANNERS).map((item) => {
          const isDemo = Boolean(item.id?.startsWith("demo-"));
          return (
          <div className="admin-order-card admin-product-card" key={item.id}>
            <div className="admin-product-thumb admin-banner-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.text} />
            </div>
            <div className="admin-product-info">
              <p className="admin-banner-text">
                {isDemo && <span className="admin-demo-tag">डेमो</span>}
                {item.text}
              </p>
              {item.subtitle && (
                <p className="admin-banner-sub">{item.subtitle}</p>
              )}
            </div>
            <div className="admin-product-actions">
              <button
                type="button"
                className="btn btn-primary admin-product-edit"
                onClick={() => openEdit(item)}
              >
                ✏️ Edit
              </button>
              {!isDemo && (
                <button
                  type="button"
                  className="btn btn-outline admin-product-delete"
                  onClick={() => handleDelete(item)}
                >
                  🗑️ Delete
                </button>
              )}
            </div>
          </div>
          );
        })}
      </div>

      {formOpen && (
        <div className="admin-modal-overlay" onClick={closeForm}>
          <form
            className="admin-modal admin-product-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <div className="admin-product-modal-head">
              <h2>{editing ? "Edit Banner" : isDemoEdit ? "Edit Demo Banner" : "Add Banner"}</h2>
              <button
                type="button"
                className="admin-product-modal-close"
                onClick={closeForm}
                aria-label="बंद करा"
                disabled={saving || uploading}
              >
                ✕
              </button>
            </div>

            <div className="form-field">
              <label htmlFor="ab-image">Banner Image (background)</label>
              <input
                id="ab-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading || saving}
              />
              {uploading && <p className="admin-product-hint">इमेज अपलोड होत आहे...</p>}
              {imageUrl && !uploading && (
                <div className="admin-product-preview admin-banner-preview">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imageUrl} alt="Banner preview" />
                </div>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="ab-text">मुख्य मजकूर (मोठा मजकूर)</label>
              <textarea
                id="ab-text"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="उदा. श्री स्वामी समर्थ गौशाळा"
              />
              <p className="admin-product-hint">हा मजकूर बॅनरवर मोठ्या अक्षरांत दिसतो.</p>
            </div>

            <div className="form-field">
              <label htmlFor="ab-subtitle">उपशीर्षक (छोटा मजकूर)</label>
              <input
                id="ab-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="उदा. शुद्ध गोमय उत्पादने, दरवाजापर्यंत डिलिव्हरी"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ab-badge">बॅज (वरचा छोटा मजकूर)</label>
              <input
                id="ab-badge"
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="उदा. १००% शुद्ध"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ab-footer">तळटीप (खालचा छोटा मजकूर)</label>
              <input
                id="ab-footer"
                type="text"
                value={footer}
                onChange={(e) => setFooter(e.target.value)}
                placeholder="उदा. १ ऑक्टोबरपासून नवीन दर"
              />
            </div>

            {formError && <p className="admin-login-error">{formError}</p>}

            <div className="admin-modal-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving || uploading}
              >
                {saving
                  ? "सेव्ह होत आहे..."
                  : editing
                    ? "Update Banner"
                    : "Save Banner"}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={closeForm}
                disabled={saving || uploading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

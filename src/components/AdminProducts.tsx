"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  addStoredProduct,
  deleteStoredProduct,
  fetchStoredProducts,
  updateStoredProduct,
  uploadProductImage,
  type StoredProduct,
} from "@/lib/products";
import {
  addProductToCategory,
  fetchStoredCategories,
  type StoredCategory,
} from "@/lib/categories";
import { fetchHiddenDemos, hideDemo } from "@/lib/demoState";
import { formatINR } from "@/lib/utils";
import { CATEGORIES, PRODUCTS } from "@/data/site";

type SizeRow = { label: string; price: string };

const emptySizes = (): SizeRow[] => [{ label: "", price: "" }];

/** Default (demo) products shown when no custom product is added yet. */
const demoText = (p: { name: { mr: string; hi: string; en: string }; line2?: { mr: string; hi: string; en: string } }) => ({
  mr: `${p.name.mr}${p.line2 ? ` ${p.line2.mr}` : ""}`,
  hi: `${p.name.hi}${p.line2 ? ` ${p.line2.hi}` : ""}`,
  en: `${p.name.en}${p.line2 ? ` ${p.line2.en}` : ""}`,
});

const DEMO_PRODUCTS: StoredProduct[] = PRODUCTS.map((p) => ({
  id: `demo-${p.slug}`,
  slug: p.slug,
  name: demoText(p).mr,
  nameI18n: demoText(p),
  description: p.description.mr,
  descriptionI18n: { ...p.description },
  image: p.image,
  images: p.images && p.images.length > 0 ? p.images : [p.image],
  sizes: p.variants.map((v) => ({
    label:
      v.label ??
      (v.pieces ? `${v.pieces} पीस` : v.weightGrams ? `${v.weightGrams} ग्रॅम` : v.id),
    price: v.price,
  })),
}));

/** Default (demo) categories shown when no custom category is added yet. */
const DEMO_CATEGORIES: StoredCategory[] = CATEGORIES.map((c) => ({
  id: `demo-${c.slug}`,
  slug: c.slug,
  name: `${c.name.mr}${c.line2 ? ` ${c.line2.mr}` : ""}`,
  image: c.image,
  productSlugs:
    c.filter === "gowcha"
      ? PRODUCTS.filter((p) => p.groups.includes("gowcha")).map((p) => p.slug)
      : [c.filter.replace("item:", "")],
}));

export default function AdminProducts() {
  const [products, setProducts] = useState<StoredProduct[]>([]);
  const [hiddenDemos, setHiddenDemos] = useState<string[]>([]);
  const [categories, setCategories] = useState<StoredCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<StoredProduct | null>(null);
  const [editingDemoId, setEditingDemoId] = useState<string | null>(null);
  const [nameMr, setNameMr] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [descMr, setDescMr] = useState("");
  const [descHi, setDescHi] = useState("");
  const [descEn, setDescEn] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [sizes, setSizes] = useState<SizeRow[]>(emptySizes());
  const [piecePrice, setPiecePrice] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const loadProducts = async () => {
    setLoading(true);
    setListError("");
    try {
      const [data, cats, hidden] = await Promise.all([
        fetchStoredProducts(),
        fetchStoredCategories(),
        fetchHiddenDemos(),
      ]);
      setProducts(data);
      setHiddenDemos(hidden);
      setCategories([
        ...cats,
        ...DEMO_CATEGORIES.filter((c) => !hidden.includes(c.id ?? "")),
      ]);
    } catch (err) {
      console.error(err);
      setListError("उत्पादने लोड झाली नाहीत");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setNameMr("");
    setNameHi("");
    setNameEn("");
    setDescMr("");
    setDescHi("");
    setDescEn("");
    setCategorySlug("");
    setImages([]);
    setSizes(emptySizes());
    setPiecePrice("");
    setFormError("");
    setUploading(false);
    setSaving(false);
    setEditingDemoId(null);
  };

  const openForm = () => {
    resetForm();
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (item: StoredProduct) => {
    const isDemo = Boolean(item.id?.startsWith("demo-"));
    resetForm();
    setEditing(isDemo ? null : item);
    setEditingDemoId(isDemo ? item.id ?? null : null);
    setNameMr(item.nameI18n?.mr ?? item.name ?? "");
    setNameHi(item.nameI18n?.hi ?? "");
    setNameEn(item.nameI18n?.en ?? "");
    setDescMr(item.descriptionI18n?.mr ?? item.description ?? "");
    setDescHi(item.descriptionI18n?.hi ?? "");
    setDescEn(item.descriptionI18n?.en ?? "");
    setCategorySlug(item.categorySlug ?? "");
    setImages(
      Array.isArray(item.images) && item.images.length > 0
        ? [...new Set([item.image, ...item.images].filter(Boolean))]
        : item.image
          ? [item.image]
          : [],
    );
    setSizes(
      item.sizes && item.sizes.length > 0
        ? item.sizes.map((s) => ({ label: s.label, price: String(s.price) }))
        : emptySizes(),
    );
    setPiecePrice(
      typeof item.piecePrice === "number" && item.piecePrice > 0
        ? String(item.piecePrice)
        : "",
    );
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving || uploading) return;
    setFormOpen(false);
    setEditing(null);
    resetForm();
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;
    if (files.some((f) => !f.type.startsWith("image/"))) {
      setFormError("कृपया इमेज फाइल्स निवडा");
      return;
    }
    setFormError("");
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        uploaded.push(await uploadProductImage(file));
      }
      setImages((prev) => [...prev, ...uploaded]);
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

  const removeImage = (url: string) =>
    setImages((prev) => prev.filter((urlItem) => urlItem !== url));

  const updateSize = (index: number, field: keyof SizeRow, value: string) => {
    setSizes((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    );
  };

  const addSizeRow = () => setSizes((prev) => [...prev, { label: "", price: "" }]);

  const removeSizeRow = (index: number) =>
    setSizes((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError("");

    const cleanNameMr = nameMr.trim();
    const cleanNameHi = nameHi.trim();
    const cleanNameEn = nameEn.trim();
    const baseName = cleanNameMr || cleanNameHi || cleanNameEn;
    if (!baseName) {
      setFormError("उत्पादनाचे नाव टाका (मराठी, हिंदी किंवा इंग्रजी)");
      return;
    }
    const cleanDescMr = descMr.trim();
    const cleanDescHi = descHi.trim();
    const cleanDescEn = descEn.trim();
    const baseDescription = cleanDescMr || cleanDescHi || cleanDescEn;
    if (images.length === 0) {
      setFormError("उत्पादनाची कमीत कमी एक इमेज अपलोड करा");
      return;
    }
    const cleanSizes = sizes
      .map((row) => ({ label: row.label.trim(), price: Number(row.price) }))
      .filter((row) => row.label && Number.isFinite(row.price) && row.price >= 0);
    if (cleanSizes.length === 0) {
      setFormError("कमीत कमी एक साइज आणि त्याची किंमत टाका");
      return;
    }

    setSaving(true);
    try {
      // Show the exact text entered for each language. No auto translation.
      const nameI18n = {
        mr: cleanNameMr || baseName,
        hi: cleanNameHi || baseName,
        en: cleanNameEn || baseName,
      };
      const descriptionI18n = baseDescription
        ? {
            mr: cleanDescMr || baseDescription,
            hi: cleanDescHi || baseDescription,
            en: cleanDescEn || baseDescription,
          }
        : { mr: "", hi: "", en: "" };

      const parsedPiecePrice = Number(piecePrice);
      const cleanPiecePrice =
        piecePrice.trim() !== "" &&
        Number.isFinite(parsedPiecePrice) &&
        parsedPiecePrice > 0
          ? parsedPiecePrice
          : 0;

      const chosenCategory = categories.find((c) => c.slug === categorySlug);
      const payload = {
        name: baseName,
        description: baseDescription,
        nameI18n,
        descriptionI18n,
        image: images[0],
        images,
        sizes: cleanSizes,
        piecePrice: cleanPiecePrice,
        categorySlug: chosenCategory?.slug,
        categoryName: chosenCategory?.name,
      };
      let productSlug = editing?.slug ?? "";
      if (editing?.id) {
        await updateStoredProduct(editing.id, payload);
      } else {
        const created = await addStoredProduct(payload);
        productSlug = created.slug;
        if (editingDemoId) {
          await hideDemo(editingDemoId);
        }
      }
      if (
        chosenCategory?.id &&
        !chosenCategory.id.startsWith("demo-") &&
        productSlug
      ) {
        await addProductToCategory(chosenCategory.id, productSlug).catch((err) =>
          console.error(err),
        );
      }
      await loadProducts();
      setFormOpen(false);
      setEditing(null);
      resetForm();
    } catch (err) {
      console.error(err);
      setFormError("उत्पादन जोडले गेले नाही, पुन्हा प्रयत्न करा");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: StoredProduct) => {
    if (!item.id) return;
    if (!window.confirm(`"${item.name}" हे उत्पादन काढायचे आहे का?`)) return;
    try {
      if (item.id.startsWith("demo-")) {
        await hideDemo(item.id);
        setHiddenDemos((prev) => [...prev, item.id as string]);
      } else {
        await deleteStoredProduct(item.id);
        setProducts((prev) => prev.filter((p) => p.id !== item.id));
      }
    } catch (err) {
      console.error(err);
      setListError("उत्पादन काढले गेले नाही");
    }
  };

  const hidden = new Set(hiddenDemos);
  const allProducts = [
    ...products,
    ...DEMO_PRODUCTS.filter((d) => !hidden.has(d.id ?? "")),
  ];

  return (
    <>
      <div className="admin-main-head">
        <div>
          <h1 className="admin-main-title">उत्पादने</h1>
          <p className="admin-main-sub">नवीन उत्पादने जोडा आणि व्यवस्थापित करा</p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button className="btn btn-outline" onClick={loadProducts} disabled={loading}>
            {loading ? "Loading..." : "🔄 Refresh"}
          </button>
          <button className="btn btn-primary" onClick={openForm}>
            ➕ Add Product
          </button>
        </div>
      </div>

      {listError && <p className="admin-error">{listError}</p>}

      {allProducts.length === 0 && !loading && (
        <div className="admin-empty">
          <span className="admin-empty-icon">💡</span>
          <p>कोणतेही उत्पादन नाही. ➕ Add Product वर क्लिक करून नवीन उत्पादन जोडा.</p>
        </div>
      )}

      <div className="admin-orders">
        {allProducts.map((item) => {
          const isDemo = Boolean(item.id?.startsWith("demo-"));
          return (
          <div className="admin-order-card admin-product-card" key={item.id ?? item.slug}>
            <div className="admin-product-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} />
            </div>
            <div className="admin-product-info">
              <h3 className="admin-product-name">
                {isDemo && <span className="admin-demo-tag">डेमो</span>}
                {item.name}
              </h3>
              {item.description && (
                <p className="admin-product-desc">{item.description}</p>
              )}
              {item.categoryName && (
                <p className="admin-product-hint">श्रेणी: {item.categoryName}</p>
              )}
              {item.images && item.images.length > 1 && (
                <p className="admin-product-hint">
                  {item.images.length} इमेज
                </p>
              )}
              {typeof item.piecePrice === "number" && item.piecePrice > 0 && (
                <p className="admin-product-hint">
                  प्रति नग किंमत: ₹{formatINR(item.piecePrice)}
                </p>
              )}
              <div className="admin-product-sizes">
                {(item.sizes ?? []).map((size, i) => (
                  <span className="admin-product-size" key={`${size.label}-${i}`}>
                    {size.label} – ₹{formatINR(size.price)}
                  </span>
                ))}
              </div>
            </div>
            <div className="admin-product-actions">
              <button
                type="button"
                className="btn btn-primary admin-product-edit"
                onClick={() => openEdit(item)}
              >
                ✏️ Edit
              </button>
              <button
                type="button"
                className="btn btn-outline admin-product-delete"
                onClick={() => handleDelete(item)}
              >
                🗑️ Delete
              </button>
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
              <h2>{editing ? "Edit Product" : "Add Product"}</h2>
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
              <label htmlFor="ap-name-mr">Product Name (Marathi)</label>
              <input
                id="ap-name-mr"
                type="text"
                value={nameMr}
                onChange={(e) => setNameMr(e.target.value)}
                placeholder="उदा. शुद्ध देशी तूप"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ap-name-hi">Product Name (Hindi)</label>
              <input
                id="ap-name-hi"
                type="text"
                value={nameHi}
                onChange={(e) => setNameHi(e.target.value)}
                placeholder="उदा. शुद्ध देशी घी"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ap-name-en">Product Name (English)</label>
              <input
                id="ap-name-en"
                type="text"
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Pure Desi Ghee"
              />
              <p className="admin-product-hint">
                साइटवर भाषा बदलल्यावर त्याच भाषेतील मजकूर दिसेल. जो मजकूर इथे लिहाल तोच दिसेल.
              </p>
            </div>

            <div className="form-field">
              <label htmlFor="ap-desc-mr">Description (Marathi)</label>
              <textarea
                id="ap-desc-mr"
                rows={3}
                value={descMr}
                onChange={(e) => setDescMr(e.target.value)}
                placeholder="उत्पादनाची माहिती मराठीत लिहा"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ap-desc-hi">Description (Hindi)</label>
              <textarea
                id="ap-desc-hi"
                rows={3}
                value={descHi}
                onChange={(e) => setDescHi(e.target.value)}
                placeholder="उत्पादन की जानकारी हिंदी में लिखें"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ap-desc-en">Description (English)</label>
              <textarea
                id="ap-desc-en"
                rows={3}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                placeholder="Write product details in English"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ap-category">Choose Category</label>
              <select
                id="ap-category"
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
              >
                <option value="">— श्रेणी निवडा (ऐच्छिक) —</option>
                {categories.map((cat) => (
                  <option key={cat.id ?? cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <p className="admin-product-hint">
                  आधी श्रेणी जोडा, मग उत्पादन त्या श्रेणीत दिसेल.
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="ap-image">Product Images (multiple)</label>
              <input
                id="ap-image"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                disabled={uploading || saving}
              />
              <p className="admin-product-hint">
                एक किंवा अनेक इमेज निवडा. पहिली इमेज मुख्य इमेज असेल.
              </p>
              {uploading && <p className="admin-product-hint">इमेज अपलोड होत आहे...</p>}
              {images.length > 0 && !uploading && (
                <div className="admin-image-grid">
                  {images.map((url, index) => (
                    <div className="admin-image-tile" key={`${url}-${index}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt={`Product image ${index + 1}`} />
                      {index === 0 && (
                        <span className="admin-image-main-tag">मुख्य</span>
                      )}
                      <button
                        type="button"
                        className="admin-image-remove"
                        onClick={() => removeImage(url)}
                        aria-label={`इमेज ${index + 1} काढा`}
                        disabled={saving}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="ap-piece-price">Per Piece Price (प्रति नग किंमत)</label>
              <input
                id="ap-piece-price"
                type="number"
                min="0"
                step="any"
                value={piecePrice}
                onChange={(e) => setPiecePrice(e.target.value)}
                placeholder="₹ १ पीस किंमत"
              />
              <p className="admin-product-hint">
                ही मुख्य प्रति नग किंमत प्रोडक्ट कार्डवर दिसेल. वेगवेगळ्या साइझच्या किंमती खाली टाका; साइझ निवडल्यावर ती किंमत दिसेल.
              </p>
            </div>

            <div className="form-field">
              <label>Sizes &amp; Price</label>
              <div className="admin-size-list">
                {sizes.map((row, index) => (
                  <div className="admin-size-row" key={index}>
                    <input
                      type="text"
                      value={row.label}
                      onChange={(e) => updateSize(index, "label", e.target.value)}
                      placeholder="साइज (उदा. ५०० ग्रॅम / १ पीस)"
                      aria-label={`साइज ${index + 1}`}
                    />
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={row.price}
                      onChange={(e) => updateSize(index, "price", e.target.value)}
                      placeholder="₹ किंमत"
                      aria-label={`किंमत ${index + 1}`}
                    />
                    <button
                      type="button"
                      className="admin-size-remove"
                      onClick={() => removeSizeRow(index)}
                      aria-label={`साइज ${index + 1} काढा`}
                      disabled={sizes.length === 1}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-outline admin-size-add" onClick={addSizeRow}>
                ➕ Add Size
              </button>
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
                    ? "Update Product"
                    : "Save Product"}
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

"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import {
  addStoredCategory,
  deleteStoredCategory,
  fetchStoredCategories,
  updateStoredCategory,
  type StoredCategory,
} from "@/lib/categories";
import { fetchStoredProducts, storedToProduct, uploadProductImage } from "@/lib/products";
import { fetchHiddenDemos, hideDemo } from "@/lib/demoState";
import { CATEGORIES, PRODUCTS } from "@/data/site";
import { translateTexts } from "@/lib/translate";

type ProductOption = { slug: string; name: string; image: string };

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

export default function AdminCategories() {
  const [categories, setCategories] = useState<StoredCategory[]>([]);
  const [hiddenDemos, setHiddenDemos] = useState<string[]>([]);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<StoredCategory | null>(null);
  const [editingDemoId, setEditingDemoId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [productSearch, setProductSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const loadAll = async () => {
    setLoading(true);
    setListError("");
    try {
      const [cats, stored, hidden] = await Promise.all([
        fetchStoredCategories(),
        fetchStoredProducts(),
        fetchHiddenDemos(),
      ]);
      setHiddenDemos(hidden);
      setCategories([
        ...cats,
        ...DEMO_CATEGORIES.filter((c) => !hidden.includes(c.id ?? "")),
      ]);
      const storedOptions: ProductOption[] = stored
        .map(storedToProduct)
        .filter((p): p is NonNullable<typeof p> => p !== null)
        .map((p) => ({ slug: p.slug, name: p.name.mr, image: p.image }));
      const staticOptions: ProductOption[] = PRODUCTS.filter(
        (p) => !hidden.includes(`demo-${p.slug}`),
      ).map((p) => ({
        slug: p.slug,
        name: `${p.name.mr}${p.line2 ? ` ${p.line2.mr}` : ""}`,
        image: p.image,
      }));
      setProductOptions([...storedOptions, ...staticOptions]);
    } catch (err) {
      console.error(err);
      setListError("श्रेणी लोड झाल्या नाहीत");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const resetForm = () => {
    setName("");
    setImageUrl("");
    setSelectedSlugs([]);
    setProductSearch("");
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

  const openEdit = (item: StoredCategory) => {
    const isDemo = Boolean(item.id?.startsWith("demo-"));
    resetForm();
    setEditing(isDemo ? null : item);
    setEditingDemoId(isDemo ? item.id ?? null : null);
    setName(item.name ?? "");
    setImageUrl(item.image ?? "");
    setSelectedSlugs([...(item.productSlugs ?? [])]);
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

  const filteredOptions = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return productOptions;
    return productOptions.filter((p) => p.name.toLowerCase().includes(q));
  }, [productOptions, productSearch]);

  const toggleSlug = (slug: string) =>
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError("");
    if (!name.trim()) {
      setFormError("श्रेणीचे नाव टाका");
      return;
    }
    if (!imageUrl) {
      setFormError("श्रेणीची इमेज अपलोड करा");
      return;
    }
    setSaving(true);
    try {
      const cleanName = name.trim();
      const translated = await translateTexts([cleanName]);
      const payload = {
        name: cleanName,
        nameI18n: translated[0] ?? {},
        image: imageUrl,
        productSlugs: selectedSlugs,
      };
      if (editing?.id) {
        await updateStoredCategory(editing.id, payload);
      } else {
        await addStoredCategory(payload);
        if (editingDemoId) {
          await hideDemo(editingDemoId);
        }
      }
      await loadAll();
      setFormOpen(false);
      setEditing(null);
      resetForm();
    } catch (err) {
      console.error(err);
      setFormError("श्रेणी जोडली गेली नाही, पुन्हा प्रयत्न करा");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: StoredCategory) => {
    if (!item.id) return;
    if (!window.confirm(`"${item.name}" श्रेणी काढायची आहे का?`)) return;
    try {
      if (item.id.startsWith("demo-")) {
        await hideDemo(item.id);
        setHiddenDemos((prev) => [...prev, item.id as string]);
      } else {
        await deleteStoredCategory(item.id);
        setCategories((prev) => prev.filter((c) => c.id !== item.id));
      }
    } catch (err) {
      console.error(err);
      setListError("श्रेणी काढली गेली नाही");
    }
  };

  const hidden = new Set(hiddenDemos);
  const allCategories = [
    ...categories,
    ...DEMO_CATEGORIES.filter((d) => !hidden.has(d.id ?? "")),
  ];

  const productNameBySlug = (slug: string) =>
    productOptions.find((p) => p.slug === slug)?.name ?? slug;

  return (
    <>
      <div className="admin-main-head">
        <div>
          <h1 className="admin-main-title">श्रेणी</h1>
          <p className="admin-main-sub">
            नवीन श्रेणी जोडा आणि त्यात उत्पादने निवडा
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button className="btn btn-outline" onClick={loadAll} disabled={loading}>
            {loading ? "Loading..." : "🔄 Refresh"}
          </button>
          <button className="btn btn-primary" onClick={openForm}>
            ➕ Add Category
          </button>
        </div>
      </div>

      {listError && <p className="admin-error">{listError}</p>}

      {allCategories.length === 0 && !loading && (
        <div className="admin-empty">
          <span className="admin-empty-icon">💡</span>
          <p>कोणतीही श्रेणी नाही. ➕ Add Category वर क्लिक करून नवीन श्रेणी जोडा.</p>
        </div>
      )}

      <div className="admin-orders">
        {allCategories.map((cat) => {
          const isDemo = Boolean(cat.id?.startsWith("demo-"));
          return (
          <div
            className="admin-order-card admin-product-card"
            key={cat.id ?? cat.slug}
          >
            <div className="admin-product-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.image} alt={cat.name} />
            </div>
            <div className="admin-product-info">
              <h3 className="admin-product-name">
                {isDemo && <span className="admin-demo-tag">डेमो</span>}
                {cat.name}
              </h3>
              <div className="admin-product-sizes">
                {cat.productSlugs.length === 0 ? (
                  <span className="admin-product-hint">कोणतेही उत्पादन निवडलेले नाही</span>
                ) : (
                  cat.productSlugs.map((slug) => (
                    <span className="admin-product-size" key={slug}>
                      {productNameBySlug(slug)}
                    </span>
                  ))
                )}
              </div>
            </div>
            <div className="admin-product-actions">
              <button
                type="button"
                className="btn btn-primary admin-product-edit"
                onClick={() => openEdit(cat)}
              >
                ✏️ Edit
              </button>
              <button
                type="button"
                className="btn btn-outline admin-product-delete"
                onClick={() => handleDelete(cat)}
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
              <h2>{editing ? "Edit Category" : "Add Category"}</h2>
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
              <label htmlFor="ac-name">Category Name</label>
              <input
                id="ac-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="उदा. नवीन श्रेणी"
              />
            </div>

            <div className="form-field">
              <label htmlFor="ac-image">Category Image</label>
              <input
                id="ac-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading || saving}
              />
              {uploading && <p className="admin-product-hint">इमेज अपलोड होत आहे...</p>}
              {imageUrl && !uploading && (
                <div className="admin-product-preview">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imageUrl} alt="Category preview" />
                </div>
              )}
            </div>

            <div className="form-field">
              <label>Select Products</label>
              {selectedSlugs.length > 0 && (
                <div className="admin-selected-products">
                  {selectedSlugs.map((slug) => (
                    <span className="admin-product-size" key={slug}>
                      {productNameBySlug(slug)}
                      <button
                        type="button"
                        className="admin-chip-remove"
                        onClick={() => toggleSlug(slug)}
                        aria-label={`${productNameBySlug(slug)} काढा`}
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <input
                type="search"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="🔍 उत्पादन शोधा..."
                aria-label="उत्पादन शोधा"
              />
              <div className="admin-product-picker">
                {filteredOptions.length === 0 && (
                  <p className="admin-product-hint">कोणतेही उत्पादन सापडले नाही</p>
                )}
                {filteredOptions.map((p) => {
                  const selected = selectedSlugs.includes(p.slug);
                  return (
                    <button
                      type="button"
                      key={p.slug}
                      className={`admin-picker-item${selected ? " is-selected" : ""}`}
                      onClick={() => toggleSlug(p.slug)}
                      aria-pressed={selected}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt="" />
                      <span>{p.name}</span>
                      <span className="admin-picker-check">{selected ? "✓" : "+"}</span>
                    </button>
                  );
                })}
              </div>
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
                    ? "Update Category"
                    : "Save Category"}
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

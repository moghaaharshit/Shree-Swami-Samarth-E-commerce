"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  DEFAULT_SETTINGS,
  fetchSiteSettings,
  saveSiteSettings,
  type SiteSettings,
} from "@/lib/settings";
import { translateTexts } from "@/lib/translate";
import { uploadProductImage } from "@/lib/products";

type GeneralForm = {
  logoUrl: string;
  name: string;
  nameEn: string;
  tagline: string;
  description: string;
  phones: string;
  whatsapp: string;
  email: string;
  address: string;
  mapsUrl: string;
};

const toForm = (s: SiteSettings): GeneralForm => ({
  logoUrl: s.logoUrl || DEFAULT_SETTINGS.logoUrl,
  name: s.name,
  nameEn: s.nameEn,
  tagline: s.tagline,
  description: s.description,
  phones: s.phones.join(", "),
  whatsapp: s.whatsapp,
  email: s.email,
  address: s.addressLines.join("\n"),
  mapsUrl: s.mapsUrl,
});

const fromForm = (f: GeneralForm): SiteSettings => ({
  logoUrl: f.logoUrl.trim() || DEFAULT_SETTINGS.logoUrl,
  name: f.name.trim(),
  nameEn: f.nameEn.trim(),
  tagline: f.tagline.trim(),
  description: f.description.trim(),
  phones: f.phones
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean),
  whatsapp: f.whatsapp.trim(),
  email: f.email.trim(),
  addressLines: f.address
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean),
  mapsUrl: f.mapsUrl.trim(),
});

export default function AdminGeneral({
  onSaved,
}: {
  onSaved?: (site: SiteSettings) => void;
}) {
  const [form, setForm] = useState<GeneralForm>(toForm(DEFAULT_SETTINGS));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then((s) => {
        if (active) setForm(toForm(s));
      })
      .catch((err) => {
        console.error(err);
        if (active) setError("माहिती लोड झाली नाही");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const update = (field: keyof GeneralForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("कृपया इमेज फाइल निवडा");
      return;
    }
    setError("");
    setSuccess("");
    setUploading(true);
    try {
      const url = await uploadProductImage(file);
      update("logoUrl", url);
    } catch (err) {
      console.error(err);
      setError(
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
    setError("");
    setSuccess("");
    if (!form.name.trim()) {
      setError("वेबसाइटचे नाव टाका");
      return;
    }
    setSaving(true);
    try {
      const next = fromForm(form);
      const texts = [
        next.name,
        ...(next.description ? [next.description] : []),
      ];
      const translated = await translateTexts(texts);
      const payload: SiteSettings = {
        ...next,
        nameI18n: translated[0] ?? {},
        descriptionI18n: next.description ? translated[1] ?? {} : {},
      };
      await saveSiteSettings(payload);
      setSuccess("माहिती सेव्ह झाली");
      onSaved?.(payload);
    } catch (err) {
      console.error(err);
      setError("माहिती सेव्ह झाली नाही, पुन्हा प्रयत्न करा");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="admin-main-head">
        <div>
          <h1 className="admin-main-title">General</h1>
          <p className="admin-main-sub">
            वेबसाइटचे नाव आणि संपर्क माहिती बदला
          </p>
        </div>
      </div>

      {loading ? (
        <p>लोड होत आहे...</p>
      ) : (
        <form className="admin-general-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="ag-logo">Website Logo</label>
            <div className="admin-product-preview">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.logoUrl || DEFAULT_SETTINGS.logoUrl}
                alt="Website logo preview"
              />
            </div>
            <input
              id="ag-logo"
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              disabled={uploading || saving}
            />
            <p className="admin-product-hint">
              नवीन लोगो अपलोड करा. हा लोगो वेबसाइट हेडर, फुटर व अॅडमिन पॅनेलमध्ये दिसेल.
            </p>
            {uploading && (
              <p className="admin-product-hint">इमेज अपलोड होत आहे...</p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="ag-name">Website Name</label>
            <input
              id="ag-name"
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="उदा. श्री स्वामी समर्थ गौशाळा"
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-name-en">Website Name (English)</label>
            <input
              id="ag-name-en"
              type="text"
              value={form.nameEn}
              onChange={(e) => update("nameEn", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-tagline">Tagline</label>
            <input
              id="ag-tagline"
              type="text"
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-desc">Description</label>
            <textarea
              id="ag-desc"
              rows={3}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-phones">Phone Numbers (comma से अलग)</label>
            <input
              id="ag-phones"
              type="text"
              value={form.phones}
              onChange={(e) => update("phones", e.target.value)}
              placeholder="9518728249, 7448283095"
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-whatsapp">WhatsApp Number (देश कोड सह)</label>
            <input
              id="ag-whatsapp"
              type="text"
              value={form.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
              placeholder="919518728249"
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-email">Email</label>
            <input
              id="ag-email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="info@example.com"
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-address">Address (प्रत्येक ओळीवर एक)</label>
            <textarea
              id="ag-address"
              rows={3}
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="ag-maps">Google Maps Link</label>
            <input
              id="ag-maps"
              type="url"
              value={form.mapsUrl}
              onChange={(e) => update("mapsUrl", e.target.value)}
            />
          </div>

          {error && <p className="admin-login-error">{error}</p>}
          {success && <p className="admin-success">{success}</p>}

          <div className="admin-modal-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving || uploading}
            >
              {saving ? "सेव्ह होत आहे..." : "Save Changes"}
            </button>
          </div>
        </form>
      )}
    </>
  );
}

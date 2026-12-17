import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Product, Variant } from "@/data/site";
import { formatINR } from "@/lib/utils";
import { applyPreferredTerms } from "@/lib/translate";
import type { SiteSettings } from "@/lib/settings";

/** Fill {0}, {1}, ... placeholders in a template string. */
export function fill(
  template: string,
  ...values: Array<string | number>
): string {
  return template.replace(/\{(\d+)\}/g, (match, index: string) => {
    const value = values[Number(index)];
    return value === undefined ? match : String(value);
  });
}

/** Display name with its optional second line. */
export function productName(product: Product, locale: Locale): string {
  const name = product.name[locale];
  const line2 = product.line2?.[locale];
  return line2 ? `${name} ${line2}` : name;
}

/** Human label for a variant, e.g. "50 पीस पॅक (₹75)". */
export function variantLabel(
  variant: Variant,
  locale: Locale,
  t: Dictionary,
): string {
  const price = `₹${formatINR(variant.price)}`;
  if (typeof variant.weightGrams === "number") {
    return `${variant.weightGrams} ${t.units.gram} (${price})`;
  }
  const pieces = variant.pieces ?? 1;
  const pack = variant.pack ?? "pack";
  return fill(t.variant[pack], pieces, price);
}

/** Website/brand name from admin settings, in the active language. */
export function siteBrandName(
  site: Pick<SiteSettings, "name" | "nameEn" | "nameI18n">,
  locale: Locale,
  fallbackLegal: string,
): string {
  if (locale === "mr") return site.name;
  if (locale === "en") {
    return site.nameI18n?.en?.trim() || site.nameEn || fallbackLegal;
  }
  return site.nameI18n?.hi?.trim() || fallbackLegal;
}

/** Website description from admin settings, in the active language. */
export function siteDescription(
  site: Pick<SiteSettings, "description" | "descriptionI18n">,
  locale: Locale,
  fallback: string,
): string {
  if (locale === "mr") return site.description;
  return applyPreferredTerms(
    site.descriptionI18n?.[locale]?.trim() || fallback,
    locale,
  );
}

/** Category name from admin, in the active language. */
export function customCategoryName(
  category: { name: string; nameI18n?: Partial<Record<Locale, string>> },
  locale: Locale,
): string {
  return applyPreferredTerms(
    category.nameI18n?.[locale]?.trim() || category.name,
    locale,
  );
}

/** Custom variant label from admin products, in the active language. */
export function customVariantLabel(
  variant: Variant,
  locale: Locale,
): string | undefined {
  const text = variant.labelI18n?.[locale] || variant.label;
  return text && text.trim() ? text : undefined;
}

/** Unit price line, e.g. "₹1.50 प्रति नग". */
export function unitPriceLabel(product: Product, t: Dictionary): string {
  return `₹${formatINR(product.unitPrice)} ${t.units[product.unitKey]}`;
}

/** Pick the main group shown as a badge on cards and detail pages. */
export function productGroupKey(
  product: Product,
): "gomay" | "ghee" | "puja" {
  if (product.groups.includes("ghee")) return "ghee";
  if (product.groups.includes("puja")) return "puja";
  return "gomay";
}

export function productGroupLabel(product: Product, t: Dictionary): string {
  return t.products.groupLabels[productGroupKey(product)];
}

/** WhatsApp deep link with a prefilled message. */
export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Normalize an Indian mobile number to 10 digits, or return "" when invalid. */
export function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  let local = digits;
  if (local.length === 12 && local.startsWith("91")) local = local.slice(2);
  else if (local.length === 11 && local.startsWith("0")) local = local.slice(1);
  if (local.length === 10 && /^[6-9]/.test(local)) return local;
  return "";
}

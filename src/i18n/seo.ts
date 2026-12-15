import type { Metadata } from "next";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import { SITE_URL } from "@/lib/constants";

/** Page path without the locale prefix, e.g. "" or "/products/ghee". */
export type PagePath = "" | "/checkout" | `/products/${string}`;

/** Canonical path for one locale, e.g. "/hi/products/ghee". */
export function canonicalPath(locale: Locale, path: PagePath): string {
  return `/${locale}${path}`;
}

/** Absolute URL for one locale and page path. */
export function absoluteUrl(locale: Locale, path: PagePath): string {
  return `${SITE_URL}${canonicalPath(locale, path)}`;
}

/** hreflang map used by canonical metadata for every page. */
export function languageAlternates(path: PagePath): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[LOCALE_META[locale].hreflang] = canonicalPath(locale, path);
  }
  languages["x-default"] = canonicalPath("mr", path);
  return languages;
}

/** Shared canonical + hreflang block. */
export function alternatesFor(locale: Locale, path: PagePath) {
  return {
    canonical: canonicalPath(locale, path),
    languages: languageAlternates(path),
  };
}

/** Shared Open Graph + Twitter block in the current language. */
export function socialFor({
  locale,
  path,
  title,
  description,
  imageAlt,
  siteName,
  type = "website",
}: {
  locale: Locale;
  path: PagePath;
  title: string;
  description: string;
  imageAlt: string;
  siteName?: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  const url = absoluteUrl(locale, path);
  return {
    openGraph: {
      type,
      locale: LOCALE_META[locale].ogLocale,
      url,
      siteName,
      title,
      description,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/twitter-image.jpg", alt: imageAlt }],
    },
  };
}

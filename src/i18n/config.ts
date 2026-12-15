export const LOCALES = ["mr", "hi", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "mr";

export const LOCALE_META: Record<
  Locale,
  {
    label: string;
    short: string;
    htmlLang: string;
    ogLocale: string;
    hreflang: string;
    intl: string;
  }
> = {
  mr: {
    label: "मराठी",
    short: "मराठी",
    htmlLang: "mr",
    ogLocale: "mr_IN",
    hreflang: "mr-IN",
    intl: "mr-IN",
  },
  hi: {
    label: "हिंदी",
    short: "हिंदी",
    htmlLang: "hi",
    ogLocale: "hi_IN",
    hreflang: "hi-IN",
    intl: "hi-IN",
  },
  en: {
    label: "English",
    short: "EN",
    htmlLang: "en",
    ogLocale: "en_IN",
    hreflang: "en-IN",
    intl: "en-IN",
  },
};

export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Read one locale from a localized value, with Marathi as the fallback. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value[DEFAULT_LOCALE];
}

/** Build a site path that starts with the locale: localePath("hi", "/products/x"). */
export function localePath(locale: Locale, path = ""): string {
  const clean = path && !path.startsWith("/") ? `/${path}` : path;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

/** Keep the same page while changing the language prefix. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && isLocale(parts[1])) {
    parts[1] = locale;
    return parts.join("/") || `/${locale}`;
  }
  return localePath(locale, pathname === "/" ? "" : pathname);
}

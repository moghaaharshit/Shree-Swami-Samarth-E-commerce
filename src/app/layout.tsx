import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource/mukta/devanagari-400.css";
import "@fontsource/mukta/devanagari-500.css";
import "@fontsource/mukta/devanagari-600.css";
import "@fontsource/mukta/devanagari-700.css";
import "@fontsource/mukta/devanagari-800.css";
import "@fontsource/mukta/latin-400.css";
import "@fontsource/mukta/latin-600.css";
import "@fontsource/mukta/latin-700.css";
import "@fontsource/rozha-one/devanagari-400.css";
import "@fontsource/rozha-one/latin-400.css";
import "lenis/dist/lenis.css";
import "./globals.css";

import { SITE, SITE_URL } from "@/data/site";
import { SEO_KEYWORDS } from "@/lib/constants";
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import GlobalLoader from "@/components/GlobalLoader";

const defaultTitle =
  "Shree Swami Samarth Gaushala – श्री स्वामी समर्थ गौशाळा, लावणगेरे सातारा | गोवऱ्या, गावठी शेणी, शुद्ध तूप व कपूर ऑनलाइन";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE.nameEn}`,
  },
  description: SITE.description,
  applicationName: SITE.nameEn,
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE.nameEn, url: SITE_URL }],
  creator: SITE.nameEn,
  publisher: SITE.nameEn,
  category: "shopping",
  alternates: {
    canonical: "/",
    languages: {
      "mr-IN": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "mr_IN",
    url: SITE_URL,
    siteName: SITE.nameEn,
    title: defaultTitle,
    description: SITE.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "श्री स्वामी समर्थ गौशाळा – शुद्ध, नैसर्गिक व सात्विक गोमय व गौउत्पादने",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE.description,
    images: [
      {
        url: "/twitter-image.jpg",
        alt: "श्री स्वामी समर्थ गौशाळा – शुद्ध गोमय व गौउत्पादने, लावणगेरे, सातारा",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-144.png", sizes: "144x144", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "लावणगेरे, सातारा, महाराष्ट्र",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6b1010",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mr">
      <body>
        <noscript>
          <style>{"[data-reveal],.hero-title,.hero-subtitle,.hero-badge,.hero-footer{opacity:1 !important;transform:none !important;}"}</style>
        </noscript>
        <ScrollToTop />
        <SmoothScroll />
        <GlobalLoader />
        {children}
      </body>
    </html>
  );
}

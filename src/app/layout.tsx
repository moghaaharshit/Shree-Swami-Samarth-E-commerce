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
import ScrollToTop from "@/components/ScrollToTop";
import SmoothScroll from "@/components/SmoothScroll";
import GlobalLoader from "@/components/GlobalLoader";

const defaultTitle =
  "श्री स्वामी समर्थ गौशाळा | शुद्ध गोमय व गौउत्पादने – लावणगेरे, सातारा";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.legalName,
  keywords: [
    "श्री स्वामी समर्थ गौशाळा",
    "गौशाळा लावणगेरे सातारा",
    "गोमय उत्पादने",
    "गोमय उत्पादने सातारा",
    "शुद्ध देशी गायीचे तूप",
    "गायीचे तूप",
    "गोव्च्या",
    "गोव्च्या उपल्या",
    "गवती शेणी",
    "भाकरी शेणी",
    "भीमसेनी कपूर",
    "अखंड तांदूळ",
    "हवन कुंड समिधा",
    "हवन समिधा",
    "विम्किटे",
    "गोमाता आधारित उत्पादने",
    "धार्मिक साहित्य",
    "पूजा साहित्य ऑनलाइन",
    "Shree Swami Samarth Gaushala",
    "Lavangaon Satara gaushala",
    "cow dung cakes online India",
    "desi cow ghee Maharashtra",
    "havan samagri online",
  ],
  authors: [{ name: SITE.legalName, url: SITE_URL }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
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
    siteName: SITE.legalName,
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
      { url: "/icon.png", sizes: "160x160", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon.png",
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

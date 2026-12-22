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
    ...SITE.alternateNames,
    "गौशाळा लावणगेरे सातारा",
    "गौशाला लावणगेरे सातारा",
    "गौशाळा सातारा",
    "गौशाला सातारा",
    "लावणगेरे गौशाळा",
    "Lavangaon Satara gaushala",
    "gaushala in Satara",
    "gaushala Maharashtra",
    "gau seva",
    "swami samarth",
    "गोमय उत्पादने",
    "गोमय उत्पादने सातारा",
    "गोमय उत्पादने ऑनलाइन",
    "गायीच्या गोवऱ्या",
    "गोवऱ्या",
    "गोवऱ्या ऑनलाइन",
    "गोवरी",
    "गोल गोवऱ्या",
    "चौकोनी गोवऱ्या",
    "आयताकृती गोवऱ्या",
    "उपले",
    "गायीचे उपले",
    "गोमय उपले",
    "गोबर के उपले",
    "गाय के उपले",
    "शेणी",
    "गावठी शेणी",
    "भाकरी शेणी",
    "श्मशानभूमी शेणी",
    "गोमय चप्पल",
    "औषधी गोमय चप्पल",
    "शुद्ध देशी गायीचे तूप",
    "गायीचे तूप",
    "देशी तूप",
    "तूप",
    "गाय का घी",
    "देसी घी",
    "शुद्ध घी",
    "भीमसेनी कपूर",
    "कपूर",
    "कपूर ऑनलाइन",
    "अखंड तांदूळ",
    "तांदूळ",
    "अखंड चावल",
    "चावल",
    "हवन कुंड समिधा",
    "हवन समिधा",
    "हवन सामग्री",
    "समिधा",
    "पूजा सामग्री",
    "पूजा साहित्य ऑनलाइन",
    "धार्मिक साहित्य",
    "गोमाता आधारित उत्पादने",
    "विम्किटे",
    "cow dung cakes",
    "cow dung cakes online India",
    "cow dung cakes online",
    "gobar uple online",
    "gowri online",
    "gavthi sheni",
    "gomay chappal",
    "herbal chappal",
    "desi cow ghee",
    "desi cow ghee Maharashtra",
    "pure ghee online",
    "bhimseni camphor",
    "bhimseni kapur",
    "akhand rice",
    "akhand chawal",
    "havan samagri",
    "havan samagri online",
    "havan samidhi",
    "puja samagri online",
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

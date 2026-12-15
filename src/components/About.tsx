"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import {
  ArrowRightIcon,
  CartIcon,
  CowIcon,
  LeafIcon,
  PhoneIcon,
  SparkIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Mandala } from "@/components/Ornaments";
import { ABOUT_FEATURES, SITE } from "@/data/site";
import { scrollToId } from "@/lib/utils";

const FEATURE_ICONS = [LeafIcon, CowIcon, SparkIcon, StarIcon];

const WHATSAPP_INFO_LINK = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
)}`;

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-card">
          <div
            className="about-image-wrap"
            data-reveal="left"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            <Image
              src="/images/about-cows.webp"
              alt="श्री स्वामी समर्थ गौशाळेतील देशी गाय आणि तिचे वासरू हिरव्या कुरणात"
              fill
              sizes="(max-width: 900px) 92vw, 360px"
              className="about-img"
            />
            <span className="about-image-caption">
              <CowIcon /> गौशाळा, लावणगेरे, सातारा
            </span>
          </div>

          <div
            className="about-copy"
            data-reveal
            style={{ "--d": "120ms" } as CSSProperties}
          >
            <h2 id="about-title" className="about-title">
              आमच्याबद्दल
            </h2>
            <p>
              श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – येथे गोमाता आधारित
              शुद्ध, नैसर्गिक व सात्विक उत्पादने तयार केली जातात. आमची सर्व
              उत्पादने धार्मिक, गृहस्थी व पारंपरिक उपयोगासाठी उपयुक्त आहेत.
            </p>
            <button
              type="button"
              className="btn btn-primary about-btn"
              onClick={() => scrollToId("faq")}
            >
              अधिक जाणून घ्या
              <ArrowRightIcon />
            </button>
          </div>

          <div
            className="about-features"
            data-reveal
            style={{ "--d": "220ms" } as CSSProperties}
          >
            <h3>आमची वैशिष्ट्ये</h3>
            <ul>
              {ABOUT_FEATURES.map((feature, i) => {
                const Icon = FEATURE_ICONS[i] ?? LeafIcon;
                return (
                  <li key={feature}>
                    <span className="feature-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span>{feature}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="order-cta" data-reveal>
          <Mandala className="cta-mandala cta-mandala-left" />
          <Mandala className="cta-mandala cta-mandala-right" />

          <div className="order-cta-content">
            <h2>
              <CartIcon />
              <span>आजच ऑर्डर करा!</span>
            </h2>
            <p>शुद्ध व सात्विक गोमय उत्पादने आपल्या घरी मागवा.</p>
          </div>

          <div className="order-cta-actions">
            <a
              className="btn btn-gold"
              href={`tel:+91${SITE.phones[0]}`}
              aria-label={`फोन करा ${SITE.phones[0]}`}
            >
              <PhoneIcon />
              <span>फोन करा</span>
            </a>
            <a
              className="btn btn-whatsapp"
              href={WHATSAPP_INFO_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>WhatsApp वर ऑर्डर करा</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

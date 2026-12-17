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
import { scrollToId } from "@/lib/utils";
import { useStore } from "@/components/StoreProvider";
import { siteBrandName } from "@/i18n/format";

const FEATURE_ICONS = [LeafIcon, CowIcon, SparkIcon, StarIcon];

export default function About() {
  const { site, t, lang } = useStore();
  const brandName = siteBrandName(site, lang, t.brand.legal);
  const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    t.about.whatsappMsg.replace("{0}", brandName),
  )}`;
  const customPlace = site.addressLines.slice(1).filter(Boolean).join(", ");
  const placeLabel =
    lang === "mr" ? customPlace || site.name : t.brand.sub;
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
              alt={t.about.imageAlt}
              fill
              sizes="(max-width: 900px) 92vw, 360px"
              className="about-img"
            />
            <span className="about-image-caption">
              <CowIcon /> {placeLabel}
            </span>
          </div>

          <div
            className="about-copy"
            data-reveal
            style={{ "--d": "120ms" } as CSSProperties}
          >
            <h2 id="about-title" className="about-title">
              {t.about.title}
            </h2>
            <p>
              {brandName}
              {placeLabel ? `, ${placeLabel}` : ""} – {t.about.body}
            </p>
            <button
              type="button"
              className="btn btn-primary about-btn"
              onClick={() => scrollToId("faq")}
            >
              {t.about.button}
              <ArrowRightIcon />
            </button>
          </div>

          <div
            className="about-features"
            data-reveal
            style={{ "--d": "220ms" } as CSSProperties}
          >
            <h3>{t.about.featuresTitle}</h3>
            <ul>
              {t.about.features.map((feature, i) => {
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
              <span>{t.about.ctaTitle}</span>
            </h2>
            <p>{t.about.ctaText}</p>
          </div>

          <div className="order-cta-actions">
            <a
              className="btn btn-gold"
              href={`tel:+91${site.phones[0] ?? ""}`}
              aria-label={t.about.callAria}
            >
              <PhoneIcon />
              <span>{t.about.call}</span>
            </a>
            <a
              className="btn btn-whatsapp"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>{t.about.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

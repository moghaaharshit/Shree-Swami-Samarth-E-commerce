"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { CornerOrnaments } from "@/components/Ornaments";
import { useStore } from "@/components/StoreProvider";
import { HERO_SLIDES } from "@/data/site";
import { pick } from "@/i18n/config";
import { localizedFromMap } from "@/lib/translate";
import { fill } from "@/i18n/format";

const AUTOPLAY_MS = 6500;

export default function Hero() {
  const { banners, lang, t } = useStore();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const hasCustomBanners = banners.length > 0;
  const count = hasCustomBanners ? banners.length : HERO_SLIDES.length;

  useEffect(() => {
    setIndex(0);
  }, [hasCustomBanners, banners.length]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [index, count]);

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % count),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused, count]);

  return (
    <section
      className="hero-section"
      id="home"
      aria-label={t.hero.sectionAria}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="container">
        <h1 className="sr-only">{t.hero.h1}</h1>

        <div
          className="hero ornate-frame"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.hero.carouselAria}
        >
          {hasCustomBanners
            ? banners.map((banner, i) => {
                const active = i === index;
                return (
                  <article
                    key={banner.id ?? `${banner.image}-${i}`}
                    className={`hero-slide${active ? " is-active" : ""}`}
                    aria-hidden={!active}
                    aria-roledescription="slide"
                    aria-label={fill(
                      t.hero.slideAria,
                      i + 1,
                      count,
                      localizedFromMap(banner.text, banner.textI18n)[lang],
                    )}
                  >
                    <div className="hero-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={banner.image}
                        alt=""
                        className="hero-img banner-bg-img"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </div>

                    <div className="hero-content">
                      {banner.badge && (
                        <p className="hero-badge">
                          <span>
                            {localizedFromMap(banner.badge, banner.badgeI18n)[lang]}
                          </span>
                        </p>
                      )}
                      <p className="hero-banner-text">
                        {localizedFromMap(banner.text, banner.textI18n)[lang]}
                      </p>
                      {banner.subtitle && (
                        <p className="hero-subtitle">
                          {
                            localizedFromMap(
                              banner.subtitle,
                              banner.subtitleI18n,
                            )[lang]
                          }
                        </p>
                      )}
                      {banner.footer && (
                        <p className="hero-footer">
                          {localizedFromMap(banner.footer, banner.footerI18n)[lang]}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })
            : HERO_SLIDES.map((slide, i) => {
                const active = i === index;
                return (
                  <article
                    key={slide.image}
                    className={`hero-slide${active ? " is-active" : ""}`}
                    aria-hidden={!active}
                    aria-roledescription="slide"
                    aria-label={fill(
                      t.hero.slideAria,
                      i + 1,
                      count,
                      pick(slide.title, lang),
                    )}
                  >
                    <div className="hero-media">
                      <Image
                        src={slide.image}
                        alt={pick(slide.imageAlt, lang)}
                        fill
                        priority={i === 0}
                        loading={i === 0 ? "eager" : "lazy"}
                        sizes="(max-width: 768px) 100vw, 1440px"
                        className="hero-img"
                      />
                    </div>

                    <div className="hero-content">
                      <h2 className="hero-title">{pick(slide.title, lang)}</h2>
                      <p className="hero-subtitle">{pick(slide.subtitle, lang)}</p>
                      <p className="hero-badge">
                        <span>{pick(slide.badge, lang)[0]}</span>
                        <span>{pick(slide.badge, lang)[1]}</span>
                      </p>
                      <p className="hero-footer">{pick(slide.footer, lang)}</p>
                    </div>
                  </article>
                );
              })}

          <CornerOrnaments />

          {count > 1 && (
            <>
              <button
                type="button"
                className="hero-arrow hero-arrow-prev"
                onClick={() => go(-1)}
                aria-label={t.hero.prev}
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                className="hero-arrow hero-arrow-next"
                onClick={() => go(1)}
                aria-label={t.hero.next}
              >
                <ArrowRightIcon />
              </button>

              <div className="hero-dots" role="tablist" aria-label={t.hero.dotsAria}>
                {Array.from({ length: count }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`${i + 1}`}
                    className={`hero-dot${i === index ? " is-active" : ""}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

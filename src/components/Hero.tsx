"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { CornerOrnaments } from "@/components/Ornaments";
import { HERO_SLIDES } from "@/data/site";

const AUTOPLAY_MS = 6500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = HERO_SLIDES.length;

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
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
      aria-label="श्री स्वामी समर्थ गौशाळा – परिचय"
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
        <h1 className="sr-only">
          श्री स्वामी समर्थ गौशाळा, लावणगेरे, सातारा – शुद्ध, नैसर्गिक व सात्विक
          गोमय व गौउत्पादने
        </h1>

        <div
          className="hero ornate-frame"
          role="region"
          aria-roledescription="carousel"
          aria-label="श्री स्वामी समर्थ गौशाळेच्या उत्पादनांची झलक"
        >
          {HERO_SLIDES.map((slide, i) => {
            const active = i === index;
            return (
              <article
                key={slide.image}
                className={`hero-slide${active ? " is-active" : ""}`}
                aria-hidden={!active}
                aria-roledescription="slide"
                aria-label={`स्लाइड ${i + 1} / ${count}: ${slide.title.mr}`}
              >
                <div className="hero-media">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt.mr}
                    fill
                    priority={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, 1440px"
                    className="hero-img"
                  />
                </div>

                <div className="hero-content">
                  <h2 className="hero-title">{slide.title.mr}</h2>
                  <p className="hero-subtitle">{slide.subtitle.mr}</p>
                  <p className="hero-badge">
                    <span>{slide.badge.mr[0]}</span>
                    <span>{slide.badge.mr[1]}</span>
                  </p>
                  <p className="hero-footer">{slide.footer.mr}</p>
                </div>
              </article>
            );
          })}

          <CornerOrnaments />

          <button
            type="button"
            className="hero-arrow hero-arrow-prev"
            onClick={() => go(-1)}
            aria-label="मागील स्लाइड"
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            className="hero-arrow hero-arrow-next"
            onClick={() => go(1)}
            aria-label="पुढील स्लाइड"
          >
            <ArrowRightIcon />
          </button>

          <div className="hero-dots" role="tablist" aria-label="स्लाइड निवडा">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`स्लाइड ${i + 1}: ${slide.title.mr}`}
                className={`hero-dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

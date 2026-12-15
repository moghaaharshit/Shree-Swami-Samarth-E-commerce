"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionTitle } from "@/components/Ornaments";
import { useStore } from "@/components/StoreProvider";
import { CATEGORIES } from "@/data/site";

export default function Categories() {
  const { showGroup } = useStore();

  return (
    <section
      className="categories-section"
      id="categories"
      aria-labelledby="categories-title"
    >
      <div className="container">
        <div data-reveal>
          <SectionTitle id="categories-title">उत्पादनांच्या श्रेणी</SectionTitle>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((category, i) => (
            <button
              key={category.slug}
              type="button"
              className="category-card"
              data-reveal
              style={{ "--d": `${i * 70}ms` } as CSSProperties}
              onClick={() => showGroup(`item:${category.slug}`, true)}
              aria-label={`${category.name.mr} उत्पादने पहा`}
            >
              <span className="category-image">
                <Image
                  src={category.image}
                  alt={category.imageAlt.mr}
                  fill
                  sizes="(max-width: 560px) 44vw, (max-width: 900px) 28vw, 180px"
                  className="category-img"
                />
              </span>
              <span className="category-name">{category.name.mr}</span>
              {category.line2 && (
                <span className="category-line2">{category.line2.mr}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

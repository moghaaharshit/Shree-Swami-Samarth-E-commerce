"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { SectionTitle } from "@/components/Ornaments";
import { useStore } from "@/components/StoreProvider";
import { CATEGORIES } from "@/data/site";
import { pick } from "@/i18n/config";
import { customCategoryName } from "@/i18n/format";

export default function Categories() {
  const { showGroup, customCategories, hiddenDemoIds, lang, t } = useStore();
  const staticCategories = CATEGORIES.filter(
    (c) => !hiddenDemoIds.includes(`demo-${c.slug}`),
  );
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false, pointerId: -1 });

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Touch devices use native horizontal swipe scrolling.
    if (event.pointerType === "touch") return;
    if (event.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
      pointerId: event.pointerId,
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) > 6) {
      drag.current.moved = true;
      // Capture the pointer only after a real drag so normal clicks on cards still fire.
      el.setPointerCapture(event.pointerId);
      el.classList.add("is-dragging");
    }
    if (drag.current.moved) {
      el.scrollLeft = drag.current.startScroll - dx;
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = scrollerRef.current;
    drag.current.active = false;
    if (el) {
      el.classList.remove("is-dragging");
      if (el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    }
    if (drag.current.moved) {
      // Reset after the click event of this pointer sequence has been handled.
      window.setTimeout(() => {
        drag.current.moved = false;
      }, 80);
    }
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <section
      className="categories-section"
      id="categories"
      aria-labelledby="categories-title"
    >
      <div className="container">
        <div data-reveal>
          <SectionTitle id="categories-title">{t.categories.title}</SectionTitle>
        </div>

        <div
          ref={scrollerRef}
          className="categories-grid"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
        >
          {staticCategories.map((category, i) => (
            <button
              key={category.slug}
              type="button"
              className="category-card"
              data-reveal
              style={{ "--d": `${i * 70}ms` } as CSSProperties}
              onClick={() => showGroup(category.filter, true)}
              aria-label={`${pick(category.name, lang)} – ${t.categories.viewAria}`}
            >
              <span className="category-image">
                <Image
                  src={category.image}
                  alt={pick(category.imageAlt, lang)}
                  fill
                  sizes="(max-width: 560px) 44vw, (max-width: 900px) 28vw, 180px"
                  className="category-img"
                  draggable={false}
                />
              </span>
              <span className="category-name">{pick(category.name, lang)}</span>
              {category.line2 && (
                <span className="category-line2">{pick(category.line2, lang)}</span>
              )}
            </button>
          ))}

          {customCategories.map((category, i) => {
            const catName = customCategoryName(category, lang);
            return (
            <button
              key={category.id ?? category.slug}
              type="button"
              className="category-card"
              data-reveal
              style={{ "--d": `${(staticCategories.length + i) * 70}ms` } as CSSProperties}
              onClick={() => showGroup(`cat:${category.slug}`, true)}
              aria-label={`${catName} – ${t.categories.viewAria}`}
            >
              <span className="category-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={catName}
                  className="category-img category-custom-img"
                  draggable={false}
                />
              </span>
              <span className="category-name">{catName}</span>
            </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

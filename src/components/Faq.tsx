"use client";

import type { CSSProperties } from "react";
import { PlusIcon } from "@/components/Icons";
import { SectionTitle } from "@/components/Ornaments";
import { useStore } from "@/components/StoreProvider";

export default function Faq() {
  const { t } = useStore();
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <div data-reveal>
          <SectionTitle id="faq-title">{t.faq.title}</SectionTitle>
        </div>
        <p className="faq-lead" data-reveal>
          {t.faq.lead}
        </p>

        <div className="faq-list">
          {t.faq.items.map((faq, i) => (
            <details
              key={faq.q}
              name="faq"
              className="faq-item"
              data-reveal
              style={{ "--d": `${i * 60}ms` } as CSSProperties}
            >
              <summary>
                <span className="faq-question">{faq.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <PlusIcon />
                </span>
              </summary>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

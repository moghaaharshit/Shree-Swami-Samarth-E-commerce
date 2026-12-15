import type { CSSProperties } from "react";
import { PlusIcon } from "@/components/Icons";
import { SectionTitle } from "@/components/Ornaments";
import { FAQS } from "@/data/site";

export default function Faq() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <div data-reveal>
          <SectionTitle id="faq-title">सामान्य प्रश्न</SectionTitle>
        </div>
        <p className="faq-lead" data-reveal>
          ऑर्डर, डिलिव्हरी व उत्पादनांबद्दल तुमच्या मनातील काही प्रश्न असतील तर
          खालील उत्तरे पहा.
        </p>

        <div className="faq-list">
          {FAQS.map((faq, i) => (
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

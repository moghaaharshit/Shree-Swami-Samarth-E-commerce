"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { LOCALES, LOCALE_META } from "@/i18n/config";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useStore();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest(".lang-switch")) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-switch" ref={wrapRef}>
      <button
        type="button"
        className="icon-action lang-switch-btn"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={t.header.languageLabel}
      >
        <span className="icon-action-glyph lang-globe" aria-hidden="true">
          🌐
        </span>
        <span className="icon-action-label">{LOCALE_META[lang].short}</span>
      </button>
      {open && (
        <div className="lang-dropdown" role="menu" aria-label={t.header.languageLabel}>
          {LOCALES.map((locale) => (
            <button
              key={locale}
              type="button"
              role="menuitemradio"
              aria-checked={lang === locale}
              className={`lang-option${lang === locale ? " is-active" : ""}`}
              onClick={() => {
                setLang(locale);
                setOpen(false);
              }}
            >
              <span>{LOCALE_META[locale].label}</span>
              {lang === locale && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import type { CSSProperties } from "react";
import {
  BoxIcon,
  CowIcon,
  FlaskIcon,
  LeafIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { TRUST_BADGES } from "@/data/site";
import { useStore } from "@/components/StoreProvider";

const ICONS = {
  leaf: LeafIcon,
  cow: CowIcon,
  flask: FlaskIcon,
  box: BoxIcon,
  shield: ShieldCheckIcon,
} as const;

export default function TrustStrip() {
  const { t } = useStore();
  return (
    <section className="trust-strip" aria-label={t.trust.aria}>
      <div className="container">
        <ul className="trust-grid">
          {TRUST_BADGES.map((badge, i) => {
            const Icon = ICONS[badge.icon];
            const text = t.trust.items[i] ?? { top: badge.top, bottom: badge.bottom };
            return (
              <li
                key={badge.top}
                className="trust-item"
                data-reveal
                style={{ "--d": `${i * 80}ms` } as CSSProperties}
              >
                <span className="trust-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="trust-text">
                  <strong>{text.top}</strong>
                  <span>{text.bottom}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

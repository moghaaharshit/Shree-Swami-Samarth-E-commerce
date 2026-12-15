import type { CSSProperties } from "react";
import {
  BoxIcon,
  CowIcon,
  FlaskIcon,
  LeafIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { TRUST_BADGES } from "@/data/site";

const ICONS = {
  leaf: LeafIcon,
  cow: CowIcon,
  flask: FlaskIcon,
  box: BoxIcon,
  shield: ShieldCheckIcon,
} as const;

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="आमची वैशिष्ट्ये">
      <div className="container">
        <ul className="trust-grid">
          {TRUST_BADGES.map((badge, i) => {
            const Icon = ICONS[badge.icon];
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
                  <strong>{badge.top}</strong>
                  <span>{badge.bottom}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

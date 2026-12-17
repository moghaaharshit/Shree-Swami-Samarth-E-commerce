"use client";

import { WhatsAppIcon } from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";
import { siteBrandName } from "@/i18n/format";

export default function FloatingWhatsApp() {
  const { site, lang, t } = useStore();
  const link = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    t.floating.whatsappMsg.replace("{0}", siteBrandName(site, lang, t.brand.legal)),
  )}`;
  return (
    <a
      className="floating-wa"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating.aria}
    >
      <WhatsAppIcon />
      <span className="floating-wa-pulse" aria-hidden="true" />
    </a>
  );
}

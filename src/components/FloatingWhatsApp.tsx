"use client";

import { WhatsAppIcon } from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";

export default function FloatingWhatsApp() {
  const { site } = useStore();
  const link = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `नमस्कार, मला ${site.name} च्या उत्पादनांबद्दल माहिती हवी आहे.`,
  )}`;
  return (
    <a
      className="floating-wa"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp वर संपर्क करा"
    >
      <WhatsAppIcon />
      <span className="floating-wa-pulse" aria-hidden="true" />
    </a>
  );
}

import { WhatsAppIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

const LINK = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "नमस्कार, मला श्री स्वामी समर्थ गौशाळेच्या उत्पादनांबद्दल माहिती हवी आहे.",
)}`;

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-wa"
      href={LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp वर संपर्क करा"
    >
      <WhatsAppIcon />
      <span className="floating-wa-pulse" aria-hidden="true" />
    </a>
  );
}

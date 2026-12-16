"use client";

import Image from "next/image";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";
import { PRODUCTS } from "@/data/site";
import { scrollToId, scrollToTop } from "@/lib/utils";

export default function Footer() {
  const { showGroup, showAll, site } = useStore();
  const year = new Date().getFullYear();
  const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `नमस्कार, मला ${site.name} च्या उत्पादनांबद्दल माहिती हवी आहे.`,
  )}`;

  const goTo = (id: string) => {
    if (id === "home") scrollToTop();
    else scrollToId(id);
  };

  return (
    <footer className="site-footer" id="contact" aria-labelledby="footer-title">
      <div className="footer-top-line" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-tile">
            <Image
              src="/images/logo-cow.png"
              alt={`${site.name} लोगो`}
              width={96}
              height={72}
              className="footer-logo"
            />
          </div>
          <h2 id="footer-title">{site.name}</h2>
          <p>{site.description}</p>
        </div>

        <nav className="footer-col" aria-label="महत्त्वाच्या लिंक्स">
          <h3>महत्त्वाच्या लिंक्स</h3>
          <ul>
            <li>
              <button type="button" onClick={() => goTo("home")}>
                होम
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showAll(true)}>
                सर्व उत्पादने
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("gomay", true)}>
                गोमय उत्पादने
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("item:ghee", true)}>
                गायीचे तूप
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("puja", true)}>
                धार्मिक साहित्य
              </button>
            </li>
            <li>
              <button type="button" onClick={() => goTo("about")}>
                आमच्याबद्दल
              </button>
            </li>
            <li>
              <button type="button" onClick={() => goTo("faq")}>
                सामान्य प्रश्न
              </button>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="आमची उत्पादने">
          <h3>आमची उत्पादने</h3>
          <ul>
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <button
                  type="button"
                  onClick={() => showGroup(`item:${product.slug}`, true)}
                >
                  {product.name.mr}
                  {product.line2 ? ` ${product.line2.mr}` : ""}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-contact">
          <h3>संपर्क</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <PhoneIcon />
              </span>
              <span className="footer-contact-text">
                {site.phones.map((phone, i) => (
                  <span key={phone}>
                    <a href={`tel:+91${phone}`}>{phone}</a>
                    {i < site.phones.length - 1 ? " / " : ""}
                  </span>
                ))}
              </span>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <MapPinIcon />
              </span>
              <span className="footer-contact-text">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`गूगल मॅपवर पहा: ${site.addressLines.join(", ")}`}
                >
                  {site.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </a>
              </span>
            </li>
            {site.email && (
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  ✉️
                </span>
                <span className="footer-contact-text">
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </span>
              </li>
            )}
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <TruckIcon />
              </span>
              <span className="footer-contact-text">
                <span>संपूर्ण भारतात डिलिव्हरी</span>
              </span>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <ClockIcon />
              </span>
              <span className="footer-contact-text">
                <span>ऑर्डर व चौकशी: फोन किंवा WhatsApp वर</span>
              </span>
            </li>
          </ul>

          <a
            className="btn btn-whatsapp footer-wa"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>WhatsApp वर ऑर्डर करा</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {year} {site.name}. सर्व हक्क राखीव.
          </p>
          <p>
            गोमातेच्या सेवेत • {site.addressLines.slice(1).filter(Boolean).join(", ") || site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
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
import { pick } from "@/i18n/config";
import { siteBrandName, siteDescription } from "@/i18n/format";

export default function Footer() {
  const { showGroup, showAll, site, lang, t } = useStore();
  const year = new Date().getFullYear();
  const brandTitle = siteBrandName(site, lang, t.brand.legal);
  const brandDesc = siteDescription(site, lang, t.brand.description);
  const placeText = lang === "mr"
    ? site.addressLines.slice(1).filter(Boolean).join(", ") || t.brand.sub
    : t.brand.sub;
  const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    t.footer.whatsappMsg.replace("{0}", brandTitle),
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
              src={site.logoUrl || "/images/logo-cow.png"}
              alt={t.footer.logoAlt}
              width={96}
              height={72}
              className="footer-logo"
            />
          </div>
          <h2 id="footer-title">{brandTitle}</h2>
          <p>{brandDesc}</p>
        </div>

        <nav className="footer-col" aria-label={t.footer.linksAria}>
          <h3>{t.footer.linksTitle}</h3>
          <ul>
            <li>
              <button type="button" onClick={() => goTo("home")}>
                {t.footer.home}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showAll(true)}>
                {t.footer.allProducts}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("gomay", true)}>
                {t.footer.gomay}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("item:ghee", true)}>
                {t.footer.ghee}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => showGroup("puja", true)}>
                {t.footer.puja}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => goTo("about")}>
                {t.footer.about}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => goTo("faq")}>
                {t.footer.faq}
              </button>
            </li>
            <li>
              <Link href="/gaushala-lavangaon-satara">
                {lang === "en" ? "Gaushala Satara" : "गौशाळा सातारा"}
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label={t.footer.productsAria}>
          <h3>{t.footer.productsTitle}</h3>
          <ul>
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`}>
                  {pick(product.name, lang)}
                  {product.line2 ? ` ${pick(product.line2, lang)}` : ""}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col footer-contact">
          <h3>{t.footer.contactTitle}</h3>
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
                  aria-label={`${t.footer.mapAria}: ${lang === "mr" ? site.addressLines.join(", ") : t.brand.sub}`}
                >
                  {(lang === "mr" ? site.addressLines : [t.brand.sub]).map((line) => (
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
                <span>{t.footer.delivery}</span>
              </span>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">
                <ClockIcon />
              </span>
              <span className="footer-contact-text">
                <span>{t.footer.orderInfo}</span>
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
            <span>{t.footer.whatsapp}</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {year} {brandTitle}. {t.footer.rights}
          </p>
          <p>
            {t.footer.madeWith} • {placeText}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  CowIcon,
  GridIcon,
  HeartIcon,
  HomeIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  TruckIcon,
  UserIcon,
} from "@/components/Icons";
import { useStore } from "@/components/StoreProvider";
import { PRODUCTS } from "@/data/site";
import { useRouter, usePathname } from "next/navigation";
import { scrollToId, scrollToTop } from "@/lib/utils";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { pick } from "@/i18n/config";
import { siteBrandName } from "@/i18n/format";

const GOMAY_LINKS = PRODUCTS.filter((p) => p.groups.includes("gomay"));
const PUJA_LINKS = PRODUCTS.filter((p) => p.groups.includes("puja"));
const GHEE_PRODUCT = PRODUCTS.find((p) => p.slug === "ghee");
const SECTION_IDS = ["home", "products", "about", "faq", "contact"];

type DropdownKey = "gomay" | "puja" | null;

export default function Header() {
  const {
    cartCount,
    wishlist,
    wishlistOnly,
    query,
    setQuery,
    submitSearch,
    group,
    view,
    showGroup,
    showAll,
    showWishlist,
    toggleWishlistView,
    openCart,
    showToast,
    user,
    signInWithGoogle,
    signOutUser,
    site,
    lang,
    t,
  } = useStore();
  const tr = {
    signIn: lang === "en" ? "Sign In" : lang === "hi" ? "साइन इन" : "साइन इन",
    signOut: lang === "en" ? "Sign Out" : lang === "hi" ? "साइन आउट" : "साइन आउट",
    myOrders: t.orders.title,
    profile: lang === "en" ? "Profile" : lang === "hi" ? "प्रोफ़ाइल" : "प्रोफाइल",
    orders: lang === "en" ? "Orders" : lang === "hi" ? "ऑर्डर" : "ऑर्डर",
    signInFail: t.common.signInFail,
    wrongCode: lang === "en" ? "Wrong code" : lang === "hi" ? "गलत कोड" : "चुकीचा कोड",
  };
  const customPlace = site.addressLines.slice(1).filter(Boolean).join(", ");
  const placeText = lang === "mr" ? customPlace || t.brand.sub : t.brand.sub;
  const brandTitle = siteBrandName(site, lang, t.brand.legal);

  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [dropdown, setDropdown] = useState<DropdownKey>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [term, setTerm] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Highlight the nav link for the section in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // After navigating back to home from another page, scroll to the pending target.
  useEffect(() => {
    if (pathname !== "/") return;
    let target: string | null = null;
    try {
      target = sessionStorage.getItem("sss-scroll-target");
      if (target) sessionStorage.removeItem("sss-scroll-target");
    } catch {}
    if (!target) return;
    const run = () => {
      if (target === "home") scrollToTop();
      else scrollToId(target as string);
    };
    const t = window.setTimeout(run, 120);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Keep the search field in sync when filters are reset elsewhere.
  useEffect(() => {
    if (!query) setTerm("");
  }, [query]);

  // Close menus with the Escape key.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdown(null);
        setProfileOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close the desktop dropdown on an outside click.
  useEffect(() => {
    if (!dropdown) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest(".nav-item.has-dropdown")) setDropdown(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [dropdown]);

  // Close the profile menu on an outside click.
  useEffect(() => {
    if (!profileOpen) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest(".profile-menu-wrap")) setProfileOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [profileOpen]);

  // Lock the page and focus the close button while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.classList.add("menu-open");
    const lenis = (
      window as unknown as { __lenis?: { stop: () => void; start: () => void } }
    ).__lenis;
    lenis?.stop();
    closeButtonRef.current?.focus();
    return () => {
      document.documentElement.classList.remove("menu-open");
      lenis?.start();
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdown(null);
  };

  const goHome = () => {
    setMenuOpen(false);
    setDropdown(null);
    if (pathname !== "/") {
      try {
        sessionStorage.setItem("sss-scroll-target", "home");
      } catch {}
      router.push("/");
      return;
    }
    if (window.scrollY < 40) scrollToTop();
    else scrollToId("home");
  };

  const goSection = (id: string) => {
    setMenuOpen(false);
    setDropdown(null);
    if (pathname !== "/") {
      try {
        sessionStorage.setItem("sss-scroll-target", id);
      } catch {}
      router.push("/");
      return;
    }
    if (id === "home") {
      if (window.scrollY < 40) scrollToTop();
      else scrollToId("home");
    } else {
      scrollToId(id);
    }
  };


  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitSearch(term);
    setMenuOpen(false);
  };

  const handleGroup = (value: Parameters<typeof showGroup>[0]) => {
    if (pathname !== "/") {
      try {
        sessionStorage.setItem("sss-scroll-target", "products");
      } catch {}
      router.push("/");
      setDropdown(null);
      return;
    }
    showGroup(value, true);
    setDropdown(null);
  };

  const handleMobileGroup = (value: Parameters<typeof showGroup>[0]) => {
    if (pathname !== "/") {
      try {
        sessionStorage.setItem("sss-scroll-target", "products");
      } catch {}
      router.push("/");
      closeMenu();
      return;
    }
    showGroup(value, true);
    closeMenu();
  };

  const handleAll = () => {
    if (pathname !== "/") {
      try {
        sessionStorage.setItem("sss-scroll-target", "products");
      } catch {}
      router.push("/");
      setDropdown(null);
      return;
    }
    showAll(true);
    setDropdown(null);
  };

  const productsActive = activeSection === "products";
  const gomayActive =
    productsActive &&
    (group === "gomay" ||
      (group.startsWith("item:") &&
        ["gowcha", "sheni", "vimkite"].includes(group.slice(5))));
  const pujaActive =
    productsActive &&
    (group === "puja" ||
      (group.startsWith("item:") &&
        ["camphor", "havan-samidhi", "rice"].includes(group.slice(5))));
  const gheeActive = productsActive && group === "ghee";
  const allActive =
    productsActive &&
    group === "all" &&
    !wishlistOnly &&
    (view === "all" || query.trim().length > 0);
  const homeActive = activeSection === "home" && !menuOpen;

  return (
    <header className="site-header">
      {/* Top bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-group">
            {site.phones.map((phone, i) => (
              <span key={phone} className="topbar-phone-wrap">
                {i > 0 && (
                  <span className="topbar-sep" aria-hidden="true">
                    /
                  </span>
                )}
                <a className="topbar-item" href={`tel:+91${phone}`}>
                  {i === 0 && <PhoneIcon />}
                  <span>{phone}</span>
                </a>
              </span>
            ))}
            <span className="topbar-divider" aria-hidden="true" />
            <span className="topbar-item topbar-location">
              <MapPinIcon />
              <span>{placeText}</span>
            </span>
          </div>
          <div className="topbar-item topbar-delivery">
            <TruckIcon />
            <span>{t.topbar.delivery}</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="header-main">
        <div className="container header-main-inner">
          <a
            className="brand"
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              const next = logoClicks + 1;
              setLogoClicks(next);
              if (next >= 12) {
                setLogoClicks(0);
                setAdminOpen(true);
                setAdminCode("");
              } else {
                goHome();
              }
            }}
            aria-label={`${brandTitle} – ${t.common.home}`}
          >
            <Image
              src={site.logoUrl || "/images/logo-cow.png"}
              alt={t.brand.logoAlt}
              width={112}
              height={84}
              priority
              className="brand-logo"
            />
            <span className="brand-text">
              <span className="brand-title">{brandTitle}</span>
              <span className="brand-sub">{placeText}</span>
            </span>
          </a>

          {pathname === "/search" ? (
            <form className="search-form" role="search" onSubmit={handleSearch}>
              <label htmlFor="site-search" className="sr-only">
                {t.header.searchAria}
              </label>
              <input
                id="site-search"
                type="search"
                name="q"
                value={term}
                onChange={(event) => {
                  const value = event.target.value;
                  setTerm(value);
                  if (pathname === "/search") setQuery(value);
                }}
                autoFocus
                placeholder={t.header.searchPlaceholder}
                autoComplete="off"
              />
              <button type="submit" aria-label={t.header.searchAria}>
                <SearchIcon />
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="search-form search-trigger"
              onClick={() => router.push("/search")}
              aria-label={t.header.searchAria}
            >
              <span className="search-trigger-text">
                {t.header.searchPlaceholder}
              </span>
              <span className="search-trigger-icon" aria-hidden="true">
                <SearchIcon />
              </span>
            </button>
          )}

          <div className="header-actions">
            <LanguageSwitcher />
            {user ? (
              <div className="profile-menu-wrap">
                <button
                  type="button"
                  className="icon-action"
                  onClick={() => setProfileOpen((o) => !o)}
                  aria-expanded={profileOpen}
                  aria-haspopup="true"
                  aria-label={t.header.account}
                >
                  <span className="icon-action-glyph">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" className="user-avatar" />
                    ) : (
                      <UserIcon />
                    )}
                  </span>
                  <span className="icon-action-label">{user.displayName?.split(" ")[0] ?? t.header.account}</span>
                </button>
                {profileOpen && (
                  <div className="profile-dropdown" role="menu">
                    <p className="profile-name">{user.displayName ?? user.email}</p>
                    <button
                      type="button"
                      className="profile-dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        router.push("/orders");
                      }}
                    >
                      {tr.myOrders}
                    </button>
                    <button
                      type="button"
                      className="profile-dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        signOutUser().catch(() => {});
                      }}
                    >
                      {tr.signOut}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="icon-action"
                onClick={() => signInWithGoogle().catch(() => showToast(tr.signInFail))}
                aria-label={tr.signIn}
              >
                <span className="icon-action-glyph">
                  <UserIcon />
                </span>
                <span className="icon-action-label">{tr.signIn}</span>
              </button>
            )}

            <button
              type="button"
              className={`icon-action${wishlistOnly ? " is-active" : ""}`}
              onClick={toggleWishlistView}
              aria-label={`${t.header.wishlistAria}${wishlist.length ? ` (${wishlist.length})` : ""}`}
              aria-pressed={wishlistOnly}
            >
              <span className="icon-action-glyph">
                <HeartIcon filled={wishlist.length > 0 || wishlistOnly} />
                {wishlist.length > 0 && (
                  <span className="count-badge count-badge-wish">
                    {wishlist.length}
                  </span>
                )}
              </span>
              <span className="icon-action-label">{t.header.wishlist}</span>
            </button>

            <button
              type="button"
              className="icon-action icon-action-cart"
              onClick={openCart}
              aria-label={`${t.header.cartAria} (${cartCount})`}
            >
              <span className="icon-action-glyph">
                <CartIcon />
                <span className="count-badge">{cartCount}</span>
              </span>
              <span className="icon-action-label">{t.header.cart}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky navigation */}
      <nav className="main-nav" aria-label={t.nav.aria}>
        <div className="container nav-inner">
          <ul className="nav-list">
            <li className="nav-item">
              <a
                href="#home"
                className={`nav-link nav-link-home${homeActive ? " active" : ""}`}
                onClick={(event) => {
                  event.preventDefault();
                  goHome();
                }}
                aria-current={homeActive ? "page" : undefined}
              >
                <HomeIcon />
                <span>{t.nav.home}</span>
              </a>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link${allActive ? " active" : ""}`}
                onClick={handleAll}
              >
                <GridIcon />
                <span>{t.nav.allProducts}</span>
              </button>
            </li>

            <li
              className={`nav-item has-dropdown${dropdown === "gomay" ? " open" : ""}`}
              onMouseEnter={() => setDropdown("gomay")}
              onMouseLeave={() =>
                setDropdown((current) => (current === "gomay" ? null : current))
              }
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setDropdown((current) => (current === "gomay" ? null : current));
                }
              }}
            >
              <button
                type="button"
                className={`nav-link${gomayActive ? " active" : ""}`}
                aria-expanded={dropdown === "gomay"}
                aria-haspopup="true"
                onClick={() => setDropdown("gomay")}
              >
                <span>{t.nav.gomay}</span>
                <ChevronDownIcon className="nav-chevron" />
              </button>
              <ul className="dropdown">
                <li>
                  <button type="button" onClick={() => handleGroup("gomay")}>
                    {t.nav.gomayAll}
                  </button>
                </li>
                {GOMAY_LINKS.map((product) => (
                  <li key={product.slug}>
                    <button
                      type="button"
                      onClick={() => handleGroup(`item:${product.slug}`)}
                    >
                      {pick(product.name, lang)}
                      {product.line2 ? ` ${pick(product.line2, lang)}` : ""}
                    </button>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item">
              <button
                type="button"
                className={`nav-link${gheeActive ? " active" : ""}`}
                onClick={() =>
                  handleGroup(GHEE_PRODUCT ? "item:ghee" : "ghee")
                }
              >
                <span>{t.nav.ghee}</span>
              </button>
            </li>

            <li
              className={`nav-item has-dropdown${dropdown === "puja" ? " open" : ""}`}
              onMouseEnter={() => setDropdown("puja")}
              onMouseLeave={() =>
                setDropdown((current) => (current === "puja" ? null : current))
              }
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setDropdown((current) => (current === "puja" ? null : current));
                }
              }}
            >
              <button
                type="button"
                className={`nav-link${pujaActive ? " active" : ""}`}
                aria-expanded={dropdown === "puja"}
                aria-haspopup="true"
                onClick={() => setDropdown("puja")}
              >
                <span>{t.nav.puja}</span>
                <ChevronDownIcon className="nav-chevron" />
              </button>
              <ul className="dropdown">
                <li>
                  <button type="button" onClick={() => handleGroup("puja")}>
                    {t.nav.pujaAll}
                  </button>
                </li>
                {PUJA_LINKS.map((product) => (
                  <li key={product.slug}>
                    <button
                      type="button"
                      onClick={() => handleGroup(`item:${product.slug}`)}
                    >
                      {pick(product.name, lang)}
                    </button>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item">
              <a
                href="#about"
                className={`nav-link${activeSection === "about" ? " active" : ""}`}
                onClick={(event) => {
                  event.preventDefault();
                  goSection("about");
                }}
              >
                <span>{t.nav.about}</span>
              </a>
            </li>

            <li className="nav-item">
              <a
                href="#contact"
                className={`nav-link${activeSection === "contact" ? " active" : ""}`}
                onClick={(event) => {
                  event.preventDefault();
                  goSection("contact");
                }}
              >
                <span>{t.nav.contact}</span>
              </a>
            </li>
          </ul>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav-toggle"
            aria-label={t.header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
            <span>{t.header.menu}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.header.mobileMenu}
        >
          <div className="mobile-menu-head">
            <span className="mobile-menu-brand">
              <CowIcon />
              {brandTitle}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              className="mobile-close"
              onClick={() => {
                setMenuOpen(false);
                window.setTimeout(
                  () => menuButtonRef.current?.focus({ preventScroll: true }),
                  0,
                );
              }}
              aria-label={t.header.closeMenu}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="mobile-menu-body">
            <button type="button" className="mobile-link" onClick={goHome}>
              <HomeIcon /> {t.nav.home}
            </button>
            <button type="button" className="mobile-link" onClick={() => { showAll(true); closeMenu(); }}>
              <GridIcon /> {t.nav.allProducts}
            </button>

            <details className="mobile-group">
              <summary>
                {t.nav.gomay} <ChevronDownIcon />
              </summary>
              <div className="mobile-sub">
                <button type="button" onClick={() => handleMobileGroup("gomay")}>
                  {t.nav.gomayAll}
                </button>
                {GOMAY_LINKS.map((product) => (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => handleMobileGroup(`item:${product.slug}`)}
                  >
                    {pick(product.name, lang)}
                  </button>
                ))}
              </div>
            </details>

            <button
              type="button"
              className="mobile-link"
              onClick={() => handleMobileGroup("item:ghee")}
            >
              {t.nav.ghee}
            </button>

            <details className="mobile-group">
              <summary>
                {t.nav.puja} <ChevronDownIcon />
              </summary>
              <div className="mobile-sub">
                <button type="button" onClick={() => handleMobileGroup("puja")}>
                  {t.nav.pujaAll}
                </button>
                {PUJA_LINKS.map((product) => (
                  <button
                    key={product.slug}
                    type="button"
                    onClick={() => handleMobileGroup(`item:${product.slug}`)}
                  >
                    {pick(product.name, lang)}
                  </button>
                ))}
              </div>
            </details>

            <button type="button" className="mobile-link" onClick={() => goSection("about")}>
              {t.nav.about}
            </button>
            <button type="button" className="mobile-link" onClick={() => goSection("faq")}>
              {t.nav.faq}
            </button>
            <button type="button" className="mobile-link" onClick={() => goSection("contact")}>
              {t.nav.contact}
            </button>

            <div className="mobile-menu-actions">
              {site.phones[0] && (
                <a className="btn btn-primary" href={`tel:+91${site.phones[0]}`}>
                  <PhoneIcon /> {site.phones[0]}
                </a>
              )}
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  showWishlist(true);
                  closeMenu();
                }}
              >
                <HeartIcon /> {t.header.wishlist} ({wishlist.length})
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Mobile bottom bar */}
      <nav className="mobile-bottom-bar" aria-label={t.header.mobileMenu}>
        <button type="button" className="mbb-item" onClick={goHome} aria-label={t.nav.home}>
          <HomeIcon />
          <span>{t.nav.home}</span>
        </button>
        <button type="button" className="mbb-item" onClick={openCart} aria-label={t.header.cart}>
          <span className="mbb-glyph">
            <CartIcon />
            {cartCount > 0 && <span className="mbb-badge">{cartCount}</span>}
          </span>
          <span>{t.header.cart}</span>
        </button>
        <button type="button" className="mbb-item" onClick={() => router.push("/orders")} aria-label={tr.orders}>
          <GridIcon />
          <span>{tr.orders}</span>
        </button>
        {user ? (
          <div className="profile-menu-wrap mbb-profile-wrap">
            <button
              type="button"
              className="mbb-item"
              onClick={() => setProfileOpen((o) => !o)}
              aria-label={tr.profile}
            >
              <span className="mbb-glyph">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="user-avatar" />
                ) : (
                  <UserIcon />
                )}
              </span>
              <span>{tr.profile}</span>
            </button>
            {profileOpen && (
              <div className="profile-dropdown" role="menu">
                <p className="profile-name">{user.displayName ?? user.email}</p>
                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    router.push("/orders");
                  }}
                >
                  {tr.myOrders}
                </button>
                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    signOutUser().catch(() => {});
                  }}
                >
                  {tr.signOut}
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="mbb-item"
            onClick={() => signInWithGoogle().catch(() => showToast(tr.signInFail))}
            aria-label={tr.signIn}
          >
            <UserIcon />
            <span>{tr.profile}</span>
          </button>
        )}
      </nav>

      {adminOpen && (
        <div className="admin-modal-overlay" role="dialog" aria-modal="true">
          <div className="admin-modal">
            <h2>Admin Access</h2>
            <p>Enter access code to continue.</p>
            <input
              type="password"
              value={adminCode}
              onChange={(e) => setAdminCode(e.target.value)}
              placeholder="Code"
              autoFocus
            />
            <div className="admin-modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (adminCode === "123") {
                    try {
                      sessionStorage.setItem("sss-admin-auth", "1");
                    } catch {}
                    setAdminOpen(false);
                    router.push("/admin");
                  } else {
                    showToast(tr.wrongCode);
                  }
                }}
              >
                Proceed
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setAdminOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

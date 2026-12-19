"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, type GroupKey, type Product, type Variant } from "@/data/site";
import { scrollToId } from "@/lib/utils";
import { usePathname } from "next/navigation";
import {
  fetchStoredProducts,
  storedToProduct,
} from "@/lib/products";
import {
  ensureCategoryTranslations,
  fetchStoredCategories,
  type StoredCategory,
} from "@/lib/categories";
import {
  ensureBannerTranslations,
  fetchStoredBanners,
  type StoredBanner,
} from "@/lib/banners";
import { fetchHiddenDemos } from "@/lib/demoState";
import {
  DEFAULT_SETTINGS,
  ensureSettingsTranslations,
  fetchSiteSettings,
  type SiteSettings,
} from "@/lib/settings";
import { subscribeAuth, signInWithGoogle as firebaseSignIn, signOutUser as firebaseSignOut, type AuthUser } from "@/lib/auth";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { customCategoryName, fill, productName, siteBrandName, variantLabel } from "@/i18n/format";
import { saveCartToDb } from "@/lib/carts";
import { saveWishlistToDb } from "@/lib/wishlists";

export type CartLine = {
  id: string;
  slug: string;
  variantIndex: number;
  qty: number;
};

export type CartDetail = {
  line: CartLine;
  product: Product;
  variant: Variant;
};

export type GroupFilter = "all" | GroupKey | `item:${string}` | `cat:${string}`;
export type ViewMode = "featured" | "all";

type Toast = { id: number; message: string };

type StoreValue = {
  cart: CartLine[];
  cartDetails: CartDetail[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, variantIndex?: number, qty?: number) => void | Promise<void>;
  updateQty: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  user: AuthUser | null;
  authReady: boolean;
  signInWithGoogle: () => Promise<AuthUser>;
  signOutUser: () => Promise<void>;

  flyingItem: { image: string; name: string } | null;

  wishlist: string[];
  toggleWishlist: (slug: string) => void;

  toast: Toast | null;
  showToast: (message: string) => void;

  query: string;
  setQuery: (value: string) => void;
  submitSearch: (value: string) => void;
  group: GroupFilter;
  view: ViewMode;
  wishlistOnly: boolean;
  products: Product[];
  hiddenDemoIds: string[];
  catalogReady: boolean;
  customCategories: StoredCategory[];
  banners: StoredBanner[];
  site: SiteSettings;
  lang: Locale;
  setLang: (locale: Locale) => void;
  t: Dictionary;
  displayedProducts: Product[];
  activeFilterLabel: string;
  isFiltered: boolean;
  showGroup: (group: GroupFilter, scroll?: boolean) => void;
  showAll: (scroll?: boolean) => void;
  showFeatured: (scroll?: boolean) => void;
  showWishlist: (scroll?: boolean) => void;
  toggleWishlistView: () => void;
  clearFilters: (scroll?: boolean) => void;
};

const STORAGE_KEY = "sss-gaushala-store-v1";
const LANG_STORAGE_KEY = "sss-lang";

const StoreContext = createContext<StoreValue | null>(null);



function isGroupKey(value: string): value is GroupKey {
  return (
    value === "gomay" ||
    value === "ghee" ||
    value === "puja" ||
    value === "gowcha" ||
    value === "sheni" ||
    value === "chappal"
  );
}

export function StoreProvider({ children, initialView = "featured" }: { children: ReactNode; initialView?: ViewMode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [flyingItem, setFlyingItem] = useState<{ image: string; name: string } | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [customProducts, setCustomProducts] = useState<Product[]>([]);
  const [hiddenDemoIds, setHiddenDemoIds] = useState<string[]>([]);
  const [customCategories, setCustomCategories] = useState<StoredCategory[]>([]);
  const [banners, setBanners] = useState<StoredBanner[]>([]);
  const [site, setSite] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [lang, setLangState] = useState<Locale>(DEFAULT_LOCALE);
  const [catalogReady, setCatalogReady] = useState(false);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<GroupFilter>("all");
  const [view, setView] = useState<ViewMode>(initialView);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const pathname = usePathname();

  // Load saved cart and wishlist from the browser.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { cart?: unknown; wishlist?: unknown };
        if (Array.isArray(parsed.cart)) {
          // Keep every saved line, including admin-added products that are
          // loaded later from the database. Unknown products are skipped by cartDetails.
          const valid: CartLine[] = [];
          for (const item of parsed.cart as Partial<CartLine>[]) {
            if (typeof item?.slug !== "string" || !item.slug) continue;
            const variantIndex =
              typeof item.variantIndex === "number" && item.variantIndex >= 0
                ? Math.floor(item.variantIndex)
                : 0;
            const qty =
              typeof item.qty === "number" && item.qty > 0
                ? Math.min(99, Math.floor(item.qty))
                : 1;
            const id = `${item.slug}__${variantIndex}`;
            if (valid.some((line) => line.id === id)) continue;
            valid.push({ id, slug: item.slug, variantIndex, qty });
          }
          setCart(valid);
        }
        if (Array.isArray(parsed.wishlist)) {
          setWishlist(
            (parsed.wishlist as unknown[]).filter(
              (s): s is string => typeof s === "string" && s.length > 0,
            ),
          );
        }
      }
    } catch {
      // Ignore corrupted storage and start fresh.
    }
    setHydrated(true);
  }, []);

  // Restore the saved language choice.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && isLocale(saved)) setLangState(saved);
    } catch {}
  }, []);

  // Keep the html lang attribute and saved language in sync.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, [lang]);

  const setLang = useCallback((locale: Locale) => setLangState(locale), []);
  const t = useMemo(() => getDictionary(lang), [lang]);

  // Load site settings (name, contact info) from the admin panel.
  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then(async (settings) => {
        const localized = await ensureSettingsTranslations(settings).catch(
          (err) => {
            console.error(err);
            return settings;
          },
        );
        if (active) setSite(localized);
      })
      .catch((err) => console.error(err));
    return () => {
      active = false;
    };
  }, []);

  // Load categories added from the admin panel.
  useEffect(() => {
    let active = true;
    fetchStoredCategories()
      .then(async (list) => {
        const localized = await ensureCategoryTranslations(list).catch((err) => {
          console.error(err);
          return list;
        });
        if (active) setCustomCategories(localized);
      })
      .catch((err) => console.error(err));
    return () => {
      active = false;
    };
  }, []);

  // Load banners added from the admin panel.
  useEffect(() => {
    let active = true;
    fetchStoredBanners()
      .then(async (list) => {
        const localized = await ensureBannerTranslations(list).catch((err) => {
          console.error(err);
          return list;
        });
        if (active) setBanners(localized);
      })
      .catch((err) => console.error(err));
    return () => {
      active = false;
    };
  }, []);

  // Load products added from the admin panel.
  useEffect(() => {
    let active = true;
    Promise.all([fetchStoredProducts(), fetchHiddenDemos()])
      .then(async ([list, hidden]) => {
        if (!active) return;
        setHiddenDemoIds(hidden);
        const mapped = list
          .map(storedToProduct)
          .filter((p): p is Product => p !== null);
        setCustomProducts(mapped);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (active) setCatalogReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const products = useMemo(
    () => [
      ...PRODUCTS.filter((p) => !hiddenDemoIds.includes(`demo-${p.slug}`)),
      ...customProducts,
    ],
    [customProducts, hiddenDemoIds],
  );

  // Keep the browser tab title and description in the active language.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const brandTitle = siteBrandName(site, lang, t.brand.legal);
    let title = t.meta.homeTitle;
    let description = t.meta.homeDescription;
    const productMatch = pathname?.match(/^\/products\/([^/]+)$/);
    if (productMatch) {
      const slug = decodeURIComponent(productMatch[1]);
      const product = products.find((p) => p.slug === slug);
      if (product) {
        title = `${productName(product, lang)} | ${brandTitle}`;
        description =
          product.description[lang]?.trim() || product.description.mr;
      }
    } else if (pathname === "/checkout") {
      title = `${t.meta.checkoutTitle} | ${brandTitle}`;
      description = t.meta.checkoutDescription;
    } else if (pathname === "/orders") {
      title = `${t.orders.title} | ${brandTitle}`;
    } else if (pathname === "/search") {
      title = `${t.products.allLabel} | ${brandTitle}`;
    }
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [lang, pathname, products, site, t]);

  // Subscribe to Firebase auth state.
  useEffect(() => {
    const unsub = subscribeAuth((u) => {
      setUser(
        u
          ? {
              uid: u.uid,
              displayName: u.displayName,
              email: u.email,
              photoURL: u.photoURL,
            }
          : null,
      );
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Save cart and wishlist.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, wishlist }),
      );
    } catch {
      // Storage can be unavailable in private mode; the store still works in memory.
    }
  }, [cart, wishlist, hydrated]);

  // Clear a toast after a moment.
  useEffect(() => {
    if (!toast) return;
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3400);
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  // Lock scrolling while the cart drawer is open.
  useEffect(() => {
    if (!cartOpen) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    document.documentElement.classList.add("cart-open");
    lenis?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("cart-open");
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const signInWithGoogle = useCallback(async () => {
    try {
      const u = await firebaseSignIn();
      const next: AuthUser = {
        uid: u.uid,
        displayName: u.displayName,
        email: u.email,
        photoURL: u.photoURL,
      };
      setUser(next);
      return next;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    await firebaseSignOut();
    setUser(null);
  }, []);

  const addToCart = useCallback(
    async (product: Product, variantIndex = 0, qty = 1) => {
      if (!user) {
        try {
          const u = await firebaseSignIn();
          setUser({
            uid: u.uid,
            displayName: u.displayName,
            email: u.email,
            photoURL: u.photoURL,
          });
        } catch {
          showToast(t.common.signInFail);
          return;
        }
      }
      const safeIndex =
        variantIndex >= 0 && variantIndex < product.variants.length
          ? variantIndex
          : 0;
      const id = `${product.slug}__${safeIndex}`;
      setCart((prev) => {
        const existing = prev.find((line) => line.id === id);
        if (existing) {
          return prev.map((line) =>
            line.id === id
              ? { ...line, qty: Math.min(99, line.qty + qty) }
              : line,
          );
        }
        return [...prev, { id, slug: product.slug, variantIndex: safeIndex, qty }];
      });
      // Attractive fly-to-cart animation, then open drawer.
      const name = productName(product, lang);
      setFlyingItem({ image: product.image, name });
      window.setTimeout(() => {
        setFlyingItem(null);
        setCartOpen(true);
      }, 1150);
      showToast(fill(t.products.addedToast, name));
    },
    [showToast, user, firebaseSignIn, lang, t],
  );

  const updateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.id === id
            ? { ...line, qty: Math.min(99, line.qty + delta) }
            : line,
        )
        .filter((line) => line.qty > 0),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    showToast(t.cart.cleared);
  }, [showToast, t]);

  const toggleWishlist = useCallback(
    (slug: string) => {
      const exists = wishlist.includes(slug);
      const product = products.find((p) => p.slug === slug);
      setWishlist(exists ? wishlist.filter((s) => s !== slug) : [...wishlist, slug]);
      const name = product ? productName(product, lang) : t.products.allLabel;
      showToast(
        exists
          ? fill(t.products.wishRemovedToast, name)
          : fill(t.products.wishAddedToast, name),
      );
    },
    [showToast, wishlist, products, lang, t],
  );

  const cartDetails = useMemo<CartDetail[]>(() => {
    const details: CartDetail[] = [];
    for (const line of cart) {
      const product = products.find((p) => p.slug === line.slug);
      if (!product) continue;
      const variant = product.variants[line.variantIndex] ?? product.variants[0];
      if (!variant) continue;
      details.push({ line, product, variant });
    }
    return details;
  }, [cart, products]);

  // Save the cart items and user details in the database for signed-in users.
  useEffect(() => {
    if (!hydrated || !authReady || !user) return;
    // Wait until the catalog is ready so saved items have full details.
    if (!catalogReady) return;
    const items = cartDetails.map(({ line, product, variant }) => ({
      slug: product.slug,
      name: productName(product, lang),
      variantIndex: line.variantIndex,
      variantId: variant.id,
      variantLabel: variantLabel(variant, lang, t),
      price: variant.price,
      qty: line.qty,
      lineTotal: variant.price * line.qty,
    }));
    saveCartToDb({
      userId: user.uid,
      userEmail: user.email ?? undefined,
      userName: user.displayName ?? undefined,
      items,
      itemCount: items.reduce((sum, item) => sum + item.qty, 0),
      total: items.reduce((sum, item) => sum + item.lineTotal, 0),
    }).catch((err) => console.error("Cart save failed", err));
  }, [cart, cartDetails, hydrated, authReady, user, lang, t, catalogReady]);

  // Save the wishlist in the database for signed-in users.
  useEffect(() => {
    if (!hydrated || !authReady || !user || !catalogReady) return;
    const slugs = wishlist.filter((slug) =>
      products.some((p) => p.slug === slug),
    );
    saveWishlistToDb({
      userId: user.uid,
      userEmail: user.email ?? undefined,
      userName: user.displayName ?? undefined,
      slugs,
    }).catch((err) => console.error("Wishlist save failed", err));
  }, [wishlist, products, hydrated, authReady, user, catalogReady]);

  const cartCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () =>
      cartDetails.reduce(
        (sum, item) => sum + item.variant.price * item.line.qty,
        0,
      ),
    [cartDetails],
  );

  const showGroup = useCallback((nextGroup: GroupFilter, scroll = true) => {
    if (nextGroup === "all") {
      setView("all");
      setGroup("all");
    } else {
      setView("all");
      setGroup(nextGroup);
    }
    setQuery("");
    setWishlistOnly(false);
    if (scroll) setTimeout(() => scrollToId("products"), 30);
  }, []);

  const showAll = useCallback((scroll = true) => {
    setView("all");
    setGroup("all");
    setQuery("");
    setWishlistOnly(false);
    if (scroll) setTimeout(() => scrollToId("products"), 30);
  }, []);

  const showFeatured = useCallback((scroll = false) => {
    setView("featured");
    setGroup("all");
    setQuery("");
    setWishlistOnly(false);
    if (scroll) setTimeout(() => scrollToId("products"), 30);
  }, []);

  const showWishlist = useCallback((scroll = true) => {
    setWishlistOnly(true);
    setView("all");
    setGroup("all");
    setQuery("");
    if (scroll) setTimeout(() => scrollToId("products"), 30);
  }, []);

  const toggleWishlistView = useCallback(() => {
    if (wishlistOnly) {
      setWishlistOnly(false);
      setView("featured");
      setGroup("all");
      setQuery("");
      return;
    }
    setWishlistOnly(true);
    setView("all");
    setGroup("all");
    setQuery("");
    setTimeout(() => scrollToId("products"), 30);
  }, [wishlistOnly]);

  const submitSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) {
        showAll(true);
        return;
      }
      setQuery(trimmed);
      setView("all");
      setGroup("all");
      setWishlistOnly(false);
      setTimeout(() => scrollToId("products"), 30);
    },
    [showAll],
  );

  const clearFilters = useCallback((scroll = false) => {
    setQuery("");
    setView("featured");
    setGroup("all");
    setWishlistOnly(false);
    if (scroll) setTimeout(() => scrollToId("products"), 30);
  }, []);

  const displayedProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products;
    if (q) {
      list = list.filter((p) =>
        [
          p.name.mr,
          p.name.hi,
          p.name.en,
          p.line2?.mr ?? "",
          p.line2?.hi ?? "",
          p.line2?.en ?? "",
          p.groups.join(" "),
          p.description.mr,
          p.description.hi,
          p.description.en,
          p.keywords.join(" "),
          p.variants.map((v) => v.id).join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    } else if (wishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.slug));
    } else if (group.startsWith("item:")) {
      const slug = group.slice(5);
      list = list.filter((p) => p.slug === slug);
    } else if (group.startsWith("cat:")) {
      const slug = group.slice(4);
      const category = customCategories.find((c) => c.slug === slug);
      list = category
        ? list.filter((p) => category.productSlugs.includes(p.slug))
        : [];
    } else if (group !== "all" && isGroupKey(group)) {
      list = list.filter((p) => p.groups.includes(group));
    } else if (view === "featured") {
      list = list.filter((p) => p.featured);
    }
    return list;
  }, [group, query, view, wishlist, wishlistOnly, products, customCategories]);

  const isFiltered = useMemo(
    () =>
      query.trim().length > 0 ||
      wishlistOnly ||
      group !== "all" ||
      view === "all",
    [group, query, view, wishlistOnly],
  );

  const activeFilterLabel = useMemo(() => {
    if (query.trim()) return fill(t.products.queryResults, query.trim());
    if (wishlistOnly) return t.products.wishlistLabel;
    if (group.startsWith("item:")) {
      const product = products.find((p) => p.slug === group.slice(5));
      return product ? productName(product, lang) : t.products.allLabel;
    }
    if (group.startsWith("cat:")) {
      const category = customCategories.find((c) => c.slug === group.slice(4));
      return category
        ? customCategoryName(category, lang)
        : t.products.allLabel;
    }
    if (group !== "all" && isGroupKey(group)) {
      return t.products.groupLabels[group];
    }
    if (view === "all") return t.products.allLabel;
    return t.products.featuredLabel;
  }, [group, query, view, wishlistOnly, products, customCategories, t, lang]);

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      cartDetails,
      cartCount,
      cartTotal,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      cartOpen,
      openCart,
      closeCart,

      user,
      authReady,
      signInWithGoogle,
      signOutUser,

      flyingItem,

      wishlist,
      toggleWishlist,
      toast,
      showToast,
      query,
      setQuery,
      submitSearch,
      group,
      view,
      wishlistOnly,
      products,
      hiddenDemoIds,
      catalogReady,
      customCategories,
      banners,
      site,
      lang,
      setLang,
      t,
      displayedProducts,
      activeFilterLabel,
      isFiltered,
      showGroup,
      showAll,
      showFeatured,
      showWishlist,
      toggleWishlistView,
      clearFilters,
    }),
    [
      cart,
      cartDetails,
      cartCount,
      cartTotal,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      cartOpen,
      openCart,
      closeCart,

      user,
      authReady,
      signInWithGoogle,
      signOutUser,

      flyingItem,

      wishlist,
      toggleWishlist,
      toast,
      showToast,
      query,
      submitSearch,
      group,
      view,
      wishlistOnly,
      products,
      hiddenDemoIds,
      catalogReady,
      customCategories,
      banners,
      site,
      lang,
      setLang,
      t,
      displayedProducts,
      activeFilterLabel,
      isFiltered,
      showGroup,
      showAll,
      showFeatured,
      showWishlist,
      toggleWishlistView,
      clearFilters,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

/** Like useStore, but returns null outside StoreProvider (admin panel). */
export function useOptionalStore(): StoreValue | null {
  return useContext(StoreContext);
}

import { useCallback, useEffect, useRef, useState } from "react";

export type ImportedCookieState = "banner" | "modal" | "hidden";

const COOKIE_STORAGE_KEY = "gumpro-cookie-preferences";

export function useImportedShell() {
  const [cookieState, setCookieState] = useState<ImportedCookieState>("banner");
  const [analyticsCookies, setAnalyticsCookies] = useState(false);
  const [marketingCookies, setMarketingCookies] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const wasNavOpen = useRef(false);
  const wasCartOpen = useRef(false);
  const wereFiltersOpen = useRef(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(COOKIE_STORAGE_KEY)) setCookieState("hidden");
    } catch {
      // Storage can be unavailable in a restricted browser; the banner still works.
    }
  }, []);

  const closeNav = useCallback(() => setNavOpen(false), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeFilters = useCallback(() => setFiltersOpen(false), []);
  const closeCookieModal = useCallback(() => setCookieState("banner"), []);

  const saveCookieChoice = useCallback((choice: "all" | "none" | "custom") => {
    if (choice === "all") {
      setAnalyticsCookies(true);
      setMarketingCookies(true);
    } else if (choice === "none") {
      setAnalyticsCookies(false);
      setMarketingCookies(false);
    }
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify({ choice, savedAt: Date.now() }));
    } catch {
      // The visible choice still applies when storage is unavailable.
    }
    setCookieState("hidden");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen);
    return () => document.body.classList.remove("nav-open");
  }, [navOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (cookieState === "modal") setCookieState("banner");
      else if (filtersOpen) setFiltersOpen(false);
      else if (cartOpen) setCartOpen(false);
      else if (navOpen) setNavOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, cookieState, filtersOpen, navOpen]);

  useEffect(() => {
    if (wasNavOpen.current && !navOpen) document.getElementById("navToggle")?.focus();
    wasNavOpen.current = navOpen;
  }, [navOpen]);

  useEffect(() => {
    if (wasCartOpen.current && !cartOpen) document.getElementById("cartToggle")?.focus();
    wasCartOpen.current = cartOpen;
  }, [cartOpen]);

  useEffect(() => {
    if (wereFiltersOpen.current && !filtersOpen) {
      document.querySelector<HTMLElement>('[aria-controls="gp2cat-filtros"]')?.focus();
    }
    wereFiltersOpen.current = filtersOpen;
  }, [filtersOpen]);

  return {
    analyticsCookies,
    cartOpen,
    closeCart,
    closeCookieModal,
    closeFilters,
    closeNav,
    cookieState,
    filtersOpen,
    marketingCookies,
    navOpen,
    openCart: () => {
      setNavOpen(false);
      setCartOpen(true);
    },
    openCookiePreferences: () => setCookieState("modal"),
    openFilters: () => setFiltersOpen(true),
    saveCookieChoice,
    setAnalyticsCookies,
    setMarketingCookies,
    toggleNav: () => {
      setCartOpen(false);
      setNavOpen((open) => !open);
    },
  };
}

export function useImportedNotify() {
  const [notifyProduct, setNotifyProduct] = useState<string | null>(null);
  const notifyEmailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (notifyProduct) notifyEmailRef.current?.focus();
  }, [notifyProduct]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotifyProduct(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return {
    notifyEmailRef,
    notifyProduct,
    closeNotify: () => setNotifyProduct(null),
    openNotify: (product: string) => setNotifyProduct(product),
  };
}

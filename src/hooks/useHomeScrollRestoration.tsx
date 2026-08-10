import { useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef } from "react";

const STORAGE_KEY = "home-scroll-position";

function isHomeRoute(pathname: string) {
  return pathname === "/";
}

function getStoredHomeScrollPosition() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedValue = window.sessionStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return null;
    }

    const parsedValue = JSON.parse(storedValue) as { scrollY?: number } | null;

    return typeof parsedValue?.scrollY === "number" ? parsedValue.scrollY : null;
  } catch {
    return null;
  }
}

function saveHomeScrollPosition(scrollY: number) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ scrollY }));
  } catch {
    // Ignore storage errors to avoid breaking navigation.
  }
}

export function HomeScrollRestoration() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash ?? "" });
  const isHome = isHomeRoute(pathname);
  const hasHash = hash.length > 0;
  const previousPathnameRef = useRef<string | null>(null);
  const lastKnownScrollYRef = useRef(0);
  const persistFrameRef = useRef<number | null>(null);
  const restoreFrameRef = useRef<number | null>(null);
  const hasRestoredRef = useRef(false);

  const persistCurrentPosition = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    const nextScrollY = window.scrollY;

    if (Number.isFinite(nextScrollY)) {
      lastKnownScrollYRef.current = nextScrollY;
      saveHomeScrollPosition(nextScrollY);
    }
  }, []);

  const schedulePersist = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (persistFrameRef.current !== null) {
      return;
    }

    persistFrameRef.current = window.requestAnimationFrame(() => {
      persistFrameRef.current = null;
      persistCurrentPosition();
    });
  }, [persistCurrentPosition]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const previousScrollRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const onScroll = () => {
      schedulePersist();
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome, schedulePersist]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (previousPathnameRef.current === "/" && pathname !== "/") {
      persistCurrentPosition();
    }

    if (previousPathnameRef.current !== "/" && pathname === "/") {
      hasRestoredRef.current = false;
    }

    previousPathnameRef.current = pathname;
  }, [pathname, persistCurrentPosition]);

  useEffect(() => {
    if (!isHome || hasRestoredRef.current) {
      return;
    }

    // If navigation targets a section (/#hash), let native anchor scrolling happen.
    if (hasHash) {
      hasRestoredRef.current = true;
      return;
    }

    const storedScrollY = getStoredHomeScrollPosition();

    if (storedScrollY === null) {
      hasRestoredRef.current = true;
      return;
    }

    let attempts = 0;
    const maxAttempts = 24;

    const tryRestore = () => {
      attempts += 1;
      window.scrollTo({ top: storedScrollY, behavior: "auto" });

      const reachedTarget = Math.abs(window.scrollY - storedScrollY) <= 1;

      if (reachedTarget || attempts >= maxAttempts) {
        lastKnownScrollYRef.current = window.scrollY;
        hasRestoredRef.current = true;
        return;
      }

      restoreFrameRef.current = window.requestAnimationFrame(tryRestore);
    };

    restoreFrameRef.current = window.requestAnimationFrame(tryRestore);

    return () => {
      if (restoreFrameRef.current !== null) {
        window.cancelAnimationFrame(restoreFrameRef.current);
        restoreFrameRef.current = null;
      }
    };
  }, [hasHash, isHome]);

  return null;
}

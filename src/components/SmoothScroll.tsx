"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import { usePathname } from "@/i18n/routing";

interface SmoothScrollProps {
  children: ReactNode;
}

function findHashTarget(hash: string): HTMLElement | null {
  const rawId = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!rawId) return null;

  let decodedId = rawId;
  try {
    decodedId = decodeURIComponent(rawId);
  } catch {
    decodedId = rawId;
  }

  return (
    document.getElementById(decodedId) ??
    document.querySelector<HTMLElement>(`#${CSS.escape(decodedId)}`)
  );
}

/**
 * Lenis smooth wheel wrapper with tab-visibility pause, reduced-motion respect, and hash navigation.
 */
function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;

    if (prefersReducedMotion || isTouchDevice) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      autoRaf: false,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    let animationFrameId = 0;

    function raf(time: number) {
      if (document.hidden) {
        animationFrameId = 0;
        return;
      }
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    function startRaf() {
      if (animationFrameId) return;
      lenis.time = performance.now();
      animationFrameId = requestAnimationFrame(raf);
    }

    function stopRaf() {
      if (!animationFrameId) return;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    }

    function onVisibilityChange() {
      if (document.hidden) {
        stopRaf();
      } else {
        startRaf();
      }
    }

    if (!document.hidden) {
      startRaf();
    }

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopRaf();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let scrollTimerId: number | undefined;

    const handleScrollToHash = (hash: string) => {
      if (!hash) return;
      if (scrollTimerId !== undefined) {
        window.clearTimeout(scrollTimerId);
      }

      scrollTimerId = window.setTimeout(() => {
        scrollTimerId = undefined;
        const element = findHashTarget(hash);
        if (!element) return;

        if (lenisRef.current) {
          lenisRef.current.scrollTo(element, { offset: -80, duration: 0.8 });
        } else {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          element.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        }
      }, 80);
    };

    if (window.location.hash) {
      handleScrollToHash(window.location.hash);
    }

    const onHashChange = () => {
      if (window.location.hash) {
        handleScrollToHash(window.location.hash);
      }
    };

    const onAnchorClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (
        !anchor ||
        !anchor.href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      try {
        const url = new URL(anchor.href);
        if (
          url.origin === window.location.origin &&
          url.pathname === window.location.pathname &&
          url.hash
        ) {
          e.preventDefault();
          window.history.pushState(null, "", url.href);
          handleScrollToHash(url.hash);
        }
      } catch {
        return;
      }
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onAnchorClick);
    return () => {
      if (scrollTimerId !== undefined) {
        window.clearTimeout(scrollTimerId);
      }
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onAnchorClick);
    };
  }, [pathname]);

  return <>{children}</>;
}

export default SmoothScroll;

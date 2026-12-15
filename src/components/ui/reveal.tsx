"use client";

import { ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}

type RevealObserverHandler = (entry: IntersectionObserverEntry) => void;

const handlers = new WeakMap<Element, RevealObserverHandler>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const handler = handlers.get(entry.target);
          if (handler) {
            handler(entry);
          }
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 },
    );
  }
  return sharedObserver;
}

function syncElementRevealState(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  const isVisibleNow = rect.bottom > 0 && rect.top < viewHeight;

  if (isVisibleNow) {
    el.setAttribute("data-reveal-state", "in");
  } else if (rect.top >= viewHeight) {
    el.setAttribute("data-reveal-state", "out-below");
  } else {
    el.setAttribute("data-reveal-state", "out-above");
  }
}

/**
 * Bidirectional viewport blur-fade wrapper that gently focuses sections in on entry and softens them on exit.
 */
export function Reveal({ children, className, as = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      el.setAttribute("data-reveal-state", "in");
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      el.setAttribute("data-reveal-state", "in");
      return;
    }

    syncElementRevealState(el);

    handlers.set(el, (entry) => {
      if (entry.isIntersecting) {
        el.setAttribute("data-reveal-state", "in");
      } else if (entry.boundingClientRect.top > 0) {
        el.setAttribute("data-reveal-state", "out-below");
      } else {
        el.setAttribute("data-reveal-state", "out-above");
      }
    });
    observer.observe(el);

    const onHashChange = () => {
      window.requestAnimationFrame(() => syncElementRevealState(el));
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("hashchange", onHashChange);
      handlers.delete(el);
      observer.unobserve(el);
    };
  }, []);

  const Component = as;

  return (
    <Component ref={ref} className={cn("reveal-item", className)}>
      {children}
    </Component>
  );
}

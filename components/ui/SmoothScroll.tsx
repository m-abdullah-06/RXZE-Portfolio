"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Wraps the page in Lenis-driven momentum scrolling.
 * Respects prefers-reduced-motion by simply not initializing.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });

    // expose lenis instance for programmatic scrolling (Header clicks)
    (window as any).__lenis = lenis;

    let raf: number;
    function tick(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    // If the page was opened with a hash (e.g. /#home), scroll to it once Lenis is ready
    if (window.location.hash) {
      const hash = window.location.hash;
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target instanceof HTMLElement) {
          lenis.scrollTo(target, { offset: -80 });
          try {
            history.replaceState(null, "", window.location.pathname + window.location.search);
          } catch (e) {}
        } else if (target) {
          // fallback for non-HTMLElement nodes
          try {
            (target as Element).scrollIntoView({ behavior: "smooth" });
          } catch (e) {}
        }
      }, 120);
    }

    // If a sessionStorage scroll target was set (via Header), scroll to it and then clear the marker
    try {
      const marker = sessionStorage.getItem("scrollTo");
      if (marker) {
        setTimeout(() => {
          const target = document.querySelector(marker);
          if (target instanceof HTMLElement) {
            lenis.scrollTo(target, { offset: -80 });
          } else if (target) {
            try {
              (target as Element).scrollIntoView({ behavior: "smooth" });
            } catch (e) {}
          }
          try {
            sessionStorage.removeItem("scrollTo");
          } catch (e) {}
        }, 150);
      }
    } catch (e) {}

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      try {
        delete (window as any).__lenis;
      } catch (e) {
        (window as any).__lenis = undefined;
      }
    };
  }, []);

  return <>{children}</>;
}

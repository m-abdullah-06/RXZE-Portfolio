"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MagneticButton from "@/components/ui/MagneticButton";
import { nav, brand } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "backdrop-blur-md bg-bg/75 border-b border-border" : ""
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#home"
          data-cursor="link"
          className="font-display text-lg font-bold tracking-tight"
        >
          {brand.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const isAnchor = item.href.startsWith("#");
            const displayHref = isAnchor ? `/${item.href}` : item.href;
            return (
              <a
                  key={item.href}
                  href={displayHref}
                  data-cursor="link"
                  onClick={(e) => {
                    if (isAnchor) {
                      e.preventDefault();
                      const target = document.querySelector(item.href);
                      const lenis = (window as any).__lenis;
                      if (window.location.pathname === "/" && target) {
                        if (lenis) {
                          lenis.scrollTo(target, { offset: -80 });
                        } else {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                      } else {
                        // set a temporary session marker and navigate to home without a hash
                        try {
                          sessionStorage.setItem("scrollTo", item.href);
                        } catch (err) {}
                        (async () => {
                          try {
                            await router.push("/");
                          } catch (err) {
                            window.location.href = "/";
                          }
                        })();
                      }
                    }
                  }}
                className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <ThemeToggle />
          <MagneticButton href="#contact">Book a call</MagneticButton>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }}
              className="h-px w-5 bg-ink"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }}
              className="h-px w-5 bg-ink"
            />
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-col gap-1 border-t border-border bg-bg px-6 py-4 md:hidden"
        >
          {nav.map((item) => {
            const isAnchor = item.href.startsWith("#");
            const displayHref = isAnchor ? `/${item.href}` : item.href;
            return (
              <a
                key={item.href}
                href={displayHref}
                onClick={(e) => {
                  setOpen(false);
                  if (isAnchor) {
                    e.preventDefault();
                    const target = document.querySelector(item.href);
                    const lenis = (window as any).__lenis;
                    if (window.location.pathname === "/" && target) {
                      if (lenis) {
                        lenis.scrollTo(target, { offset: -80 });
                      } else {
                        target.scrollIntoView({ behavior: "smooth" });
                      }
                    } else {
                      try {
                        sessionStorage.setItem("scrollTo", item.href);
                      } catch (err) {}
                      (async () => {
                        try {
                          await router.push("/");
                        } catch (err) {
                          window.location.href = "/";
                        }
                      })();
                    }
                  }
                }}
                className="py-3 font-mono text-sm uppercase tracking-[0.12em] text-ink-muted"
              >
                {item.label}
              </a>
            );
          })}
        </motion.nav>
      )}
    </motion.header>
  );
}

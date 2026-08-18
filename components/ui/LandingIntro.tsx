"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { brand } from "@/lib/data";

export default function LandingIntro({ duration = 1400 }: { duration?: number }) {
  const [show, setShow] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReduced(reduced);
    if (reduced) {
      setShow(false);
      return;
    }

    const timeout = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timeout);
  }, [duration]);

  // Notify the app when the intro is finished so other components can animate in.
  useEffect(() => {
    if (!show) {
      try {
        // mark a global flag so components that mount after the event can check
        // it and start animations immediately.
        (window as any).__introFinished = true;
        window.dispatchEvent(new Event("intro:finished"));
      } catch (e) {}
    }
  }, [show]);

  if (!show) return null;

  // Invert the visual appearance of the intro relative to the global theme by
  // swapping the document color variables: use `--ink` as the overlay
  // background and `--bg` as the text color so the intro appears as the
  // opposite theme.
  const overlayStyle: React.CSSProperties = {
    background: "var(--ink)",
    color: "var(--bg)",
  };

  const mutedStyle: React.CSSProperties = {
    color: "color-mix(in oklab, var(--bg) 68%, transparent)",
  };

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center"
      style={overlayStyle}
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.6, delay: (duration - 600) / 1000 }}
        className="flex flex-col items-center justify-center"
      >
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="font-display text-5xl font-bold"
          style={{ color: "var(--bg)" }}
        >
          {brand.name}
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-3 text-sm"
          style={mutedStyle}
        >
          {brand.tagline}
        </motion.p>
      </motion.div>
    </div>
  );
}

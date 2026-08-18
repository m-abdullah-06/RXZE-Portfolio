"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Contextual custom cursor.
 * - Small dot follows the pointer with tight spring physics.
 * - A trailing ring follows with looser physics for a "drag" feel.
 * - Hovering [data-cursor="view"] elements expands the ring and reveals a label.
 * - Hovering [data-cursor="link"] elements shrinks to a tight magnetic dot.
 * - Automatically disabled on touch / coarse-pointer devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<"default" | "view" | "link">(
    "default"
  );

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.2 });

  const frame = useRef<number | null>(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!canHover) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time device-capability check unavailable during SSR
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
      });
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest("[data-cursor]");
      if (!target) {
        setVariant("default");
        setLabel(null);
        return;
      }
      const kind = target.getAttribute("data-cursor");
      const text = target.getAttribute("data-cursor-label");
      setVariant(kind === "link" ? "link" : "view");
      setLabel(text ?? null);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-custom-cursor");
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = variant === "view" ? 96 : variant === "link" ? 44 : 32;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full bg-transparent"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: "-50%",
          translateY: "-50%",
          borderWidth: 2,
          borderStyle: "solid",
          borderColor: "var(--cursor-ring)",
          boxShadow: "0 8px 28px rgba(0,0,0,0.18), 0 0 0 2px var(--cursor-outline)",
        }}
        transition={{ type: "tween" }}
        animate={{ width: ringSize, height: ringSize }}
      >
        {label && (
          <span
            className="font-mono text-[10px] uppercase tracking-[0.15em] text-center px-1"
            style={{ color: "var(--color-ink)" }}
          >
            {label}
          </span>
        )}
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 rounded-full"
        style={{
          x: dotX,
          y: dotY,
          width: variant === "view" ? 0 : 8,
          height: variant === "view" ? 0 : 10,
          translateX: "-50%",
          translateY: "-50%",
          background: "var(--cursor-dot)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.24), 0 0 0 4px rgba(255,255,255,0.02), 0 0 0 2px var(--cursor-outline)",
        }}
      />
    </div>
  );
}

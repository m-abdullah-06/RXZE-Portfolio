"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function PageWarp({
  active,
  origin,
  color = "var(--color-ink, #000)",
  duration = 0.65,
  onComplete,
}: {
  active: boolean;
  origin: { x: number; y: number };
  color?: string;
  duration?: number;
  onComplete?: () => void;
}) {
  const [diam, setDiam] = useState(2000);

  useEffect(() => {
    function compute() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const d = Math.sqrt(w * w + h * h) * 2;
      setDiam(d);
    }
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  if (!active) return null;

  const left = origin.x - diam / 2;
  const top = origin.y - diam / 2;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration, ease: "easeInOut" }}
        onAnimationComplete={() => onComplete && onComplete()}
        style={{
          position: "absolute",
          left,
          top,
          width: diam,
          height: diam,
          borderRadius: "50%",
          background: color,
        }}
      />
    </div>
  );
}

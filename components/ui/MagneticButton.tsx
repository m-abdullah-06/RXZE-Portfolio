"use client";

import { useRef } from "react";
import type React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  strength?: number;
  bare?: boolean;
}

export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  strength = 0.35,
  bare = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 14, mass: 0.3 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * strength);
    y.set(relY * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const baseClasses = bare
    ? "inline font-mono text-base transition-colors duration-300 hover:underline"
    : "inline-flex items-center justify-center gap-2 rounded-full border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-ink hover:text-bg";

  const content = (
    <motion.span style={{ x: sx, y: sy }} className={clsx(baseClasses, className)}>
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="link"
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      data-cursor="link"
      type="button"
    >
      {content}
    </button>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CircleToggle({
  isOpen,
  onClick,
  label = "Toggle",
}: {
  isOpen: boolean;
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      aria-pressed={isOpen}
      onClick={onClick}
      aria-label={label}
      className="h-10 w-10 rounded-full border border-ink flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
    >
      <motion.span
        initial={false}
        animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.05 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="text-xl"
      >
        {isOpen ? "−" : "+"}
      </motion.span>
    </button>
  );
}

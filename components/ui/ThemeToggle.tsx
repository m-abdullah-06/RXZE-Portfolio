"use client";

import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-cursor="link"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="relative flex h-7 w-14 items-center rounded-full border border-ink px-1"
    >
      <motion.span
        className="absolute h-5 w-5 rounded-full bg-ink"
        animate={{ x: isDark ? 26 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}

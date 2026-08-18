"use client";

import React from "react";

type IconName = "star" | "production" | "screen" | "illustration";

export default function Icon({ name, className = "h-8 w-8" }: { name: IconName; className?: string }) {
  switch (name) {
    case "star":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <path d="M12 2.5l2.5 5 5.5.8-4 3.9.9 5.2L12 16.8 6.1 18.4l.9-5.2-4-3.9 5.5-.8L12 2.5z" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "production":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1" />
          <circle cx="8" cy="12" r="1.4" fill="currentColor" />
          <path d="M14 9v6" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "screen":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <rect x="3" y="4" width="18" height="12" rx="1" stroke="currentColor" strokeWidth="1" />
          <rect x="7" y="16" width="10" height="2" rx="1" fill="currentColor" />
        </svg>
      );
    case "illustration":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
          <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1" />
          <path d="M3 21c3-4 6-6 10-6s7 2 8 6" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    default:
      return null;
  }
}

export { Icon };

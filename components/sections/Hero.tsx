"use client";

import { useEffect } from "react";
import { motion, type Variants, useAnimation } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { brand } from "@/lib/data";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const line: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: EASE_OUT },
  },
};

export default function Hero() {
  const headlineControls = useAnimation();
  const labelControls = useAnimation();
  const contentControls = useAnimation();

  useEffect(() => {
    const onIntro = () => {
      // start headline (staggered lines)
      headlineControls.start("show");
      // start small label and content with their own timing
      labelControls.start({ opacity: 1, transition: { duration: 0.6, delay: 0.1 } });
      contentControls.start({ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.7, ease: EASE_OUT } });
    };

    window.addEventListener("intro:finished", onIntro);
    // if the intro already finished before this component mounted, start immediately
    if ((window as any).__introFinished) onIntro();
    return () => window.removeEventListener("intro:finished", onIntro);
  }, [headlineControls, labelControls, contentControls]);

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pb-24"
    >
      {/* ambient signature shape */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-24 h-[420px] w-[420px] rounded-full opacity-[0.15] blur-3xl md:h-[560px] md:w-[560px]"
        style={{ background: "var(--accent)" }}
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={labelControls}
        className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted"
      >
        (Video Editor &amp; Motion designer — RXZE)
      </motion.p>

      <motion.h1
        variants={container}
        initial="hidden"
        animate={headlineControls}
        className="font-display max-w-5xl text-balance text-[clamp(2.4rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-tight"
      >
        <span className="block overflow-hidden">
          <motion.span variants={line} className="block">
            {brand.tagline}
          </motion.span>
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={contentControls}
        className="mt-8 flex max-w-xl flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <p className="text-base text-ink-muted md:text-lg">
          <em className="italic">"{brand.subcopy}"</em>
        </p>
        <MagneticButton href="#contact" className="shrink-0 font-bold">
          Contact
        </MagneticButton>
      </motion.div>
    </section>
  );
}

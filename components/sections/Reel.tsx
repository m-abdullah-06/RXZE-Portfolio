"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

export default function Reel() {
  return (
    <section className="px-6 md:px-10">
      <Reveal>
        <motion.div
          data-cursor="view"
          data-cursor-label="Play reel"
          className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface"
        >
          {/* Placeholder for an autoplaying muted showreel video.
              Swap this block for a <video> element pointing at your own asset. */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/30">
              <div className="ml-1 h-0 w-0 border-y-8 border-l-[14px] border-y-transparent border-l-ink" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              Reel placeholder — drop your showreel .mp4 here
            </p>
          </div>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/10 to-transparent"
          />
        </motion.div>
      </Reveal>
    </section>
  );
}

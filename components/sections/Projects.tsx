"use client";

import { useState, useEffect } from "react";
import type React from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";
import { useRouter } from "next/navigation";
import PageWarp from "@/components/ui/PageWarp";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Projects() {
  const router = useRouter();
  const [isWarping, setIsWarping] = useState(false);
  const [warpOrigin, setWarpOrigin] = useState({ x: 0, y: 0 });
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  function handleAllProjects(e: React.MouseEvent) {
    // capture click position to use as warp origin
    const clickX = e.clientX;
    const clickY = e.clientY;
    setWarpOrigin({ x: clickX, y: clickY });

    // clear any existing hash to avoid navigating with anchors
    try {
      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (err) {
      // ignore
    }

    if (prefersReduced) {
      // skip warp for reduced motion
      router.push("/projects");
      return;
    }

    setIsWarping(true);
  }

  return (
    <section id="work" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1] tracking-tight text-ink scroll-mt-28">
            Selected work
          </h2>
        </Reveal>

        <div className="flex items-center gap-6">
          

          <Reveal delay={0.1}>
            <MagneticButton onClick={handleAllProjects} className="rounded-md border-border">
              All Projects
            </MagneticButton>
          </Reveal>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.filter(p => p.featured).map((project, i) => (
          <Reveal key={project.id} delay={i * 0.05}>
            <button
              type="button"
              data-cursor="view"
              data-cursor-label="View project"
              className="group block w-full text-left overflow-hidden rounded-lg border border-border bg-bg"
            >
              <div
                className="w-full aspect-square overflow-hidden"
                style={{ backgroundColor: "var(--color-surface-2)" }}
              >
                {project.videoSrc ? (
                  <video
                    src={project.videoSrc}
                    poster={project.poster}
                    playsInline
                    muted
                    loop
                    preload="metadata"
                    autoPlay={!prefersReduced}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div style={{ background: project.color }} className="w-full h-full" />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{project.description}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* warp overlay */}
      <PageWarp
        active={isWarping}
        origin={warpOrigin}
        color="var(--color-bg, #fff)"
        duration={0.65}
        onComplete={() => {
          try {
            if (window.location.hash) {
              history.replaceState(null, "", window.location.pathname + window.location.search);
            }
          } catch (err) {}
          router.push("/projects");
        }}
      />
    </section>
  );
}

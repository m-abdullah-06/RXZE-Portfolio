"use client";

import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";

export default function AllProjects() {
  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mb-12">
        <Reveal>
          <h1 className="font-display text-[clamp(2rem,6vw,5rem)] font-bold text-ink scroll-mt-28">All Projects</h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-xl text-ink-muted">
            A full gallery of our work. Click any project to view more details.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <button
              type="button"
              data-cursor="view"
              data-cursor-label="Open"
              className="group block w-full text-left overflow-hidden rounded-lg border border-border bg-white"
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
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div style={{ background: project.color }} className="w-full h-full" />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-black">{project.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{project.description}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

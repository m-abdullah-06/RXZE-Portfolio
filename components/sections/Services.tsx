"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/lib/data";
import Icon from "@/components/ui/Icons";
import CircleToggle from "@/components/ui/CircleToggle";
import { motion, AnimatePresence } from "framer-motion";

export default function Services() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="relative px-6 py-28 md:px-10 md:py-40 services-locked"
      style={{
        backgroundImage: "url('/red-paint-wall-background-texture.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" aria-hidden />

      <div className="relative z-10 mb-12 text-center">
        <Reveal>
          <div className="flex items-center justify-center">
            <div className="absolute left-6 top-2 hidden md:block text-sm text-ink-muted">What we do</div>
            <h2 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[1] tracking-tight text-ink">
              Services.
            </h2>
          </div>
        </Reveal>
      </div>

      <div className="relative z-10 flex flex-col">
        {services.map((service, i) => {
          const isOpen = open === service.number;
          return (
            <Reveal key={service.number} delay={i * 0.05}>
              <div className="grid grid-cols-1 md:grid-cols-[100px_1fr_240px_80px] items-start gap-6 border-t border-border py-8">
                <div className="text-left">
                  <span className="font-mono text-sm text-ink-muted">({service.number})</span>
                </div>

                <div>
                  <div className="flex items-start gap-4">
                    {service.icon ? (
                      <Icon name={service.icon as any} className="h-10 w-10 text-ink-muted" />
                    ) : null}
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm text-ink-muted">{service.description}</p>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.ul
                        id={`service-${service.number}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="mt-6 max-w-2xl text-sm text-ink-muted list-disc list-inside overflow-hidden"
                      >
                        {service.items.map((it, idx) => (
                          <li key={idx}>{it}</li>
                        ))}
                      </motion.ul>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="hidden md:flex items-start md:items-center md:justify-start">
                  <div className="flex flex-wrap gap-2">
                    {service.categories?.map((c, idx) => (
                      <span key={idx} className="inline-block rounded-full border border-border px-3 py-1 text-sm text-ink-muted">{c}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <CircleToggle
                    isOpen={isOpen}
                    onClick={() => setOpen(isOpen ? null : service.number)}
                    label={`Toggle ${service.title}`}
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

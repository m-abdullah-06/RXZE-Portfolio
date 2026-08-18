import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="notes" className="bg-surface px-6 py-28 md:px-10 md:py-40">
      <Reveal>
        <h2 className="mb-16 font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1] tracking-tight">
          Kind words
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name + i} delay={i * 0.06}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-bg p-8">
              <p className="font-display text-lg leading-snug tracking-tight md:text-xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-8">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                  {t.role}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

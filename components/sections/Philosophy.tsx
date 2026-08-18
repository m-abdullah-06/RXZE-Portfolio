import Reveal from "@/components/ui/Reveal";

export default function Philosophy() {
  return (
    <section className="border-y border-border px-16 py-30 md:px-10 md:py-32">
      <Reveal>
        <p className="mx-auto max-w-3xl px-6 md:px-12 text-balance text-center font-display text-[clamp(1rem,2.2vw,1.5rem)] font-semibold leading-[1.25] tracking-tight">
            <em className="italic">"Rxze is a motion designer and video editor focused on movement, rhythm, and visual storytelling. From smooth animations and clean edits to expressive motion design, the work is built around making every frame feel intentional. Always exploring new ways to make ideas move."</em>
        </p>
      </Reveal>
    </section>
  );
}

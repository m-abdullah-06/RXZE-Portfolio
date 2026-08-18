import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { contact, brand } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink text-bg"
    >
      <div className="mx-auto max-w-[1400px] px-6 pt-28 pb-16 md:px-10 md:pt-40">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-bg/50">
            (Contact)
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="font-display text-balance text-[clamp(2rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight">
            Let&apos;s start
            <br />
            something.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-base text-bg/60">
            Placeholder line inviting people to reach out about a project.
            Replace with your own call to action.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10">
            <MagneticButton
              href={`mailto:${contact.email}`}
              className="!border-bg !text-bg hover:!bg-bg hover:!text-ink"
            >
              {contact.email}
            </MagneticButton>
          </div>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-bg/15 pt-10 text-sm text-bg/60 md:grid-cols-4">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-bg/40">
              Phone
            </p>
            <p>{contact.phone}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-bg/40">
              Address
            </p>
            <p>{contact.address}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-bg/40">
              Lead
            </p>
            <p>{contact.lead.name}</p>
            <p className="text-bg/40">{contact.lead.email}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-bg/40">
              Follow
            </p>
            <div className="flex flex-col gap-1">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  data-cursor="link"
                  className="w-fit transition-colors hover:text-bg"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-bg/15 pt-6 text-xs text-bg/40 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {brand.fullName}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" data-cursor="link" className="hover:text-bg/70">
              Privacy Policy
            </a>
            <a href="#" data-cursor="link" className="hover:text-bg/70">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

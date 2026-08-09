import { Reveal } from "./Reveal";
import bg from "@/assets/cta-columns.jpg";

export function ConsultationCTA() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={bg}
          alt=""
          aria-hidden
          loading="lazy"
          width={1920}
          height={800}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1A2B]/95 via-[#0F1A2B]/85 to-[#0F1A2B]/70" />
      </div>

      <div className="container-prose py-24 md:py-32 text-paper">
        <Reveal>
          <span className="eyebrow !text-brass-soft">Engage Counsel</span>
          <h2 className="h-section mt-5 max-w-3xl">
            Discuss your matter<br />
            <em className="not-italic text-brass-soft">in confidence.</em>
          </h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="mailto:info@skcolaw.com"
              className="inline-flex items-center gap-3 bg-brass px-7 py-4 text-[12px] tracking-[0.22em] uppercase text-ink hover:bg-paper transition-colors"
            >
              Request Consultation <span aria-hidden>→</span>
            </a>
            <a
              href="tel:+924237235480"
              className="inline-flex items-center gap-3 border border-paper/40 px-7 py-4 text-[12px] tracking-[0.22em] uppercase text-paper hover:border-paper hover:bg-paper/10 transition-colors"
            >
              +92 42 3723 5480
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

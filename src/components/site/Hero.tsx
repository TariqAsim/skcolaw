import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero-library.jpg";
import lincolnsLibrary from "@/assets/lincolns-inn-library.jpeg";
import justiceSepia from "@/assets/justice-sepia.jpeg";
import supreme from "@/assets/court-supreme.jpeg";
import shariat from "@/assets/court-shariat.jpeg";
import lahoreHC from "@/assets/court-lahore-hc.jpeg";
import islamabadHC from "@/assets/court-islamabad-hc.jpeg";
import peshawarHC from "@/assets/court-peshawar-hc.jpeg";
import balochistanHC from "@/assets/court-balochistan-hc.jpeg";
import lincolns from "@/assets/court-lincolns-inn.jpeg";

// `lead` renders in paper white, `accent` in brass italic. Court slides carry
// only an accent, so their name sets in brass throughout.
const SLIDES: { src: string; lead?: string; accent: string; alt: string }[] = [
  { src: heroImg, lead: "A Legacy", accent: "refined over generations.", alt: "Classical law library at dusk" },
  { src: lincolnsLibrary, lead: "Experience, Integrity,", accent: "Results", alt: "The Library at Lincoln's Inn, London" },
  { src: justiceSepia, lead: "Trusted legal counsel.", accent: "Proven Advocacy.", alt: "Scales of justice, gavel and bound law reports" },
  { src: supreme, accent: "Supreme Court of Pakistan", alt: "Supreme Court of Pakistan" },
  { src: shariat, accent: "Federal Shariat Court of Pakistan", alt: "Federal Shariat Court of Pakistan" },
  { src: lahoreHC, accent: "Lahore High Court", alt: "Lahore High Court" },
  { src: islamabadHC, accent: "Islamabad High Court", alt: "Islamabad High Court" },
  { src: peshawarHC, accent: "Peshawar High Court", alt: "Peshawar High Court" },
  { src: balochistanHC, accent: "Balochistan High Court", alt: "Balochistan High Court" },
  { src: lincolns, accent: "Lincoln's Inn, London", alt: "Lincoln's Inn, London" },
];

const label = (s: (typeof SLIDES)[number]) => [s.lead, s.accent].filter(Boolean).join(" ");

const INTERVAL_MS = 5500;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setI(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(i - 1);
      else if (e.key === "ArrowRight") go(i + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);

  const slide = SLIDES[i];

  return (
    <section
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="sync">
          <motion.img
            key={i}
            src={slide.src}
            alt={slide.alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: 8, ease: "easeOut" } }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1A2B]/80 via-[#0F1A2B]/65 to-[#0F1A2B]/95" />
      </div>

      <div className="container-prose relative flex min-h-[88vh] flex-col justify-end pt-32 pb-24 text-paper">
        <AnimatePresence mode="wait">
          <motion.h1
            key={i}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display max-w-4xl text-[clamp(2.5rem,6.5vw,5.25rem)] font-light leading-[1.02] tracking-[-0.01em] text-paper"
          >
            {slide.lead ? <>{slide.lead} </> : null}
            <span className="italic text-brass-soft">{slide.accent}</span>
          </motion.h1>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="mailto:info@skcolaw.com"
            className="group inline-flex items-center gap-3 bg-brass px-7 py-4 text-[12px] tracking-[0.22em] uppercase text-ink hover:bg-paper transition-colors"
          >
            Request Consultation
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="tel:+924237235480"
            className="inline-flex items-center gap-3 border border-paper/40 px-7 py-4 text-[12px] tracking-[0.22em] uppercase text-paper hover:border-paper hover:bg-paper/10 transition-colors"
          >
            +92 42 3723 5480
          </a>
        </motion.div>

        {/* Slideshow controls */}
        <div className="mt-16 flex items-center gap-6">
          <div className="flex items-center gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={label(s)}
                aria-label={`Go to slide ${idx + 1}: ${label(s)}`}
                onClick={() => go(idx)}
                className={`h-px transition-all duration-500 ${
                  idx === i ? "w-10 bg-brass-soft" : "w-6 bg-paper/30 hover:bg-paper/60"
                }`}
              />
            ))}
          </div>
          <div className="ml-auto hidden sm:flex items-center gap-3">
            <button
              onClick={() => go(i - 1)}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center h-10 w-10 border border-paper/30 hover:border-paper/70 hover:bg-paper/10 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Next slide"
              className="inline-flex items-center justify-center h-10 w-10 border border-paper/30 hover:border-paper/70 hover:bg-paper/10 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="ml-3 text-[11px] tracking-[0.3em] uppercase text-paper/55 tabular-nums">
              {String(i + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

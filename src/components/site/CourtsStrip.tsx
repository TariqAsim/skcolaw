import { Reveal } from "./Reveal";
import supreme from "@/assets/court-supreme.jpeg";
import lahoreHC from "@/assets/court-lahore-hc.jpeg";
import islamabadHC from "@/assets/court-islamabad-hc.jpeg";
import peshawarHC from "@/assets/court-peshawar-hc.jpeg";
import balochistanHC from "@/assets/court-balochistan-hc.jpeg";
import shariat from "@/assets/court-shariat.jpeg";
import lincolns from "@/assets/court-lincolns-inn.jpeg";

const COURTS = [
  { src: supreme, name: "Supreme Court of Pakistan" },
  { src: lahoreHC, name: "Lahore High Court" },
  { src: islamabadHC, name: "Islamabad High Court" },
  { src: peshawarHC, name: "Peshawar High Court" },
  { src: balochistanHC, name: "High Court of Balochistan" },
  { src: shariat, name: "Federal Shariat Court" },
  { src: lincolns, name: "Lincoln's Inn, London" },
];

export function CourtsStrip() {
  return (
    <section className="py-24 md:py-32 border-t border-hairline">
      <div className="container-prose">
        <Reveal>
          <span className="eyebrow">Forums of Practice</span>
          <h2 className="h-section mt-5 max-w-3xl">
            Counsel before the<br />
            <em className="text-brass not-italic">superior courts of Pakistan.</em>
          </h2>
          <p className="body-text mt-6 max-w-xl">
            From the apex bench in Islamabad to the provincial high courts — and rooted in the traditions of Lincoln's Inn — our counsel appears where the matter requires.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-px bg-hairline sm:grid-cols-3 lg:grid-cols-4 border border-hairline">
          {COURTS.map((c, i) => (
            <Reveal key={c.name} delay={(i % 4) * 0.06} className="bg-background">
              <figure className="group relative overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={c.src}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1A2B]/90 via-[#0F1A2B]/40 to-transparent p-4 pt-10">
                  <div className="eyebrow !text-brass-soft !text-[0.6rem]">Practice Forum</div>
                  <div className="font-display text-base text-paper leading-tight mt-1">{c.name}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

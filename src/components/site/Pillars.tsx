import { Reveal } from "./Reveal";

const PILLARS = [
  {
    n: "I",
    title: "Client-Centred",
    desc: "Your interests are our priority. We tailor our legal strategy to achieve the best possible outcome for you.",
  },
  {
    n: "II",
    title: "Professional",
    desc: "The right lawyer makes all the difference. Your trusted partner on the path to Justice.",
  },
  {
    n: "III",
    title: "Responsive",
    desc: "We cater to matters efficiently and take prompt action at every stage, without unnecessary delay whilst keeping our clients in the loop.",
  },
];

export function Pillars() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-prose">
        <Reveal>
          <span className="eyebrow">Why SK &amp; Co</span>
          <h2 className="h-section mt-5 max-w-2xl">
            Three principles, <em className="text-brass not-italic">held quietly.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className="border-t border-foreground pt-8">
              <div className="font-display text-5xl text-brass">{p.n}</div>
              <h3 className="h-card mt-6">{p.title}</h3>
              <p className="body-sm mt-4">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

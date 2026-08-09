import { Reveal } from "./Reveal";

const ITEMS = [
  {
    title: "Understand",
    desc: "We identify the legal, commercial and strategic dimensions of your matter.",
  },
  {
    title: "Advise",
    desc: "We provide clear, considered advice tailored to your objectives.",
  },
  {
    title: "Act",
    desc: "Where representation or implementation is required, we act decisively to protect your interests.",
  },
];

export function WhatWeDo() {
  return (
    <section className="border-y border-hairline">
      {/* Matches the py-24 md:py-32 rhythm of every other homepage section. */}
      <div className="container-prose py-24 md:py-32">
        <Reveal>
          <h2 className="h-section">
            What we do<em className="text-brass not-italic">?</em>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.1}
              className={`py-8 md:py-0 md:px-10 md:first:pl-0 md:last:pr-0 ${
                i > 0 ? "border-t md:border-t-0 md:border-l border-hairline" : ""
              }`}
            >
              <h3 className="h-card text-foreground">{item.title}</h3>
              <p className="body-sm mt-4">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

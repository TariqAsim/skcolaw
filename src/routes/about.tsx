import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import chambers from "@/assets/about-chambers.jpg";
import inception from "@/assets/inception.jpeg";
import mahboobAhmed from "@/assets/Former Chief Justice Mian Mahboob Ahmed.jpeg";
import habibUllah from "@/assets/Justice (R) Khawaja Muhammad HabibUllah.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SK & Co | A Continuation of Mahboob Law Chambers, since 1957" },
      {
        name: "description",
        content:
          "SK & Co continues Mahboob Law Chambers, founded 1957 — a second-generation firm inspired by Chief Justice Mian Mahboob Ahmed and Justice (R) Khawaja Muhammad Habib Ullah.",
      },
      { property: "og:title", content: "About — SK & Co" },
      {
        property: "og:description",
        content: "A second-generation chambers committed to integrity, independence, excellence and service.",
      },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    title: "Integrity Above All",
    desc: "We believe trust is earned through honesty, transparency and accountability. Every client receives clear legal guidance and straightforward communication.",
  },
  {
    title: "Client-Centred Representation",
    desc: "Every client's situation is unique. We take time to understand clients' goals, concerns and priorities. Your success and peace of mind remain at the centre of our work.",
  },
  {
    title: "Excellence",
    desc: "We deliver high-quality legal services through thorough preparation, strategic thinking and attention to detail.",
  },
  {
    title: "Confidentiality & Trust",
    desc: "Protecting our clients' privacy is fundamental to our practice. We handle all information with utmost care and maintain the highest standards of confidentiality in every interaction.",
  },
  {
    title: "Commitment to Justice",
    desc: "Legal representation should not only solve disputes but also uphold fairness, equality and the rule of law. We advocate for justice with integrity and respect for all individuals.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        title="Second generation"
        italic="continuing the tradition."
        intro="SK & Co is a continuation of Mahboob Law Chambers, founded in 1957 — offering comprehensive legal advisory, litigation, dispute resolution and drafting services across Pakistan."
      />

      {/* Founding Inspiration — dual grandfather portraits */}
      <section className="border-b border-hairline py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <span className="eyebrow">Founding Inspiration</span>
            <h2 className="h-section mt-5 max-w-3xl">
              Two <em className="text-brass not-italic">illustrious jurists,</em> one enduring legacy.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
            {[
              { name: "Former Chief Justice Mian Mahboob Ahmed", photo: mahboobAhmed },
              { name: "Justice (R) Khawaja Muhammad Habib Ullah", photo: habibUllah },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className="border-t border-foreground pt-8">
                  <div className="aspect-[3/4] overflow-hidden bg-secondary">
                    <img
                      src={p.photo}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="h-card mt-6">{p.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inception */}
      <section className="py-24 md:py-32">
        <div className="container-prose grid gap-12 md:gap-20 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="flex flex-col">
            <span className="eyebrow">Inception</span>
            <h2 className="h-section mt-5">
              Inspired by two <em className="text-brass not-italic">illustrious legacies.</em>
            </h2>
            {/* Absolute from lg up so the image stops driving the grid row height;
                the frame then flexes to end level with the prose beside it. */}
            <div className="mt-8 hidden lg:relative lg:block lg:flex-1 lg:min-h-0 overflow-hidden">
              <img
                src={inception}
                alt="Reading room of a law library"
                loading="lazy"
                className="h-full w-full object-cover grayscale-[15%] lg:absolute lg:inset-0"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="body-text space-y-6">
            <p>
              Inspired by the illustrious legacies of our late paternal and maternal grandfathers, Former Chief Justice Mian Mahboob Ahmed and Justice (R) Khawaja Muhammad Habib Ullah, our firm was founded with a profound sense of purpose and an unwavering commitment to the noblest traditions of the legal profession. The principles of integrity, independence, excellence, and service that defined their distinguished judicial careers have been deeply ingrained in us through years of rigorous training and mentorship.
            </p>
            <p>
              Guided by these enduring values, we are committed to carrying their legacy forward by steadfastly defending the rule of law, safeguarding constitutional rights, and standing resolutely against injustice in all its forms. We firmly believe that justice must never be the privilege of the few, but the fundamental right of all. Accordingly, we strive to ensure that high-quality legal representation and access to justice are available not only to those with the means to afford it, but equally to the underprivileged and those whose voices might otherwise remain unheard.
            </p>
            <p>
              Our foundation is built upon the conviction that the legal profession is not merely a vocation, but a solemn public trust. Every matter entrusted to us is approached with the highest standards of professionalism, integrity, and dedication, as we endeavour to honour the legacy of those who came before us while contributing meaningfully to the continued advancement of justice and the rule of law in Pakistan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Principles */}
      <section className="border-t border-hairline bg-secondary/40 py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <span className="eyebrow">Our Principles</span>
            <h2 className="h-section mt-5 max-w-3xl">
              Principles that <em className="text-brass not-italic">define who we are.</em>
            </h2>
            <p className="body-text mt-6 max-w-2xl">
              At SK & Co, our work is guided by principles that define who we are, how we serve our clients, and the standards we uphold in every matter we handle. These values shape our relationships, our advocacy, and our commitment to justice.
            </p>
          </Reveal>

          {/* Rules live on the cards rather than on a filled container (same as the
              Expertise grid), so an unfilled cell shows the section background
              instead of the container's hairline fill. */}
          <div className="mt-16 grid border-l border-t border-hairline md:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 0.08}
                className="border-b border-r border-hairline bg-background"
              >
                <div className="p-8 md:p-10">
                  <div className="font-display text-2xl text-brass">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="h-card mt-6">{p.title}</h3>
                  <p className="body-sm mt-4">{p.desc}</p>
                </div>
              </Reveal>
            ))}
            {/* An odd count leaves the final cell empty. Render it outlined but
                unfilled so the grid still closes as a rectangle. Hidden on mobile,
                where the single column has no gap to fill. */}
            {PRINCIPLES.length % 2 === 1 && (
              <div aria-hidden className="hidden border-b border-r border-hairline md:block" />
            )}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-prose">
          <img src={chambers} alt="Chambers detail" className="w-full h-[420px] object-cover grayscale-[15%]" loading="lazy" />
        </div>
      </section>
    </>
  );
}

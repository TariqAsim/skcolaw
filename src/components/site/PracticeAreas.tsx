import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

const AREAS = [
  { n: "01", title: "Corporate & Commercial Laws", desc: "Company registration, contracts, regulatory compliance and commercial transactions — practical solutions that protect commercial interests and minimize legal risk." },
  { n: "02", title: "Arbitration, Mediation & Dispute Resolution", desc: "Strategic advice, skilled negotiation and strong advocacy in arbitration, mediation and commercial disputes — efficient and cost-effective outcomes." },
  { n: "03", title: "Constitutional & Administrative Law", desc: "Judicial review, regulatory disputes and matters concerning public authorities, government policies and the lawful exercise of authority." },
  { n: "04", title: "Banking & Finance Law", desc: "Lending transactions, financial agreements, regulatory compliance and corporate financing for banks, NBFIs, borrowers and institutional clients." },
  { n: "05", title: "Criminal Matters & White-Collar Crimes", desc: "Robust representation in criminal matters, including fraud, financial misconduct, corruption and regulatory violations — strategic defense at every stage." },
  { n: "06", title: "Land, Property & Real Estate Laws", desc: "End-to-end assistance in ownership, transactions, real estate development, title verification and effective resolution of property disputes." },
];

export function PracticeAreas() {
  return (
    <section className="bg-secondary/40 border-y border-hairline py-24 md:py-32">
      <div className="container-prose">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-end mb-14 md:mb-20">
          <Reveal>
            <span className="eyebrow">Expertise</span>
            <h2 className="h-section mt-5">
              A full-service law firm,<br />
              <em className="text-brass not-italic">across all disciplines.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-text md:max-w-md md:ml-auto">
              We provide comprehensive litigation, drafting and advisory services across Pakistan, specialising in a broad range of legal areas including — but not limited to — the following.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-hairline">
          {AREAS.map((a, i) => (
            <Reveal key={a.n} delay={(i % 3) * 0.08}>
              <div
                className={`group block p-8 lg:p-10 border-b border-hairline transition-colors hover:bg-background sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-brass">{a.n}</span>
                </div>
                <h3 className="h-card mt-8 text-foreground">{a.title}</h3>
                <p className="body-sm mt-4">{a.desc}</p>
                <div className="mt-8 h-px w-10 bg-foreground/30 transition-all duration-500 group-hover:w-24 group-hover:bg-brass" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Link
            to="/expertise"
            className="inline-flex items-center gap-3 border border-foreground px-7 py-4 text-[12px] tracking-[0.22em] uppercase hover:bg-foreground hover:text-background transition-colors"
          >
            View All Practice Areas <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

import { Reveal } from "./Reveal";

export function AboutBlock() {
  return (
    <section className="py-24 md:py-32">
      {/* Prose only — the image is gone, so this is a single measured column
          rather than the former image/text grid. max-w-3xl keeps the line
          length near 70 characters; the full container ran to ~88. */}
      <div className="container-prose">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">About the Firm</span>
          <p className="body-text mt-6">
            SK &amp; Co is a second generation law firm and a continuation of Mahboob Law Chambers,
            which was founded in 1957. While we welcome the opportunity to work with our clients and
            offer legal services throughout Pakistan, we provide comprehensive legal advisory,
            litigation, dispute resolution, drafting, negotiating of contracts and registration
            services to corporate entities, public sector organizations, financial institutions and
            individuals.
          </p>
          <p className="body-text mt-6">
            With experience across a wide spectrum of legal disciplines, the firm is well-equipped
            to handle complex matters before courts, specialized tribunals, regulatory authorities
            and arbitral forums.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

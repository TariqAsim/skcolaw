import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { Mail, ChevronDown } from "lucide-react";
import mahboobAhmed from "@/assets/team/mahboob-ahmed.jpeg";
import sohaibAhmed from "@/assets/team/sohaib-ahmed.jpeg";
import khubaibAhmed from "@/assets/team/khubaib-ahmed.jpeg";
import shahrukhSheikh from "@/assets/team/shahrukh-sheikh.jpeg";
import usmanRamay from "@/assets/team/usman-ramay.jpeg";
import jaffarHussain from "@/assets/team/jaffar-hussain.jpeg";
import muhammadSarfraz from "@/assets/team/muhammad-sarfraz.jpeg";
import muhammadKhaqan from "@/assets/team/muhammad-khaqan.jpeg";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: "Our Team — SK & Co" },
      {
        name: "description",
        content:
          "Meet the founders, partners and associates of SK & Co — a second-generation firm carrying forward the legacies of Chief Justice Mian Mahboob Ahmed and Justice (R) Khawaja Muhammad Habib Ullah.",
      },
      { property: "og:title", content: "Our Team — SK & Co" },
    ],
  }),
  component: OurTeamPage,
});

type Member = {
  name: string;
  role?: string;
  photo: string;
  quals?: string[];
  email?: string;
  /** Long-form biography — lives behind the "View Profile" disclosure. */
  body: string[];
  affiliations?: string[];
};

const FOUNDER: Member = {
  name: "Former Chief Justice Mian Mahboob Ahmed",
  role: "Founder",
  photo: mahboobAhmed,
  body: [
    "Chief Justice® Mian Mahboob Ahmed was one of Pakistan's most eminent jurists, whose illustrious career left an indelible mark on the nation's legal and judicial landscape. A towering figure of the legal fraternity, he commanded immense respect at both the Bar and the Bench for his exceptional legal acumen, unwavering integrity and distinguished public service.",
    "After obtaining his Bachelor of Laws degree in 1957, he completed his apprenticeship laying the foundation for a remarkable legal career. He soon established a flourishing practice as an Advocate of the High Court and subsequently of the Supreme Court of Pakistan. Spanning more than two decades, his practice was distinguished by his expertise in constitutional, commercial, and insurance law. Widely acknowledged as one of the foremost authorities on insurance law in Pakistan, he represented numerous statutory corporations, leading insurance companies, multinational corporations, and prominent domestic enterprises. He also served as legal adviser to the B.I.C.C. Group of Companies, the Forbes Campbell Group of Companies and several other major commercial organizations.",
    "In recognition of his exceptional professional competence, sound judgment and impeccable reputation, he was elevated to the Bench as a Judge of the Lahore High Court on 3 June 1978. His judicial career was marked by profound scholarship, independence and an unwavering commitment to the rule of law. In 1991, he was appointed the Chief Justice of the Lahore High Court, where he presided with distinction and earned widespread admiration for his judicial leadership. He was further entrusted with the responsibilities of Acting Governor of Punjab on several occasions.",
    "During his tenure at the Lahore High Court, he also served as Chairman of the Provincial Election Authority, Punjab, for eleven years, discharging his responsibilities with exemplary fairness and impartiality. His expertise was further recognised when the Federal Government appointed him as Chairman of the National Insurance Reform Commission — the first high-powered commission constituted to undertake a comprehensive review of Pakistan's insurance and reinsurance industry. The Commission's recommendations formed the cornerstone of the Insurance Ordinance, 2000, a landmark legislative reform that fundamentally modernised and reshaped the country's insurance regulatory framework.",
    "Chief Justice® Mian Mahboob Ahmed also represented Pakistan at numerous international legal conferences held in China, Egypt and elsewhere, where he contributed significantly to promoting Pakistan's legal and judicial standing on the international stage.",
    "In 1997, owing to the confidence reposed in his integrity and administrative abilities, he was appointed Chief Justice of the Federal Shariat Court of Pakistan, a position he held with distinction until his retirement in 2000, bringing to a close an extraordinary judicial career of dedicated service to the law and the nation.",
    "Post-retirement he served as Chairman, Board of Directors, JS and Co Limited and East West Insurance Company Limited, and was the founder Chairman of BankIslami Pakistan Limited. His legacy, however, extends far beyond the courtroom. A firm believer in public service and humanitarian causes, he devoted himself to numerous educational, medical, charitable and welfare institutions — serving as President of the Muslim Education Conference, Chairman of the Pakistan Red Crescent Society, Vice Chairman of the Al-Meezan Foundation (Judicial Foundation), and Chairman of the Pakistan Movement Workers Trust. He was also a Member of the Board of Governors of the Nazria-e-Pakistan Trust.",
    "His commitment to public welfare was reflected through his service as a Member of the Managing Committee of Gulab Devi Chest Hospital; Member of the Governing Body and Executive Committee of Liaquat National Hospital, Karachi; former Chairman of the Board of Management of Fatima Jinnah Medical College and Sir Ganga Ram Hospital, Lahore; Patron-in-Chief of Bu-Ali Sina Hospital, Lahore; Chairman of the Waqf Kuli Khan Foundation for the welfare of industrial workers; and as a founding member of both the Heart Association of Lahore and the Pakistan Society for Cancer Control.",
  ],
};

const PARTNERS: Member[] = [
  {
    name: "Barrister Muhammad Sohaib Ahmed",
    role: "Managing Partner",
    photo: sohaibAhmed,
    quals: [
      "Bar at Law, Lincoln's Inn (London)",
      "LL.B (Hons.), University of London",
      "Accredited Mediator, ADR-ODR Intl (UK)",
      "Associate Member — Chartered Institute of Arbitrators (London)",
      "Advocate High Court",
    ],
    email: "sohaib.ahmed@skcolaw.com",
    body: [
      "Barrister Muhammad Sohaib Ahmed leads the Firm's litigation, advisory and dispute resolution practice and has extensive practical experience in representing and advising clients across a broad spectrum of legal disciplines. His practice encompasses constitutional, corporate, commercial, civil, criminal, service, intellectual property, banking, tax, property and regulatory law, with particular expertise in corporate and civil disputes. Mr. Ahmed's diverse professional background has enabled him to develop a pragmatic, commercially astute and solutions-oriented approach to legal practice. Over the course of his career, Barrister Ahmed has advised and represented statutory corporations, public sector entities, financial institutions, multinational corporations, private enterprises and individuals before the superior courts and various judicial, quasi-judicial and regulatory forums throughout Pakistan. In addition to his advocacy before the courts, he is regularly engaged in providing complex legal opinions, conducting due diligence exercises, drafting and negotiating commercial agreements and advising clients on regulatory compliance and corporate governance.",
      "Barrister Ahmed has a particular interest in the development and institutionalization of Alternative Dispute Resolution (ADR) in Pakistan. He actively promotes arbitration, mediation, and other consensual dispute resolution mechanisms as efficient and commercially effective alternatives to traditional litigation, while continuing to maintain an active practice before the superior courts.",
      "Alongside his professional practice, Barrister Ahmed remains actively engaged in legal academia. He serves as a Visiting Faculty Member at The Millennium Universal College (TMUC), where he teaches Contract Law, Civil Litigation and mentors aspiring legal professionals. Through his academic engagement, he seeks to bridge the gap between legal theory and practice while contributing to the development of the next generation of advocates.",
    ],
    affiliations: [
      "Associate Member, Chartered Institute of Arbitrators (London)",
      "Accredited Civil-Commercial Mediator, ADR-ODR International (London)",
      "Member Punjab Bar Council",
      "Member Lahore High Court Bar Association",
      "Member Lahore Bar Association",
      "Former Co-Chairman, Anti-Corruption & Crime Control Committee — Lahore High Court Bar Association",
      "Former Vice Chairman, International Law Affairs Committee — Lahore High Court Bar Association",
    ],
  },
  {
    name: "Muhammad Khubaib Ahmed",
    role: "Partner",
    photo: khubaibAhmed,
    quals: [
      "LLM (Master of Laws, Business Law), UK",
      "LL.B (Hons.), University of London",
      "Associate Member — Chartered Institute of Arbitrators (London)",
      "Advocate High Court",
    ],
    email: "khubaib.ahmed@skcolaw.com",
    body: [
      "Mr. Muhammad Khubaib Ahmed has developed a distinguished practice encompassing civil, commercial, corporate, banking, tax and constitutional law. Recognized for his analytical approach, strategic insight, and meticulous preparation, he advises a diverse clientele comprising corporations, financial institutions, private enterprises and individuals on a broad spectrum of contentious and non-contentious legal matters. His practical understanding of the commercial environment enables him to provide legal solutions that are both legally sound and commercially pragmatic.",
      "Over the course of his practice, Mr. Ahmed has established himself as a trusted corporate adviser and litigation counsel, having represented and advised numerous national and multinational organizations across various sectors. His unwavering commitment to professional excellence, coupled with his client-focused approach, has earned him a reputation for delivering effective, practical, and result-oriented legal services.",
      "As a litigator, Mr. Ahmed regularly appears before the Lahore High Court and the Islamabad High Court, representing clients in complex constitutional, civil, commercial, banking, tax and corporate disputes. He also leads the Firm's litigation portfolio before the Civil Courts, District Courts, Banking Courts, and Courts of Sessions, where he oversees matters from inception through final adjudication. His advocacy, strategic case management, and attention to detail have consistently enabled the Firm to achieve favourable outcomes for its clients.",
      "Mr. Ahmed remains committed to upholding the highest standards of professional integrity, legal excellence, and client service, while contributing to the Firm's reputation as a trusted adviser in complex and high-value disputes.",
    ],
    affiliations: [
      "Associate Member, Chartered Institute of Arbitrators (London)",
      "Member Punjab Bar Council",
      "Member Lahore High Court Bar Association",
      "Member Lahore Bar Association",
    ],
  },
];

const ASSOCIATES: Member[] = [
  {
    name: "Muhammad Shahrukh Sheikh",
    photo: shahrukhSheikh,
    quals: ["LL.B (Hons.), University of London"],
    body: [
      "Mr. Muhammad Shahrukh Sheikh is heading the Firm's Islamabad office, where he advises and represents a diverse portfolio of corporate, institutional and individual clients in a broad range of contentious and non-contentious legal matters before the Islamabad High Court and subordinate courts. He brings over a decade of extensive litigation and advisory experience before the District Courts, Banking Courts, and the Islamabad High Court.",
      "Mr. Sheikh has developed a well-established practice in banking and finance, commercial and corporate disputes, constitutional litigation, white-collar crimes, contractual disputes, property and real estate matters, intellectual property law and family law. His broad-based expertise enables him to provide comprehensive legal advice and strategic representation across complex legal and regulatory issues.",
    ],
    affiliations: [
      "Member Punjab Bar Council",
      "Member Rawalpindi High Court Bar Association",
      "Member Rawalpindi Bar Association",
    ],
  },
  {
    name: "Muhammad Usman Ramay",
    photo: usmanRamay,
    quals: [
      "LL.B (Hons.), University of London",
      "Masters in Political Science, University of the Punjab",
      "M.Phil. in Political Science, University of the Punjab",
    ],
    body: [
      "Mr. Muhammad Usman Ramay is a senior associate at the Firm's Lahore office. His multidisciplinary academic background enables him to approach complex legal issues with both legal precision and a comprehensive understanding of public policy and governance.",
      "Mr. Ramay possesses substantial experience in corporate and commercial advisory work, assisting domestic and international clients in navigating complex legal and regulatory frameworks. His practice encompasses corporate and commercial law, banking and financial law, intellectual property, labour and employment law, regulatory compliance, cross-border commercial transactions and negotiation and drafting of a wide range of commercial agreements.",
    ],
    affiliations: [
      "Member Punjab Bar Council",
      "Member Lahore High Court Bar Association",
      "Member Lahore Bar Association",
    ],
  },
  {
    name: "Syed Jaffar Hussain",
    photo: jaffarHussain,
    quals: ["LL.B, University Law College Quetta"],
    body: [
      "Mr. Syed Jaffar Hussain is an associate at the Firm's Islamabad office, where he is actively engaged in the Firm's litigation and dispute resolution practice. He regularly represents the Firm's clients before the District Courts, Civil Courts, Banking Courts in Islamabad and the Islamabad High Court, providing strategic legal representation across a diverse range of contentious matters.",
      "His practice encompasses civil, commercial, banking, and regulatory disputes, with a particular emphasis on effective case management, legal research, drafting of pleadings, and courtroom advocacy. Mr. Hussain is recognised for his diligence, meticulous preparation, and client-focused approach, ensuring that each matter is pursued with professionalism and strategic precision.",
    ],
    affiliations: [
      "Member Islamabad Bar Council",
      "Member Islamabad High Court Bar Association",
      "Member Islamabad Bar Association",
    ],
  },
  {
    name: "Muhammad Sarfraz",
    photo: muhammadSarfraz,
    quals: ["LL.B, Sargodha University"],
    body: [
      "Mr. Muhammad Sarfraz is an associate at the Firm's Lahore office and is an integral member of the Firm's litigation and dispute resolution practice. He is actively engaged in representing the Firm's clients before the Civil Courts, Courts of Sessions, specialised Tribunals and a wide range of judicial and quasi-judicial forums across Punjab.",
      "His practice involves conducting litigation across diverse areas of law, including the preparation and prosecution of cases, drafting of pleadings and legal submissions, legal research, and providing strategic support in complex disputes. He works closely with the Partners of the Firm to ensure the effective management and successful conduct of litigation at every stage of proceedings.",
    ],
    affiliations: [
      "Member Punjab Bar Council",
      "Member Lahore High Court Bar Association",
    ],
  },
];

function MemberCard({ m, index }: { m: Member; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `profile-${m.name.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <div className="border-t border-hairline pt-10">
        <div className="grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
          <div>
            {/* Sticky so the portrait tracks the biography instead of leaving the
                left column empty once a long profile is expanded. */}
            <div className="aspect-[3/4] overflow-hidden bg-secondary lg:sticky lg:top-28">
              <img
                src={m.photo}
                alt={m.name}
                loading="lazy"
                width={600}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div>
            {m.role && <div className="eyebrow">{m.role}</div>}
            <h3 className="h-card mt-3">{m.name}</h3>
            {m.quals && (
              <ul className="mt-5 space-y-1 text-sm text-muted-foreground">
                {m.quals.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            )}
            {m.email && (
              <a
                href={`mailto:${m.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm hover:text-brass transition-colors"
              >
                <Mail className="h-4 w-4 text-brass" /> {m.email}
              </a>
            )}

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={panelId}
                className="group inline-flex items-center gap-2 border border-foreground px-5 py-2.5 text-[12px] tracking-[0.18em] uppercase hover:bg-foreground hover:text-background transition-colors"
              >
                {open ? "Hide Profile" : "View Profile"}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </div>

            {/* Kept mounted and hidden rather than unmounted, so in-page search and
                crawlers still reach the biography when the panel is collapsed. */}
            <div id={panelId} hidden={!open}>
              {/* max-w-3xl holds the biography near 70 characters per line; the
                  full column ran to ~89, which is past comfortable reading. */}
              <div className="body-text mt-8 max-w-3xl space-y-4">
                {m.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {m.affiliations && (
                <div className="mt-8">
                  <div className="eyebrow mb-3">Recognition &amp; Affiliations</div>
                  <ul className="grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
                    {m.affiliations.map((a) => (
                      <li key={a} className="flex gap-2">
                        <span className="text-brass">—</span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function OurTeamPage() {
  return (
    <>
      {/* The visible hero was removed by the client; this keeps the page's
          accessible name and its single h1 for crawlers and screen readers. */}
      <h1 className="sr-only">Our Team</h1>

      <section className="pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="container-prose space-y-16">
          <MemberCard m={FOUNDER} index={0} />
        </div>
      </section>

      <section className="border-t border-hairline bg-secondary/40 py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <h2 className="eyebrow">Partners</h2>
          </Reveal>
          <div className="mt-14 space-y-16">
            {PARTNERS.map((m, i) => (
              <MemberCard key={m.name} m={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <h2 className="eyebrow">Associates</h2>
          </Reveal>
          <div className="mt-14 space-y-16">
            {ASSOCIATES.map((m, i) => (
              <MemberCard key={m.name} m={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-secondary/40 py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <span className="eyebrow">Office Secretary</span>
            <h2 className="h-section mt-5">
              Supporting the <em className="text-brass not-italic">chambers.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 border-t border-hairline pt-10 max-w-lg">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 shrink-0 overflow-hidden bg-secondary">
                  <img
                    src={muhammadKhaqan}
                    alt="Muhammad Khaqan"
                    loading="lazy"
                    width={600}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="eyebrow">Office Secretary</div>
                  <div className="font-display text-2xl mt-1">Muhammad Khaqan</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

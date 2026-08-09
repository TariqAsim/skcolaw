import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { MapPin, Phone, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SK & Co | Lahore & Islamabad Chambers" },
      {
        name: "description",
        content:
          "Contact SK & Co at our Lahore and Islamabad chambers. Request a consultation with senior counsel — info@skcolaw.com.",
      },
      { property: "og:title", content: "Contact — SK & Co" },
    ],
  }),
  component: ContactPage,
});

const OFFICES = [
  {
    city: "Lahore Office",
    address: ["5-Turner Road,", "Near Lahore High Court,", "Lahore."],
    phone: "+92 42 3723 5480",
    email: "info@skcolaw.com",
  },
  {
    city: "Islamabad Office",
    address: ["G Floor, H No. 614,", "Street 10, G-11/1,", "Islamabad."],
    phone: "+92 323 434 9434",
    email: "info@skcolaw.com",
  },
];

function ContactPage() {
  return (
    <>
      <PageHero title="Request a consultation" italic="in confidence." />

      <EnquiryForm />

      <section className="py-24 md:py-32">
        <div className="container-prose grid gap-16 lg:grid-cols-2 lg:gap-24">
          {OFFICES.map((o, i) => (
            <Reveal key={o.city} delay={i * 0.1}>
              <div className="border-t border-foreground pt-8">
                <div className="font-display text-3xl md:text-4xl">{o.city}</div>
                <div className="mt-8 space-y-5 text-[15px] text-muted-foreground">
                  <div className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 text-brass shrink-0" />
                    <div>
                      {o.address.map((line) => <div key={line}>{line}</div>)}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-brass shrink-0" />
                    <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors">
                      {o.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-brass shrink-0" />
                    <a href={`mailto:${o.email}`} className="hover:text-foreground transition-colors">
                      {o.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="container-prose mt-24">
          <Reveal>
            <div className="border border-hairline bg-secondary/40 p-10 md:p-14 text-center">
              <span className="eyebrow">Engage Counsel</span>
              <h2 className="h-section mt-4">Prefer to write to us directly?</h2>
              <a
                href="mailto:info@skcolaw.com?subject=Consultation%20Enquiry"
                className="mt-8 inline-flex items-center gap-3 bg-foreground px-8 py-4 text-[12px] tracking-[0.22em] uppercase text-background hover:bg-brass hover:text-foreground transition-colors"
              >
                info@skcolaw.com <span aria-hidden>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

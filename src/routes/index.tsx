import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { WhatWeDo } from "@/components/site/WhatWeDo";
import { AboutBlock } from "@/components/site/AboutBlock";
import { PracticeAreas } from "@/components/site/PracticeAreas";

import { Pillars } from "@/components/site/Pillars";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SK & Co — Barristers, Advocates & Consultants | Est. 1957" },
      {
        name: "description",
        content:
          "A second-generation chambers continuing Mahboob Law Chambers, established 1957. Litigation, advisory and dispute resolution across Pakistan.",
      },
      { property: "og:title", content: "SK & Co — Barristers, Advocates & Consultants" },
      {
        property: "og:description",
        content: "Counsel of consequence since 1957. Lahore · Islamabad.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutBlock />
      <WhatWeDo />
      <PracticeAreas />

      <Pillars />
      <ConsultationCTA />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/insight")({
  head: () => ({
    meta: [
      { title: "Insight & News — SK & Co" },
      {
        name: "description",
        content:
          "Commentary, updates and news from SK & Co on developments in Pakistani law and the firm's practice.",
      },
      { property: "og:title", content: "Insight & News — SK & Co" },
    ],
  }),
  component: InsightPage,
});

function InsightPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="container-prose">
          <Reveal>
            <div className="border border-hairline p-12 text-center">
              {/* Carries the page's only h1 — the hero above it was removed by the client. */}
              <h1 className="h-section">Publications coming soon</h1>
              <p className="body-text mt-4 max-w-xl mx-auto">
                We are preparing a series of legal notes and case commentaries. For enquiries in the meantime, please contact the firm directly.
              </p>
              <a
                href="mailto:info@skcolaw.com"
                className="mt-8 inline-flex items-center gap-3 border border-foreground px-6 py-3 text-[12px] tracking-[0.22em] uppercase hover:bg-foreground hover:text-background transition-colors"
              >
                info@skcolaw.com
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

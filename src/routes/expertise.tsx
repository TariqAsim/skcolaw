import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { PRACTICE_AREAS } from "@/lib/practice-areas";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title: "Expertise & Practice Areas — SK & Co" },
      {
        name: "description",
        content:
          "A full-service law firm providing comprehensive litigation, drafting and advisory services across Pakistan — from corporate & commercial to constitutional, banking, tax and criminal law.",
      },
      { property: "og:title", content: "Expertise — SK & Co" },
      { property: "og:description", content: "Practice areas of SK & Co across Pakistan." },
    ],
  }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <>
      <PageHero
        title="A full-service"
        italic="Law firm."
        intro="We are a full-service law firm providing comprehensive litigation, drafting and advisory services across Pakistan, and specialise in a multitude of legal areas including but not limited to the following."
      />

      <section className="py-20 md:py-28">
        <div className="container-prose">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
            {PRACTICE_AREAS.map((a, i) => (
              <Reveal key={a.title} className="h-full" delay={(i % 3) * 0.06}>
                <div className="group flex h-full flex-col border-b border-r border-hairline transition-colors hover:bg-secondary/40">
                  {/* The supplied artwork carries the practice-area name baked in, so it
                      gets its own unscrimmed band and reads as a caption above the heading. */}
                  {/* Every file in @/assets/practice is pre-normalised to 900x600, so this
                      3:2 band fills edge-to-edge at an identical scale with nothing cropped.
                      Replacing one? Match 900x600 or it will crop against its neighbours. */}
                  <div className="aspect-[3/2] overflow-hidden bg-secondary/50">
                    <img
                      src={a.image}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      width={900}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-8 lg:p-10">
                    <div className="font-display text-2xl text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="h-card mt-6">{a.title}</h3>
                    <p className="body-sm mt-4">{a.desc}</p>
                    <div className="mt-auto pt-8">
                      <div className="h-px w-10 bg-foreground/30 transition-all duration-500 group-hover:w-24 group-hover:bg-brass" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

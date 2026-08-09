import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  italic,
  intro,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-hairline bg-secondary/30">
      <div className="container-prose py-24 md:py-32">
        <Reveal>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 className={`h-page max-w-4xl ${eyebrow ? "mt-5" : ""}`}>
            {title}
            {italic ? (
              <>
                <br />
                <em className="text-brass not-italic">{italic}</em>
              </>
            ) : null}
          </h1>
          {intro ? <p className="body-text mt-8 max-w-2xl">{intro}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}

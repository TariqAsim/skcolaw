import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Reveal } from "./Reveal";
import { PRACTICE_AREAS } from "@/lib/practice-areas";

const FIRM_EMAIL = "info@skcolaw.com";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  area: z.string().optional(),
  message: z.string().trim().min(10, "Please tell us a little about your matter."),
});

type Values = z.infer<typeof schema>;

/**
 * Reads like a letter: the matter first, then a sign-off block.
 * Optional fields drop out entirely rather than leaving empty labels.
 *
 * The sender's email is repeated in the sign-off because `mailto:` cannot set
 * the From header — the message arrives from whatever account the visitor's
 * mail client uses, which may not be the address they typed here.
 */
function composeBody(v: Values) {
  return [
    `Matter: ${v.message}`,
    v.area ? `Practice area: ${v.area}` : null,
    "",
    v.name,
    v.phone || null,
    v.email,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

const FIELD =
  "w-full border-b border-hairline bg-transparent py-3 text-[15px] text-foreground " +
  "placeholder:text-muted-foreground/60 focus:border-brass focus:outline-none transition-colors";

export function EnquiryForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = (v: Values) => {
    const subject = v.area ? `Enquiry — ${v.area}` : "Enquiry via skcolaw.com";
    const url =
      `mailto:${FIRM_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(composeBody(v))}`;
    // Opens the visitor's own mail client with the enquiry prepared — no backend
    // needed. Same-tab assignment, so no blank tab is left behind.
    window.location.href = url;
  };

  // Sits directly under PageHero, which already supplies the top rule and a
  // tinted band — so this section takes the plain ground and closes with its
  // own rule to divide it from the office details below.
  return (
    <section id="enquiry" className="border-b border-hairline py-24 md:py-32">
      <div className="container-prose">
        <Reveal>
          <span className="eyebrow">Send an Enquiry</span>
          <h2 className="h-section mt-5">
            Tell us about <em className="text-brass not-italic">your matter.</em>
          </h2>
          <p className="body-text mt-6 max-w-2xl">
            Complete the form below and it will open in your email client, addressed to the
            chambers.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-12 max-w-3xl">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow block mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  className={FIELD}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="mt-2 text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="eyebrow block mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={FIELD}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="eyebrow block mb-2">
                  Phone <span className="normal-case tracking-normal opacity-60">(optional)</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  className={FIELD}
                  {...register("phone")}
                />
              </div>

              <div>
                <label htmlFor="area" className="eyebrow block mb-2">
                  Practice Area{" "}
                  <span className="normal-case tracking-normal opacity-60">(optional)</span>
                </label>
                <select id="area" className={FIELD} defaultValue="" {...register("area")}>
                  <option value="">Select an area</option>
                  {PRACTICE_AREAS.map((a) => (
                    <option key={a.title} value={a.title}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8">
              <label htmlFor="message" className="eyebrow block mb-2">
                Your Matter
              </label>
              <textarea
                id="message"
                rows={5}
                className={`${FIELD} resize-y`}
                {...register("message")}
              />
              {errors.message && (
                <p className="mt-2 text-sm text-destructive">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-10 inline-flex items-center gap-3 bg-foreground px-8 py-4 text-[12px] tracking-[0.22em] uppercase text-background hover:bg-brass hover:text-foreground transition-colors disabled:opacity-60"
            >
              Send Enquiry <span aria-hidden>→</span>
            </button>

            <p className="mt-4 text-xs text-muted-foreground">
              Enquiries are treated in confidence.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

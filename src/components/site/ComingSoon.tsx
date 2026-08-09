import logo from "@/assets/logo.webp";

export function ComingSoon() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6 text-center">
      <img
        src={logo}
        alt="SK & Co"
        width={346}
        height={114}
        className="h-20 md:h-24 w-auto object-contain mb-10"
      />
      <span className="text-[11px] tracking-[0.28em] uppercase text-accent mb-6">
        Under Development
      </span>
      <h1 className="h-section text-foreground max-w-3xl">
        Our new chambers website is coming soon.
      </h1>
      <p className="body-text mt-6 max-w-xl">
        SK &amp; Co — Barristers, Advocates &amp; Consultants. For any enquiries in
        the meantime, please reach us directly.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 text-sm">
        <a
          href="mailto:info@skcolaw.com"
          className="inline-flex items-center border border-foreground px-6 py-3 tracking-[0.18em] uppercase text-[12px] hover:bg-foreground hover:text-background transition-colors"
        >
          info@skcolaw.com
        </a>
        <a
          href="tel:+924237235480"
          className="inline-flex items-center px-6 py-3 tracking-[0.18em] uppercase text-[12px] text-muted-foreground hover:text-foreground transition-colors"
        >
          +92 42 3723 5480
        </a>
      </div>
      <div className="mt-16 text-[11px] tracking-[0.28em] uppercase text-muted-foreground">
        Est. 1957 · Lahore · Islamabad
      </div>
    </div>
  );
}

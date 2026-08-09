import logo from "@/assets/logo.webp";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline mt-24">
      <div className="container-prose grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src={logo}
            alt="SK & Co — Barristers, Advocates & Consultants"
            width={346}
            height={114}
            className="h-12 w-auto object-contain"
          />
        </div>

        <div>
          <div className="eyebrow mb-5">Contact</div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>
              <a href="mailto:info@skcolaw.com" className="hover:text-foreground transition-colors">
                info@skcolaw.com
              </a>
            </li>
            <li>
              <a href="tel:+924237235480" className="hover:text-foreground transition-colors">
                +92 42 3723 5480
              </a>
            </li>
            <li>
              <a href="tel:+923234349434" className="hover:text-foreground transition-colors">
                +92 323 434 9434
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-5">Offices</div>
          <div className="space-y-5 text-sm">
            <div>
              <div className="font-display text-base">Lahore</div>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                5-Turner Road, Near Lahore High Court, Lahore.
              </p>
            </div>
            <div>
              <div className="font-display text-base">Islamabad</div>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                G Floor, H No. 614, Street 10, G-11/1, Islamabad.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="container-prose flex flex-col gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} SK &amp; Co. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

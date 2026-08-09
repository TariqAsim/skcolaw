import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Mail, Menu, X } from "lucide-react";
import logo from "@/assets/logo.webp";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/expertise", label: "Expertise" },
  { to: "/our-team", label: "Our Team" },
  { to: "/insight", label: "Insight & News" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75 border-b border-hairline"
          : "bg-background/70 backdrop-blur-sm"
      }`}
    >
      <div className="hidden md:block border-b border-hairline/70 text-[11px] tracking-wider text-muted-foreground">
        <div className="container-prose flex h-9 items-center justify-between">
          <span className="uppercase">Lahore · Islamabad</span>
          <div className="flex items-center gap-6">
            <a href="tel:+924237235480" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
              <Phone className="h-3 w-3" /> +92 42 3723 5480
            </a>
            <a href="mailto:info@skcolaw.com" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
              <Mail className="h-3 w-3" /> info@skcolaw.com
            </a>
          </div>
        </div>
      </div>

      <div className="container-prose flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center" aria-label="SK & Co — Home">
          <img
            src={logo}
            alt="SK & Co — Barristers, Advocates & Consultants"
            width={346}
            height={114}
            className="h-10 md:h-12 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[12px] tracking-[0.18em] uppercase">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="text-muted-foreground hover:text-foreground transition-colors relative py-1"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center border border-foreground px-5 py-2.5 text-[12px] tracking-[0.18em] uppercase hover:bg-foreground hover:text-background transition-colors"
          >
            Request Consultation
          </Link>
          <button
            aria-label="Toggle menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-background">
          <nav className="container-prose flex flex-col py-4 text-sm tracking-[0.18em] uppercase">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-3 border-b border-hairline last:border-0 text-muted-foreground hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

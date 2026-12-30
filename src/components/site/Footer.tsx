import { Link } from "react-router-dom";

const socials = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center w-9 h-9 rounded-none bg-[var(--gradient-primary)] text-primary-foreground font-display font-bold shadow-[var(--shadow-glow)]">
                S
              </span>
              <span className="font-display text-lg font-semibold">SamX Studio</span>
            </div>
            <p className="mt-5 text-muted-foreground max-w-sm text-pretty">
              A founder-led creative studio building brands, websites and digital experiences that
              drive growth.
            </p>
            <Link to="/contact" className="mt-6 btn-primary inline-flex">
              Start a project <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-foreground text-muted-foreground">
                  About
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-foreground text-muted-foreground">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-foreground text-muted-foreground">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-foreground text-muted-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-foreground text-muted-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services/brand-identity"
                  className="hover:text-foreground text-muted-foreground"
                >
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link
                  to="/services/ui-ux-design"
                  className="hover:text-foreground text-muted-foreground"
                >
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-design"
                  className="hover:text-foreground text-muted-foreground"
                >
                  Web Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development"
                  className="hover:text-foreground text-muted-foreground"
                >
                  Web Development
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-12 lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
              Get in touch
            </p>
            <a
              href="mailto:hello@samx.in"
              className="mt-4 block text-lg font-display hover:gradient-text transition-all break-all"
            >
              hello@samx.in
            </a>
            <p className="mt-2 text-sm text-muted-foreground">samx.in</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="px-3 py-1.5 rounded-none text-xs border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} SamX Studio. Crafted with intent.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms &amp; Conditions
            </Link>
            <p className="font-mono">Available for new projects · Q3 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

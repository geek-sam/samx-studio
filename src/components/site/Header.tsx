import { Link, NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";
import { servicesList } from "../../lib/services-data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services", mega: true },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  // { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 120);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-x">
        <div
          className={`flex items-center justify-between rounded-none px-5 py-2.5 transition-all duration-500 ${
            scrolled ? "glass" : "bg-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <span className="relative grid place-items-center w-24 h-10">
              <img src={theme === "dark" ? "/images/logo-white.svg" : "/images/logo-black.svg"} alt="logo" height={64} />
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) =>
              "mega" in n && n.mega ? (
                <div
                  key={n.to}
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                  className="relative"
                >
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1.5 px-4 py-2 text-sm transition-colors rounded-none ${
                        isActive
                          ? "font-semibold text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`
                    }
                    aria-expanded={mega}
                    aria-haspopup="true"
                  >
                    {n.label}
                    <span
                      aria-hidden
                      className={`text-[10px] transition-transform duration-300 ${mega ? "rotate-180" : ""}`}
                    >
                      ▾
                    </span>
                  </NavLink>
                </div>
              ) : (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === "/"}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm transition-colors rounded-none ${
                      isActive
                        ? "font-semibold text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/contact" className="hidden sm:inline-flex btn-primary !py-2 !px-4 text-sm">
              Start a Project
              <span aria-hidden>→</span>
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden grid place-items-center w-10 h-10 rounded-none bg-white/5 border border-white/10"
              aria-label="Toggle menu"
            >
              <span className="block w-4 h-px bg-foreground relative before:absolute before:inset-x-0 before:-top-1.5 before:h-px before:bg-foreground after:absolute after:inset-x-0 after:top-1.5 after:h-px after:bg-foreground" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          className={`hidden md:block absolute left-0 right-0 px-[inherit] transition-all duration-300 ${
            mega
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="container-x mt-2">
            <div className="glass p-8 grid grid-cols-12 gap-8">
              <div className="col-span-3 pr-8 border-r border-border">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                  Services
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-balance">
                  End-to-end, from positioning to production.
                </h3>
                <Link
                  to="/services"
                  className="btn-ghost mt-6 inline-flex text-sm"
                  onClick={() => setMega(false)}
                >
                  All services →
                </Link>
              </div>
              <div className="col-span-9 grid grid-cols-2 gap-3">
                {servicesList.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    onClick={() => setMega(false)}
                    className="group p-5 border border-border bg-foreground/[0.02] hover:bg-foreground/[0.05] hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-primary">{s.n}</span>
                      <span className="text-xs text-muted-foreground">{s.timeline}</span>
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold group-hover:text-primary transition-colors">
                      {s.name}
                    </p>
                    <p className="mt-1.5 text-sm text-muted-foreground text-pretty">{s.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-2 glass rounded-none p-4 animate-fade-in">
            <div className="flex flex-col">
              {nav.map((n) => (
                <div key={n.to}>
                  <Link
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {n.label}
                  </Link>
                  {"mega" in n && n.mega && (
                    <div className="pl-4 pb-2 flex flex-col border-l border-border ml-4">
                      {servicesList.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground"
                        >
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

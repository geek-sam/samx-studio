import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";

const services: { n: string; name: string; desc: string; tags: string[]; slug?: string }[] = [
  {
    n: "01",
    name: "Brand Identity",
    desc: "Logos, visual systems, brand guidelines and strategy.",
    tags: ["Strategy", "Logo", "Guidelines"],
    slug: "brand-identity",
  },
  {
    n: "02",
    name: "UI/UX Design",
    desc: "User-focused digital experiences for web and mobile.",
    tags: ["Research", "Wireframes", "Prototypes"],
    slug: "ui-ux-design",
  },
  {
    n: "03",
    name: "Landing Pages",
    desc: "High-converting landing pages built for growth.",
    tags: ["Copy", "CRO", "A/B"],
  },
  {
    n: "04",
    name: "Design Systems",
    desc: "Scalable systems for consistent product experiences.",
    tags: ["Tokens", "Components", "Docs"],
  },
  {
    n: "05",
    name: "Web Design",
    desc: "Modern websites tailored to your business goals.",
    tags: ["Marketing", "E-com", "SaaS"],
    slug: "web-design",
  },
  {
    n: "06",
    name: "Web Development",
    desc: "Responsive, fast and SEO-friendly websites.",
    tags: ["React", "Next", "Webflow"],
    slug: "web-development",
  },
];

const work = [
  {
    title: "Ama Kalakara",
    category: "UI/UX · Product Design",
    year: "2026",
    color: "from-violet-500/30 to-purple-500/10",
    image: "/images/amakalakara.webp",
  },
  {
    title: "CMA Mentor",
    category: "Website · Design",
    year: "2026",
    color: "from-pink-500/25 to-purple-500/10",
    image: "/images/cmamentor.webp",
  },
  {
    title: "Affinity Salon",
    category: "Brand Identity · Website",
    year: "2025",
    color: "from-purple-500/30 to-fuchsia-500/10",
    image: "/images/affinity.webp",
  },
  // {
  //   title: "Tour2Odisha",
  //   category: "UI/UX · Product Design",
  //   year: "2025",
  //   color: "from-indigo-500/30 to-violet-500/10",
  // },
];

const process = [
  { n: "01", t: "Discover", d: "We dig into your business, audience and competitive landscape." },
  { n: "02", t: "Strategize", d: "Positioning, narrative and architecture before a single pixel." },
  { n: "03", t: "Design", d: "Iterative visual exploration until it feels inevitable." },
  { n: "04", t: "Develop", d: "Production-grade code, accessible, fast and SEO-ready." },
  { n: "05", t: "Launch", d: "Ship, measure and iterate — we stick around post-launch." },
];

const testimonials = [
  {
    q: "SamX rebuilt our brand and site from the ground up. Inquiries tripled within a quarter.",
    a: "Swapna Sarit",
    r: "Founder, Affinity Salon",
  },
  {
    q: "The level of craft and thinking is rare. It feels like we hired a partner, not an agency.",
    a: "Senior Developer",
    r: "Literature & Culture Department, Odisha",
  },
  {
    q: "SamX Studio bring my idea into reality. Every detail considered. Highly Recomended.",
    a: "Bibhuti Bhusan",
    r: "Founder, cmamentor.in",
  },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        {/* <div
          className="pointer-events-none absolute inset-x-0 -top-40 h-[720px] opacity-90"
          style={{ background: "var(--gradient-mesh)" }}
          aria-hidden
        /> */}
        <div className="container-x relative">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-8 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 border border-border bg-foreground/[0.03] backdrop-blur-md px-3.5 py-1.5 text-xs">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <span className="font-mono tracking-wide text-muted-foreground">
                  Accepting 3 projects for Q4 2026
                </span>
              </div>

              <h1 className="mt-8 font-display text-[clamp(2.75rem,5vw,5.5rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-balance">
                We make
                <br />
                <span className="gradient-text">brands</span> matter.
              </h1>

              <p className="mt-8 max-w-xl text-lg text-muted-foreground text-pretty">
                SamX Studio is a founder-led creative practice helping startups and ambitious
                businesses stand out through strategic branding, user-focused design and modern web
                development.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link to="/contact" className="btn-primary">
                  Start Your Project <span aria-hidden>→</span>
                </Link>
                <Link to="/work" className="btn-ghost">
                  View Our Work
                </Link>
              </div>

              <dl className="mt-14 grid grid-cols-3 max-w-lg border-t border-border pt-8 gap-6">
                {[
                  { k: "50+", v: "Projects shipped" },
                  { k: "4.9", v: "Avg. client rating" },
                  { k: "100%", v: "Founder-led" },
                ].map((s) => (
                  <div key={s.v}>
                    <dt className="font-display text-3xl md:text-4xl tracking-tight">{s.k}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Floating cards */}
            <div className="hidden lg:block lg:col-span-4">
              <div className="relative h-[520px] animate-fade-in">
                <div
                  className="absolute inset-8 bg-[var(--gradient-primary)] opacity-20 blur-3xl"
                  aria-hidden
                />
                <div
                  className="absolute top-2 right-0 w-72 card-premium p-5 animate-float"
                  style={{ animationDelay: "0s" }}
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary/45 to-primary/5 mb-4">
                    <img
                      src="/images/affinity.webp"
                      alt=""
                      className="relative inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Branding
                  </p>
                  <p className="text-sm font-medium mt-1.5">Affinity · Brand System</p>
                </div>
                <div
                  className="absolute bottom-6 left-0 w-64 card-premium p-5 animate-float"
                  style={{ animationDelay: "1.5s" }}
                >
                  <div className="aspect-square bg-gradient-to-tr from-primary/40 to-primary/5 mb-4">
                    <img
                      src="/images/cmamentor.webp"
                      alt=""
                      className="relative inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    Website
                  </p>
                  <p className="text-sm font-medium mt-1.5">CMA Mentor · Web</p>
                </div>
                <div
                  className="absolute bottom-40 right-4 glass px-5 py-4 animate-float"
                  style={{ animationDelay: "0.8s" }}
                >
                  <p className="font-display text-2xl gradient-text">+212%</p>
                  <p className="text-[11px] text-muted-foreground">Avg. conversion lift</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="mt-20 border-y border-border py-6 overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap">
            {[...Array(2)].flatMap((_, i) =>
              [
                "Branding",
                "UI/UX Design",
                "Web Development",
                "Design Systems",
                "Landing Pages",
                "Product Design",
                "Strategy",
              ].map((w, j) => (
                <span
                  key={`${i}-${j}`}
                  className="font-display text-4xl md:text-5xl text-muted-foreground/30 hover:text-foreground transition-colors"
                >
                  {w} <span className="text-primary">✦</span>
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-5">
              <SectionLabel>Why SamX</SectionLabel>
              <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                Built on craft, strategy &amp; long-term partnership.
              </h2>
            </div>
            <p className="md:col-span-6 md:col-start-7 text-lg text-muted-foreground text-pretty">
              We approach every project as a founding team would — obsessed with the details,
              anchored to outcomes, and accountable from kickoff through launch.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-none overflow-hidden border border-white/5">
            {[
              {
                t: "Strategic Design",
                d: "Every decision tied to business outcomes, not just aesthetics.",
              },
              {
                t: "User-Centered",
                d: "Research-informed flows that real people actually understand.",
              },
              {
                t: "Clean Development",
                d: "Production-grade code, accessible by default, fast by design.",
              },
              {
                t: "End-to-End Support",
                d: "From kickoff to launch and the iteration that follows.",
              },
            ].map((f, i) => (
              <div
                key={f.t}
                className="bg-background/95 p-8 hover:bg-surface transition-colors group"
              >
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-medium">{f.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{f.d}</p>
                <span className="mt-6 inline-block text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <SectionLabel>Services</SectionLabel>
              <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-2xl">
                A full-stack creative studio for modern brands.
              </h2>
            </div>
            <Link to="/services" className="btn-ghost">
              All services →
            </Link>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => {
              const body = (
                <>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                    <span className="text-muted-foreground group-hover:text-primary transition-colors">
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-medium">{s.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 bg-foreground/5 text-muted-foreground border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              );
              return s.slug ? (
                <Link
                  key={s.n}
                  to={`/services/${s.slug}`}
                  className="card-premium p-7 group block"
                >
                  {body}
                </Link>
              ) : (
                <article key={s.n} className="card-premium p-7 group">
                  {body}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <SectionLabel>Featured Work</SectionLabel>
              <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-2xl">
                Selected projects from{" "}
                <span className="gradient-text italic font-normal">recent partners</span>.
              </h2>
            </div>
            <Link to="/work" className="btn-ghost">
              View all work →
            </Link>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {work.map((w, i) => (
              <Link to="/work" key={w.title} className="group">
                <div
                  className={`relative card-premium overflow-hidden aspect-[5/4] ${i % 3 === 0 ? "md:row-span-1" : ""}`}
                >
                  <img
                    src={w.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 opacity-30 mix-blend-overlay"
                    style={{
                      backgroundImage: "radial-gradient(circle at 30% 20%, white, transparent 50%)",
                    }}
                  />
                </div>
                {/* Background Image */}
                <div className="relative inset-0 flex items-end pt-8 ">
                  <div className="w-full flex items-end justify-between">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">
                        {w.category} · {w.year}
                      </p>
                      <h3 className="mt-2 font-display text-2xl md:text-3xl font-medium">
                        {w.title}
                      </h3>
                    </div>
                    <span className="grid place-items-center w-11 h-11 rounded-none bg-white/10 border border-white/15 backdrop-blur-md group-hover:bg-primary group-hover:border-primary transition-all">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionLabel>Our Process</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-3xl">
            A repeatable, transparent way of working.
          </h2>

          <div className="mt-16 relative">
            <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden md:block" />
            <ol className="grid md:grid-cols-5 gap-6">
              {process.map((p) => (
                <li key={p.n} className="relative">
                  <div className="grid place-items-center w-16 h-16 rounded-none glass font-mono text-sm text-primary relative z-10">
                    {p.n}
                  </div>
                  <h3 className="mt-5 font-display text-xl">{p.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="card-premium p-10 md:p-16 grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <SectionLabel>About SamX</SectionLabel>
              <h2 className="mt-6 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                A founder-led creative studio helping ambitious teams ship work they're proud of.
              </h2>
              <p className="mt-6 text-muted-foreground text-pretty">
                We're a small, senior team. No account managers, no hand-offs. You work directly
                with the people designing and building your product — from the first conversation to
                the last commit.
              </p>
              <Link to="/about" className="btn-ghost mt-8 inline-flex">
                Read our story →
              </Link>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              {[
                { k: "50+", v: "Projects shipped" },
                { k: "12", v: "Industries served" },
                { k: "4.9", v: "Avg. client rating" },
                { k: "100%", v: "Founder-led" },
              ].map((s) => (
                <div key={s.v} className="rounded-none border border-white/10 p-5 bg-white/[0.02]">
                  <p className="font-display text-3xl gradient-text">{s.k}</p>
                  <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">
                    {s.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionLabel>Client Feedback</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-3xl">
            Words from the founders we partner with.
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <figure key={i} className="card-premium p-8 flex flex-col">
                <div className="text-primary font-display text-5xl leading-none">"</div>
                <blockquote className="mt-2 text-lg text-pretty">{t.q}</blockquote>
                <figcaption className="mt-8 pt-6 border-t border-white/5">
                  <p className="font-medium">{t.a}</p>
                  <p className="text-sm text-muted-foreground">{t.r}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-none border border-white/10 p-12 md:p-20 text-center">
            <div className="absolute inset-0" style={{ background: "var(--gradient-mesh)" }} />
            <div className="relative">
              <SectionLabel>Let's Talk</SectionLabel>
              <h2 className="mt-8 font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl mx-auto">
                Let's build something{" "}
                <span className="gradient-text italic font-normal">exceptional</span> together.
              </h2>
              <p className="mt-6 max-w-xl mx-auto text-muted-foreground text-pretty">
                Whether you're launching a startup, refreshing your brand, or building a new website
                — we're here to help.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="btn-primary">
                  Discuss Your Project <span aria-hidden>→</span>
                </Link>
                <a href="mailto:hello@samx.in" className="btn-ghost">
                  hello@samx.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;

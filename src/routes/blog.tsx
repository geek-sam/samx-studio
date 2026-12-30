import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";

const posts = [
  {
    n: "01",
    title: "Positioning first: why your logo is the last problem",
    excerpt:
      "Most rebrands fail because they start with visuals. Here's the sequence we use to make identity decisions obvious instead of subjective.",
    tag: "Brand",
    date: "Jul 2026",
    read: "6 min",
    image: "",
    alt: "Abstract violet and charcoal geometric composition representing brand identity work",
  },
  {
    n: "02",
    title: "Designing interfaces that survive the roadmap",
    excerpt:
      "A design system is a maintenance strategy, not a component dump. How we structure tokens so product teams stay fast a year later.",
    tag: "Product",
    date: "Jun 2026",
    read: "8 min",
    image: "",
    alt: "Floating translucent interface panels glowing violet on a dark background",
  },
  {
    n: "03",
    title: "Core Web Vitals as an art direction constraint",
    excerpt:
      "Performance budgets don't have to flatten your ambition. The techniques we use to ship heavy visuals that still load instantly.",
    tag: "Engineering",
    date: "May 2026",
    read: "5 min",
    image: "",
    alt: "Violet light streaks suggesting speed and web performance",
  },
  {
    n: "04",
    title: "What a founder-led studio actually changes",
    excerpt:
      "No account managers, no hand-offs, no diluted thinking. A candid look at how our engagements run week to week.",
    tag: "Studio",
    date: "Apr 2026",
    read: "4 min",
    image: "",
    alt: "Minimal lilac and charcoal diagonal composition representing studio craft",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48">
        <div className="container-x">
          <SectionLabel>Blog</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
            Notes from the <span className="gradient-text italic font-normal">studio floor</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            Thinking on brand, product design and the craft of building fast, beautiful things on
            the web.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x space-y-5">
          {posts.map((p) => (
            <article
              key={p.n}
              className="card-premium group grid md:grid-cols-12 gap-0 overflow-hidden"
            >
              <div className="md:col-span-5 lg:col-span-4 relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  width={1200}
                  height={675}
                  className="h-56 md:h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
              </div>
              <div className="md:col-span-7 lg:col-span-8 p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-mono text-xs text-primary">{p.n}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
                    {p.tag}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {p.date} · {p.read}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-tight text-balance">
                  {p.title}
                </h2>
                <p className="mt-4 text-muted-foreground text-pretty">{p.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <div className="relative overflow-hidden border border-border p-12 md:p-16 text-center">
            <div className="absolute inset-0" style={{ background: "var(--gradient-mesh)" }} />
            <div className="relative">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance max-w-2xl mx-auto">
                Want this thinking applied to your brand?
              </h2>
              <Link to="/contact" className="btn-primary mt-8 inline-flex">
                Start a conversation →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useParams, Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";
import { cases, getCaseBySlug } from "../lib/work-data";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const c = slug ? getCaseBySlug(slug) : undefined;

  if (!c) {
    return (
      <section className="pt-40 pb-24">
        <div className="container-x text-center">
          <h1 className="font-display text-4xl font-semibold">Case study not found</h1>
          <Link to="/work" className="btn-primary mt-8 inline-flex">Back to work →</Link>
        </div>
      </section>
    );
  }

  const idx = cases.findIndex((x) => x.slug === c.slug);
  const next = cases[(idx + 1) % cases.length];

  return (
    <>
      <section className="pt-40 pb-12 md:pt-48">
        <div className="container-x">
          <Link to="/work" className="font-mono text-xs text-muted-foreground hover:text-foreground">
            ← Back to work
          </Link>
          <div className="mt-8">
            <SectionLabel>Case Study · {c.year}</SectionLabel>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
              {c.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">{c.description}</p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{c.sub}</p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <div className={`card-premium relative aspect-[21/9] bg-gradient-to-br ${c.color} overflow-hidden`}>
            <div
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white, transparent 60%)" }}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x">
          <div className="card-premium p-8 md:p-12 grid md:grid-cols-5 gap-8">
            {[
              { l: "Challenge", v: c.challenge },
              { l: "Research", v: c.research },
              { l: "Process", v: c.process },
              { l: "Solution", v: c.solution },
              { l: "Outcome", v: c.outcome },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-xs uppercase tracking-[0.2em] text-primary/80">{s.l}</p>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-border/40 pt-12">
          <div>
            <p className="font-mono text-xs text-muted-foreground">Next case study</p>
            <Link
              to={`/work/${next.slug}`}
              className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.02em] hover:text-primary transition-colors block"
            >
              {next.title} →
            </Link>
          </div>
          <Link to="/contact" className="btn-primary inline-flex">Start a project →</Link>
        </div>
      </section>
    </>
  );
}

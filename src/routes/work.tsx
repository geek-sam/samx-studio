import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";
import { cases } from "../lib/work-data";

export default function WorkPage() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48">
        <div className="container-x">
          <SectionLabel>Selected Work</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
            Case studies in <span className="gradient-text italic font-normal">craft and outcomes</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            A close look at how we work — the challenge, the thinking, and the measurable result.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {cases.map((c, i) => (
            <Link
              key={c.slug}
              to={`/work/${c.slug}`}
              className="card-premium group overflow-hidden block transition-transform hover:-translate-y-1"
            >
              <div className={`relative aspect-[16/10] bg-gradient-to-br ${c.color}`}>
                <div
                  className="absolute inset-0 opacity-30 mix-blend-overlay"
                  style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white, transparent 60%)" }}
                />
                <span className="absolute top-5 right-5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                  CASE 0{i + 1}
                </span>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs text-muted-foreground">{c.sub}</p>
                  <p className="font-mono text-xs text-muted-foreground">{c.year}</p>
                </div>
                <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em]">
                  {c.title}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">{c.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm text-primary group-hover:gap-2 transition-all">
                  View case study <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container-x text-center">
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance max-w-2xl mx-auto">
            Your project, our next case study.
          </h2>
          <Link to="/contact" className="btn-primary mt-8 inline-flex">Start a project →</Link>
        </div>
      </section>
    </>
  );
}

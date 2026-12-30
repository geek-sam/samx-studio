import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";
import { servicesList } from "../lib/services-data";

const extras = [
  { n: "05", name: "Landing Pages", desc: "Conversion-focused pages with sharp copy, clear hierarchy and tested CTAs." },
  { n: "06", name: "Design Systems", desc: "Scalable component libraries that keep product teams shipping consistently." },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Brand identity projects run 3–5 weeks. Websites run 5–10 weeks depending on scope. We share a detailed timeline before kickoff." },
  { q: "How do you price projects?", a: "We work in fixed-scope project fees with milestone-based payments. No surprises, no hourly tracking." },
  { q: "Do you work with early-stage startups?", a: "Yes — a large portion of our work is with founders at pre-seed and seed. We offer focused engagements for early teams." },
  { q: "Will I work directly with the designer?", a: "Always. SamX is founder-led — no account managers, no hand-offs. You talk to the people doing the work." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-48">
        <div className="container-x">
          <SectionLabel>Services</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
            A full-stack creative studio for <span className="gradient-text italic font-normal">modern brands</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            From brand strategy to launched product — delivered end-to-end by a senior team.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x space-y-5">
          {servicesList.map((s) => (
            <div key={s.slug} className="card-premium p-8 md:p-12 grid md:grid-cols-12 gap-10">
              <div className="md:col-span-5">
                <span className="font-mono text-xs text-primary">{s.n}</span>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold">{s.name}</h2>
                <p className="mt-4 text-muted-foreground text-pretty">{s.intro}</p>
                <Link
                  to={`/services/${s.slug}`}
                  className="btn-ghost mt-6 inline-flex"
                >
                  Explore {s.name} →
                </Link>
              </div>
              <div className="md:col-span-7">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Deliverables</p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 p-3 bg-foreground/[0.02] border border-border text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="grid md:grid-cols-2 gap-5">
            {extras.map((e) => (
              <div key={e.n} className="card-premium p-8">
                <span className="font-mono text-xs text-primary">{e.n}</span>
                <h2 className="mt-3 font-display text-2xl font-semibold">{e.name}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <SectionLabel>FAQs</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance">
                Questions, answered.
              </h2>
              <p className="mt-4 text-muted-foreground">Still unsure? <Link to="/contact" className="text-foreground underline underline-offset-4 hover:text-primary">Get in touch</Link>.</p>
            </div>
            <div className="md:col-span-7 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group border border-border bg-foreground/[0.02] p-6 transition-colors">
                  <summary className="flex items-center justify-between cursor-pointer font-display text-lg list-none">
                    {f.q}
                    <span className="text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <div className="relative overflow-hidden border border-border p-12 md:p-16 text-center">
            <div className="absolute inset-0" style={{ background: "var(--gradient-mesh)" }} />
            <div className="relative">
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance max-w-2xl mx-auto">
                Have a project in mind?
              </h2>
              <Link to="/contact" className="btn-primary mt-8 inline-flex">Start a conversation →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

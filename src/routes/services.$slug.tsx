import { useParams, Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";
import { getService, servicesList } from "../lib/services-data";

function ServiceNotFound() {
  return (
    <section className="pt-40 pb-32 container-x">
      <h1 className="font-display text-4xl font-semibold">Service not found</h1>
      <Link to="/services" className="btn-ghost mt-8 inline-flex">All services →</Link>
    </section>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  if (!service) {
    return <ServiceNotFound />;
  }

  const idx = servicesList.findIndex((s) => s.slug === service.slug);
  const next = servicesList[(idx + 1) % servicesList.length]!;

  return (
    <>
      <section className="pt-40 pb-16 md:pt-48">
        <div className="container-x">
          <Link to="/services" className="font-mono text-xs text-muted-foreground hover:text-foreground">← All services</Link>
          <div className="mt-8 grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-8">
              <SectionLabel>{service.n} · Service</SectionLabel>
              <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance">
                {service.name}
              </h1>
              <p className="mt-6 text-xl text-muted-foreground text-pretty max-w-2xl">{service.tagline}</p>
            </div>
            <div className="md:col-span-4 grid grid-cols-2 gap-4">
              <div className="border border-border p-5 bg-foreground/[0.02]">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Timeline</p>
                <p className="mt-2 font-display text-xl">{service.timeline}</p>
              </div>
              <div className="border border-border p-5 bg-foreground/[0.02]">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Investment</p>
                <p className="mt-2 font-display text-xl">{service.from}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <p className="text-lg text-pretty">{service.intro}</p>
            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">What you walk away with</p>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary">✦</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="card-premium p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Deliverables</p>
              <ul className="mt-4 space-y-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 p-3 border border-border text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary mt-8 w-full justify-center inline-flex">
                Start your project <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionLabel>How we work</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-2xl">
            The {service.name.toLowerCase()} process.
          </h2>
          <ol className="mt-14 grid md:grid-cols-4 gap-6">
            {service.process.map((p, i) => (
              <li key={p.t} className="border-t border-border pt-6">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight">Good to know.</h2>
          </div>
          <div className="md:col-span-7 space-y-3">
            {service.faqs.map((f) => (
              <details key={f.q} className="group border border-border bg-foreground/[0.02] p-6">
                <summary className="flex items-center justify-between cursor-pointer font-display text-lg list-none">
                  {f.q}
                  <span className="text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <div className="relative overflow-hidden border border-border p-12 md:p-16">
            <div className="absolute inset-0" style={{ background: "var(--gradient-mesh)" }} />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Next service</p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-balance">{next.name}</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to={`/services/${next.slug}`} className="btn-ghost">View {next.name} →</Link>
                <Link to="/contact" className="btn-primary">Discuss your project <span aria-hidden>→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

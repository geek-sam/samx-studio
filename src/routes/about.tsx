import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";

const values = [
  { t: "Craft over volume", d: "We take fewer projects so each one gets the attention it deserves." },
  { t: "Strategy first", d: "Beautiful work that doesn't move the needle is a missed opportunity." },
  { t: "Senior at every seat", d: "No junior account managers. You work directly with practitioners." },
  { t: "Transparent by default", d: "Clear scope, honest timelines, no surprises in the final invoice." },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-48">
        <div className="container-x">
          <SectionLabel>About</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
            A small studio building work with <span className="gradient-text italic font-normal">conviction</span>.
          </h1>
          <p className="mt-8 max-w-2xl text-xl text-muted-foreground text-pretty">
            SamX Studio is a founder-led creative practice. We partner with startups and ambitious businesses to design brands, products and websites that earn attention and drive growth.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <SectionLabel>Our Story</SectionLabel>
          </div>
          <div className="md:col-span-7 space-y-6 text-lg text-muted-foreground text-pretty">
            <p>SamX began in 2021 as a one-person practice with a stubborn belief: that small teams of senior practitioners ship better creative work than large agencies.</p>
            <p>Five years and 50+ projects later, that belief hasn't changed. We've kept the studio intentionally small so we can stay close to the craft, close to the founders we work with, and accountable for outcomes — not deliverables.</p>
            <p>We work across brand, product and web because most great brands need all three to feel cohesive. Strategy informs identity, identity informs interface, and interface informs the product itself.</p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid md:grid-cols-2 gap-5">
          <div className="card-premium p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Mission</p>
            <p className="mt-6 font-display text-2xl md:text-3xl text-pretty">
              Help ambitious founders build brands and products people actually remember.
            </p>
          </div>
          <div className="card-premium p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Vision</p>
            <p className="mt-6 font-display text-2xl md:text-3xl text-pretty">
              A studio model where craft, strategy and engineering live under one roof — without the agency overhead.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionLabel>Core Values</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-2xl">
            What we believe — and how we work.
          </h2>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-none overflow-hidden border border-white/5">
            {values.map((v, i) => (
              <div key={v.t} className="bg-background/95 p-8">
                <span className="font-mono text-xs text-primary">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl">{v.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <div className="card-premium p-10 md:p-16 grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-4">
              <div className="aspect-square rounded-none bg-gradient-to-br from-primary/40 to-violet-500/10 grid place-items-center">
                <span className="font-display text-7xl font-semibold gradient-text">S</span>
              </div>
            </div>
            <div className="md:col-span-8">
              <SectionLabel>Founder</SectionLabel>
              <h2 className="mt-6 font-display text-3xl md:text-4xl font-semibold">Sam — Founder &amp; Creative Director</h2>
              <p className="mt-4 text-muted-foreground text-pretty">
                A decade across product design, brand and engineering — previously leading design at venture-backed startups before founding SamX. Obsessed with the intersection of strategy, craft and code.
              </p>
              <div className="mt-6 flex gap-3">
                <a href="mailto:hello@samx.in" className="btn-ghost">Email Sam</a>
                <a href="#" className="btn-ghost">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionLabel>Our Approach</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance max-w-3xl">
            A senior, embedded team — not a vendor.
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              { t: "Embedded", d: "We work as an extension of your team — in your tools, in your stand-ups, on your wavelength." },
              { t: "Outcome-focused", d: "We agree on the outcome at kickoff and design every milestone to move toward it." },
              { t: "Long-term", d: "Most engagements turn into multi-year partnerships. We're in it for the second project, not the first." },
            ].map((a) => (
              <div key={a.t} className="card-premium p-8">
                <h3 className="font-display text-2xl">{a.t}</h3>
                <p className="mt-3 text-muted-foreground">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x text-center">
          <Link to="/contact" className="btn-primary inline-flex">Work with us →</Link>
        </div>
      </section>
    </>
  );
}

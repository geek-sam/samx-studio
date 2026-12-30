import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";

const sections = [
  {
    t: "Using this website",
    b: [
      "By accessing samx.in you agree to these terms. If you do not agree, please do not use the site.",
      "Content here is provided for general information and may change without notice.",
    ],
  },
  {
    t: "Engagements & proposals",
    b: [
      "Enquiries and proposals are not binding until both parties sign a written agreement or statement of work.",
      "Each project is governed by that agreement, which sets scope, deliverables, timeline and fees. Where it conflicts with these terms, the agreement prevails.",
    ],
  },
  {
    t: "Scope & revisions",
    b: [
      "Projects are fixed-scope. Each stage includes an agreed number of revision rounds.",
      "Work outside the agreed scope is quoted separately before it begins.",
    ],
  },
  {
    t: "Fees & payment",
    b: [
      "Projects are billed against milestones, typically starting with a deposit before kickoff.",
      "Invoices are payable within 14 days unless otherwise agreed. Late payment may pause active work.",
      "Quoted fees exclude third-party costs such as fonts, stock assets, plugins and hosting.",
    ],
  },
  {
    t: "Client responsibilities",
    b: [
      "Timely feedback, content and approvals keep the project on schedule.",
      "You confirm that any material you supply is yours to use and does not infringe third-party rights.",
    ],
  },
  {
    t: "Intellectual property",
    b: [
      "On full payment, ownership of the final approved deliverables transfers to you.",
      "We retain ownership of preliminary concepts, internal tooling and reusable components, licensed to you for the delivered work.",
      "Unless you ask otherwise in writing, we may show the work in our portfolio and case studies.",
    ],
  },
  {
    t: "Cancellation",
    b: [
      "Either party may end an engagement with written notice.",
      "Fees for work completed up to the cancellation date remain payable; deposits are non-refundable.",
    ],
  },
  {
    t: "Liability",
    b: [
      "Services are provided with reasonable skill and care, but without warranty of specific business results.",
      "To the extent permitted by law, our total liability is limited to the fees paid for the engagement in question.",
      "We are not liable for indirect or consequential loss, including lost profits or data.",
    ],
  },
  {
    t: "Changes to these terms",
    b: [
      "We may update these terms from time to time. The version published here is the one in effect.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="pt-40 pb-12 md:pt-48">
        <div className="container-x max-w-3xl">
          <SectionLabel>Legal</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-balance">
            Terms &amp; Conditions
          </h1>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            These terms cover use of this website and the services SamX Studio provides. Individual projects are also governed by a signed agreement.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">Last updated: 10 August 2026</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map((s, i) => (
            <div key={s.t} className="border-t border-border pt-8">
              <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 font-display text-2xl font-semibold">{s.t}</h2>
              <ul className="mt-4 space-y-3">
                {s.b.map((p) => (
                  <li key={p} className="flex gap-3 text-muted-foreground text-pretty">
                    <span className="text-primary">·</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="card-premium p-8">
            <h2 className="font-display text-2xl font-semibold">Questions about these terms?</h2>
            <p className="mt-3 text-muted-foreground">
              Email <a href="mailto:hello@samx.in" className="text-foreground underline underline-offset-4 hover:text-primary">hello@samx.in</a> and we'll walk you through them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/privacy" className="btn-ghost">Privacy Policy →</Link>
              <Link to="/contact" className="btn-primary">Start a project <span aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

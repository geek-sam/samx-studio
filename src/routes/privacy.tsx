import { Link } from "react-router-dom";
import { SectionLabel } from "../components/site/SectionLabel";

const sections = [
  {
    t: "Information we collect",
    b: [
      "Details you submit through our contact form — name, email address, company, project type, budget range and any message content.",
      "Correspondence you send us by email or messaging platforms.",
      "Basic, aggregated analytics about how visitors use this website, such as pages viewed and referring source.",
    ],
  },
  {
    t: "How we use your information",
    b: [
      "To respond to enquiries and prepare proposals.",
      "To deliver, manage and invoice projects we agree to work on together.",
      "To improve the content, structure and performance of this website.",
    ],
  },
  {
    t: "Legal basis",
    b: [
      "We process enquiry data on the basis of taking steps at your request prior to entering a contract, and our legitimate interest in operating a studio.",
      "Where we rely on consent — for example optional updates — you can withdraw it at any time.",
    ],
  },
  {
    t: "Sharing and processors",
    b: [
      "We do not sell your personal information.",
      "We use service providers for hosting, email and analytics. They process data only on our instructions.",
      "We may disclose information where required by law.",
    ],
  },
  {
    t: "Retention",
    b: [
      "Enquiry records are kept for up to 24 months if no project follows.",
      "Project and billing records are kept for as long as required by applicable accounting and tax rules.",
    ],
  },
  {
    t: "Your rights",
    b: [
      "You may request access to, correction of, or deletion of your personal information.",
      "You may object to or restrict certain processing, and request a copy of your data in a portable format.",
      "To exercise any right, email hello@samx.in and we will respond within 30 days.",
    ],
  },
  {
    t: "Cookies",
    b: [
      "We use only essential cookies plus privacy-friendly analytics.",
      "You can block cookies in your browser settings; core parts of the site will still work.",
    ],
  },
  {
    t: "Security",
    b: [
      "We use reputable providers, access controls and encryption in transit.",
      "No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-40 pb-12 md:pt-48">
        <div className="container-x max-w-3xl">
          <SectionLabel>Legal</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-balance">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            This policy explains what SamX Studio does with the information you share with us. Questions? Email{" "}
            <a href="mailto:hello@samx.in" className="text-foreground underline underline-offset-4 hover:text-primary">hello@samx.in</a>.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground">Last updated: 10 August 2026</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map((s, i) => (
            <div key={s.t} className="border-t border-border pt-8">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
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
            <h2 className="font-display text-2xl font-semibold">Contact</h2>
            <p className="mt-3 text-muted-foreground">
              SamX Studio · <a href="mailto:hello@samx.in" className="text-foreground underline underline-offset-4 hover:text-primary">hello@samx.in</a>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/terms" className="btn-ghost">Terms &amp; Conditions →</Link>
              <Link to="/contact" className="btn-primary">Get in touch <span aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from "react";
import { SectionLabel } from "../components/site/SectionLabel";

const projectTypes = [
  "Brand Identity",
  "UI/UX Design",
  "Website Design",
  "Web Development",
  "Design System",
  "Landing Page",
  "Other",
];
const budgets = ["< ₹5k", "₹5k – ₹15k", "₹15k – ₹40k", "₹40k – ₹100k", "₹100k+"];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    type: "",
    budget: "",
    details: "",
  });

  return (
    <>
      <section className="pt-40 pb-16 md:pt-48">
        <div className="container-x">
          <SectionLabel>Get in Touch</SectionLabel>
          <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold tracking-[-0.03em] text-balance max-w-4xl">
            Let's discuss your <span className="gradient-text italic font-normal">project</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            Tell us a little about what you're building. We typically respond within one business
            day.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x grid md:grid-cols-12 gap-12">
          <aside className="md:col-span-4 space-y-6">
            <div className="card-premium p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Email</p>
              <a
                href="mailto:hello@samx.in"
                className="mt-2 block font-display text-xl hover:gradient-text"
              >
                hello@samx.in
              </a>
            </div>
            <div className="card-premium p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">Studio</p>
              <p className="mt-2 font-display text-xl">Bhubaneswar, IN</p>
              <p className="mt-1 text-sm text-muted-foreground">Serving clients globally.</p>
            </div>
            <div className="card-premium p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
                Availability
              </p>
              <p className="mt-2 font-display text-xl">2 slots — Q3 2026</p>
              <p className="mt-2 text-sm text-muted-foreground">
                New engagements starting in 4–6 weeks.
              </p>
            </div>
          </aside>

          <main className="md:col-span-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="card-premium p-8 md:p-12 space-y-8"
            >
              {sent ? (
                <div className="py-12 text-center">
                  <div className="inline-grid place-items-center w-16 h-16 rounded-none bg-primary/20 text-primary text-2xl">
                    ✓
                  </div>
                  <h2 className="mt-6 font-display text-3xl">Message received.</h2>
                  <p className="mt-3 text-muted-foreground">
                    Thanks {form.name?.split(" ")[0] || "—"}, we'll be in touch within one business
                    day.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field
                      label="Full Name"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                      required
                    />
                    <Field
                      label="Company Name"
                      value={form.company}
                      onChange={(v) => setForm({ ...form, company: v })}
                    />
                  </div>
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />

                  <div>
                    <Label>Project Type</Label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {projectTypes.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setForm({ ...form, type: t })}
                          className={`px-3.5 py-2 text-xs border transition-colors ${
                            form.type === t
                              ? "bg-primary text-primary-foreground border-primary"
                              : "border-border hover:border-primary/50 text-muted-foreground"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Estimated Budget</Label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setForm({ ...form, budget: b })}
                          className={`px-3.5 py-2 text-xs border transition-colors ${
                            form.budget === b
                              ? "bg-primary text-primary-foreground border-primary"
                              : "border-border hover:border-primary/50 text-muted-foreground"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Project Details *</Label>
                    <textarea
                      rows={5}
                      required
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Tell us about your brand, goals, timeline and anything else relevant..."
                      className="mt-3 w-full bg-foreground/[0.02] border border-border p-4 text-sm focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground/50 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4 flex-wrap">
                    <p className="text-xs text-muted-foreground">
                      We respond within 1 business day.
                    </p>
                    <button type="submit" className="btn-primary">
                      Let's Discuss Your Project <span aria-hidden>→</span>
                    </button>
                  </div>
                </>
              )}
            </form>
          </main>
        </div>
      </section>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
      {children}
    </label>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <Label>
        {label}
        {required && " *"}
      </Label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 w-full bg-foreground/[0.02] border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
      />
    </div>
  );
}

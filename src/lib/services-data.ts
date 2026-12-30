export type Service = {
  slug: string;
  n: string;
  name: string;
  tagline: string;
  intro: string;
  outcomes: string[];
  deliverables: string[];
  process: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  timeline: string;
  from: string;
};

export const servicesList: Service[] = [
  {
    slug: "brand-identity",
    n: "01",
    name: "Brand Identity",
    tagline: "Strategic identity systems built to last.",
    intro:
      "We build brands from the positioning out — clarifying what you stand for, then translating it into a visual system your whole team can use with confidence.",
    outcomes: [
      "A brand that reads premium at every touchpoint",
      "Clear positioning your team can articulate in one sentence",
      "A reusable system, not a one-off logo file",
    ],
    deliverables: ["Brand strategy & positioning", "Logo, wordmark & marks", "Type, colour & motion system", "Brand guidelines"],
    process: [
      { t: "Discovery", d: "Stakeholder interviews, market and competitor audit." },
      { t: "Positioning", d: "Narrative, messaging pillars and tone of voice." },
      { t: "Identity", d: "Visual exploration, refinement and system build." },
      { t: "Handover", d: "Guidelines, asset library and team walkthrough." },
    ],
    faqs: [
      { q: "Do you handle naming?", a: "Yes — naming and tagline development can be added to any identity engagement." },
      { q: "How many logo directions do we see?", a: "Two to three fully considered directions, then one is refined to completion." },
    ],
    timeline: "3–5 weeks",
    from: "From ₹6,000",
  },
  {
    slug: "ui-ux-design",
    n: "02",
    name: "UI/UX Design",
    tagline: "Product experiences people understand instantly.",
    intro:
      "Research-informed product design for web and mobile — from flows and wireframes to polished, developer-ready interfaces and design systems.",
    outcomes: [
      "Flows validated before a pixel is polished",
      "Interfaces that reduce support load and churn",
      "A component library your engineers can ship from",
    ],
    deliverables: ["UX research & interviews", "Information architecture", "Wireframes & prototypes", "Hi-fi UI + design system"],
    process: [
      { t: "Research", d: "User interviews, analytics review, jobs-to-be-done." },
      { t: "Architecture", d: "Flows, IA and low-fidelity wireframes." },
      { t: "Interface", d: "High-fidelity design, states, motion and edge cases." },
      { t: "Systemise", d: "Tokens, components and documentation for dev." },
    ],
    faqs: [
      { q: "Do you run usability testing?", a: "Yes — prototype testing with 5–8 target users is included on product engagements." },
      { q: "Which tools do you design in?", a: "Figma, with a fully tokenised library handed over at the end." },
    ],
    timeline: "4–8 weeks",
    from: "From ₹8,000",
  },
  {
    slug: "web-design",
    n: "03",
    name: "Web Design",
    tagline: "Websites that carry your brand at full strength.",
    intro:
      "Marketing, SaaS and e-commerce websites designed around your goals — sharp hierarchy, considered typography and conversion built into the layout.",
    outcomes: [
      "A site that converts, not just impresses",
      "Consistent design across every page template",
      "A structure that scales as you add content",
    ],
    deliverables: ["Sitemap & content strategy", "Messaging & copy direction", "Page design across breakpoints", "CMS structure & dev hand-off"],
    process: [
      { t: "Plan", d: "Goals, audience, sitemap and content model." },
      { t: "Message", d: "Narrative flow and section-by-section copy direction." },
      { t: "Design", d: "Art direction, page templates and responsive layouts." },
      { t: "Hand-off", d: "Annotated files, assets and CMS field mapping." },
    ],
    faqs: [
      { q: "Do you write the copy?", a: "We provide messaging and section copy direction; full copywriting can be added." },
      { q: "Can you work with our developers?", a: "Absolutely — we hand off annotated, system-based files built for implementation." },
    ],
    timeline: "4–7 weeks",
    from: "From ₹7,000",
  },
  {
    slug: "web-development",
    n: "04",
    name: "Web Development",
    tagline: "Fast, accessible, production-grade builds.",
    intro:
      "We build what we design — modern React and Webflow/Framer sites that score well, rank well and stay easy to maintain long after launch.",
    outcomes: [
      "Core Web Vitals in the green at launch",
      "Accessible by default, SEO-ready out of the box",
      "A codebase or CMS your team can actually edit",
    ],
    deliverables: ["React / Next.js or Webflow build", "CMS integration", "SEO, schema & analytics", "Performance & accessibility QA"],
    process: [
      { t: "Setup", d: "Architecture, stack decisions and environments." },
      { t: "Build", d: "Componentised implementation with weekly previews." },
      { t: "Integrate", d: "CMS, forms, analytics and third-party services." },
      { t: "Launch", d: "QA, performance passes, deployment and monitoring." },
    ],
    faqs: [
      { q: "Do you offer ongoing support?", a: "Yes — monthly retainers cover iteration, fixes and new sections." },
      { q: "Who hosts the site?", a: "We deploy to Vercel, Netlify or your infrastructure — your accounts, your ownership." },
    ],
    timeline: "3–8 weeks",
    from: "From ₹9,000",
  },
];

export function getService(slug: string) {
  return servicesList.find((s) => s.slug === slug);
}

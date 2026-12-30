export type CaseStudy = {
  slug: string;
  title: string;
  sub: string;
  year: string;
  description: string;
  challenge: string;
  research: string;
  process: string;
  solution: string;
  outcome: string;
  color: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "northwind-capital",
    title: "Northwind Capital",
    sub: "Brand Identity · Website",
    year: "2025",
    description:
      "Repositioning a legacy investment firm with an editorial brand system and a confident, founder-friendly website.",
    challenge:
      "A legacy investment firm needed to attract a new generation of founders without losing the trust of its existing LP base.",
    research:
      "We interviewed 12 partners, audited 30 peers and mapped the positioning gap between traditional PE and modern operator-led funds.",
    process:
      "Strategy → naming refresh → identity system → editorial site with case studies, team and portfolio surfaces.",
    solution:
      "A confident, editorial brand built around a custom serif wordmark and a deep navy/violet palette.",
    outcome:
      "3× inbound deal flow within the first quarter post-launch. Inbound from operator-founders up 240%.",
    color: "from-purple-500/30 via-violet-500/10 to-transparent",
  },
  {
    slug: "halo-health",
    title: "Halo Health",
    sub: "Product Design · Design System",
    year: "2025",
    description:
      "A defensible product experience and tokenized design system that helped a women's health startup close a Series A.",
    challenge:
      "A women's health startup with a clunky MVP needed a defensible product experience to raise a Series A.",
    research:
      "Diary studies with 24 users, competitive teardown of 8 apps, clinical advisor interviews.",
    process:
      "New IA → flows for cycle, symptoms and care plans → mobile-first design system across iOS, Android and web.",
    solution:
      "Warm, calming visual language with a tokenized system the engineering team adopted in 6 weeks.",
    outcome:
      "DAU up 62%. NPS jumped from 22 → 51. Series A closed two months after launch.",
    color: "from-violet-500/30 via-primary/15 to-transparent",
  },
  {
    slug: "field-coffee-co",
    title: "Field Coffee Co.",
    sub: "Brand · Packaging",
    year: "2024",
    description:
      "A modular packaging system and typographic identity that scaled a specialty roaster from cafés to national grocery.",
    challenge:
      "A specialty roaster scaling from cafés to grocery needed shelf presence without losing craft credibility.",
    research:
      "Shopper studies in 6 stores, brand exercises with the founding team, supplier visits.",
    process:
      "Strategy → naming system → identity → packaging architecture across 14 SKUs.",
    solution:
      "A modular packaging system that scales by origin, roast and format with a typographic-led identity.",
    outcome:
      "Whole Foods national listing within 6 months. DTC sales up 4× year-over-year.",
    color: "from-pink-500/25 via-fuchsia-500/10 to-transparent",
  },
  {
    slug: "stride-analytics",
    title: "Stride Analytics",
    sub: "Landing Page · CRO",
    year: "2024",
    description:
      "A narrative-led landing page and messaging rewrite that lifted a B2B SaaS conversion rate by 5.25×.",
    challenge:
      "A B2B analytics SaaS had strong product-market fit but a landing page converting under 1%.",
    research:
      "Heatmaps, session replays, 9 customer interviews and messaging tests.",
    process:
      "Messaging rewrite → narrative-led page design → motion-rich hero → engineering hand-off.",
    solution:
      "A story-driven page with social proof above the fold and a value-led demo CTA.",
    outcome:
      "Conversion lifted from 0.8% to 4.2% — a 5.25× improvement on signups.",
    color: "from-indigo-500/30 via-violet-500/10 to-transparent",
  },
];

export function getCaseBySlug(slug: string) {
  return cases.find((c) => c.slug === slug);
}

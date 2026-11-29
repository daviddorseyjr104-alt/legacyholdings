/**
 * All site copy lives here so it can be edited without touching components.
 *
 * Honesty rule: Legacy Holdings is an emerging company. Do not add employees,
 * executives, portfolio companies, capital figures, testimonials,
 * acquisitions, or performance history unless they are real and approved.
 */

export const site = {
  name: "Legacy Holdings",
  tagline: "Built for generations",
  description:
    "Legacy Holdings partners with established business owners to strengthen operations, develop leadership, and build companies designed to thrive for generations.",
  mission: "Preserve, strengthen, and build enduring businesses for generations.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "daviddorseyjr104@gmail.com",
  linkedin: "https://www.linkedin.com/in/davon-dorsey-jr-3562ab2bb/",
  location: { city: "Torrance", region: "California", regionCode: "CA", country: "US" },
  serviceArea: "the United States",
};

export const founder = {
  name: "Davon Dorsey Jr.",
  role: "Founder",
  /** Set to "/media/founder.jpg" once the portrait is added to public/media. */
  photo: "/media/founder.jpg" as string | undefined,
  linkedin: "https://www.linkedin.com/in/davon-dorsey-jr-3562ab2bb/",
};

export const nav = [
  { label: "Our Philosophy", href: "#philosophy", id: "philosophy" },
  { label: "Our Approach", href: "#approach", id: "approach" },
  { label: "Business Owners", href: "#owners", id: "owners" },
  { label: "Industries", href: "#industries", id: "industries" },
  { label: "About", href: "#about", id: "about" },
] as const;

export const navCta = { label: "Partner With Us", href: "#contact", id: "contact" } as const;

export const hero = {
  eyebrow: "Built for generations",
  headline: "What you built deserves to endure.",
  body: "Legacy Holdings partners with business owners to strengthen operations, preserve their life's work, and build companies designed to thrive for generations.",
  primary: { label: "Start a Conversation", href: "#contact" },
  secondary: { label: "Discover Our Approach", href: "#approach" },
};

export const legacy = {
  eyebrow: "The importance of legacy",
  headline: "A business is more than a balance sheet.",
  body: [
    "Behind every established company are decades of early mornings, missed weekends, and decisions made with a payroll in mind. It is a web of relationships with customers, suppliers, and employees who have built their own lives around it.",
    "Much of what makes a business valuable never appears in its financial statements. It lives in people, in reputation, and in hard-won knowledge of how the work is done right.",
  ],
  ledgerTitle: "What the statements leave out",
  ledger: [
    { item: "Decades of sacrifice by the founder and family" },
    { item: "Customer relationships sealed with a handshake" },
    { item: "Know-how carried by long-tenured employees" },
    { item: "A reputation earned one job at a time" },
    { item: "A commitment to a community and its families" },
  ],
  ledgerValue: "Not recorded",
};

export const philosophy = {
  eyebrow: "Our philosophy",
  headline: "We think in generations.",
  intro:
    "Most capital is built around a holding period. Ours is built around a lifetime of stewardship. Four principles guide every partnership.",
  principles: [
    {
      n: "01",
      title: "Preserve the foundation.",
      body: "The reputation, relationships, and culture you built are the reason the business works. We protect them first and change them last.",
      plate: "workshop",
    },
    {
      n: "02",
      title: "Strengthen the business.",
      body: "Practical operational improvement covering systems, processes, reporting, and discipline, so good companies become more resilient ones.",
      plate: "factory",
    },
    {
      n: "03",
      title: "Develop the next generation of leadership.",
      body: "We help identify, mentor, and empower the people who will carry the business forward, so it no longer depends on any one person.",
      plate: "office",
    },
    {
      n: "04",
      title: "Build long-term shared ownership.",
      body: "Ownership is earned through contribution and agreed together. Incentives are aligned for decades, not for an exit.",
      plate: "horizon",
    },
  ],
  tenets: [
    "Trust before transactions.",
    "Contribution before ownership.",
    "Long-term thinking over short-term exits.",
    "Preserve what matters. Improve what works.",
    "Build businesses that outlive their founders.",
  ],
} as const;

export const model = {
  eyebrow: "Our operating model",
  headline: "Earn. Improve. Own. Endure.",
  intro:
    "We earn our place by contributing first. Ownership, if it comes, follows demonstrated value and a partnership both sides choose.",
  stages: [
    {
      n: "01",
      title: "Understand",
      body: "Learn the business, its people, its operations, and the owner's ambitions.",
      points: [
        "Time on the floor with your team",
        "Your goals for the business, and for yourself",
        "How work, cash, and decisions actually flow",
      ],
    },
    {
      n: "02",
      title: "Improve",
      body: "Identify operational bottlenecks and implement measurable improvements.",
      points: [
        "Bottlenecks prioritized by impact",
        "Systems, reporting, and accountability",
        "Improvements measured against agreed baselines",
      ],
    },
    {
      n: "03",
      title: "Partner",
      body: "Explore long-term operating partnerships and mutually agreed ownership opportunities.",
      points: [
        "Operating partnership structures",
        "Ownership earned through contribution",
        "Terms agreed mutually, never imposed",
      ],
    },
    {
      n: "04",
      title: "Endure",
      body: "Build sustainable leadership, resilient systems, and long-term business continuity.",
      points: [
        "Leadership that doesn't depend on the founder",
        "Documented know-how and resilient systems",
        "Continuity for employees, customers, and community",
      ],
    },
  ],
} as const;

export const industries = {
  eyebrow: "Industries",
  headline: "The businesses that keep the world moving.",
  intro:
    "We focus on essential, service-driven companies where skilled people, local reputation, and operational discipline create lasting value.",
  disclaimer:
    "These are sectors we intend to serve. They are not current holdings or portfolio companies.",
  items: [
    {
      n: "01",
      title: "HVAC & Mechanical Services",
      short: "HVAC & Mechanical",
      body: "Recurring service relationships, skilled technicians, and essential work that keeps buildings habitable all year.",
      plate: "rooftop",
    },
    {
      n: "02",
      title: "Plumbing & Electrical Services",
      short: "Plumbing & Electrical",
      body: "Licensed trades with deep local reputations, built one job, one customer, and one referral at a time.",
      plate: "conduit",
    },
    {
      n: "03",
      title: "Industrial & Manufacturing Services",
      short: "Industrial & Manufacturing",
      body: "Machining, fabrication, maintenance, and repair operations where know-how is the competitive advantage.",
      plate: "factory",
    },
    {
      n: "04",
      title: "Commercial & Facility Services",
      short: "Commercial & Facility",
      body: "The maintenance and building-services companies that keep commercial property safe, clean, and running.",
      plate: "facility",
    },
    {
      n: "05",
      title: "Logistics & Distribution",
      short: "Logistics & Distribution",
      body: "Warehousing, delivery, and distribution operations that reliably move goods between producers and customers.",
      plate: "docks",
    },
    {
      n: "06",
      title: "Business & Professional Services",
      short: "Business & Professional",
      body: "Firms built on expertise and long relationships, where people and process are the product.",
      plate: "office",
    },
  ],
} as const;

export const owners = {
  eyebrow: "For business owners",
  headline: "Your next chapter. On your terms.",
  body: "You have spent years, perhaps decades, building something that works. Whatever comes next should honor that. We work with owners who want the business to grow stronger, depend less on them, and stay true to what made it successful.",
  listTitle: "Owners come to us when they want to",
  goals: [
    "Reduce their day-to-day operational responsibilities.",
    "Improve business performance.",
    "Develop future leadership.",
    "Explore succession options.",
    "Protect their employees and company culture.",
    "Build a business that can operate independently of its founder.",
  ],
  cta: {
    eyebrow: "Confidential",
    title: "Begin with a private conversation.",
    body: "No obligation, no pressure, and no pitch deck required. Tell us about your business and what you want for its future. Conversations are held in confidence.",
    label: "Request a Confidential Conversation",
    href: "#contact",
  },
};

export const vision = {
  eyebrow: "Long-term vision",
  headline: ["Not built to be sold.", "Built to endure."],
  body: "Our ambition is to build a permanent home for enduring businesses through operational excellence, aligned ownership, and responsible stewardship.",
  horizon: ["Year 1", "Year 10", "Year 25", "Year 50", "Year 100"],
  horizonLabel: "Our planning horizon",
};

export const about = {
  eyebrow: "About Legacy Holdings",
  headline: "An emerging operating and ownership company.",
  body: [
    "Legacy Holdings is a young company with a long-term intention: to partner with established business owners, contribute real operational value, and earn ownership through partnerships both sides agree to.",
    "We are early in our journey, and we would rather say so plainly. What we offer is not a track record to point to. It is a clear philosophy, a hands-on approach, and a commitment to doing right by the businesses and people we work with.",
  ],
  pillars: [
    { label: "Mission", text: "Preserve, strengthen, and build enduring businesses for generations." },
    {
      label: "Model",
      text: "Contribute operational value first. Earn ownership through mutually agreed partnerships.",
    },
    {
      label: "Vision",
      text: "A permanent home for enduring businesses, stewarded for the next hundred years.",
    },
  ],
  notTitle: "What we are not",
  not: ["A venture capital firm", "A private equity fund", "A business brokerage"],
  notNote: "We do not buy to flip, and we are not working toward an exit.",
};

export const contact = {
  eyebrow: "Partner with us",
  headline: "Every legacy begins with a conversation.",
  body: "Share a little about your business and what you are hoping for. Everything you send is held in confidence, and there is no obligation of any kind.",
  industries: [
    "HVAC & Mechanical Services",
    "Plumbing & Electrical Services",
    "Industrial & Manufacturing Services",
    "Commercial & Facility Services",
    "Logistics & Distribution",
    "Business & Professional Services",
    "Other",
  ],
  years: ["Less than 5 years", "5–10 years", "10–20 years", "20–30 years", "30+ years"],
  interests: [
    "Operational improvement",
    "Leadership development",
    "Succession planning",
    "Long-term shared ownership",
    "Stepping back from day-to-day operations",
    "Just exploring",
  ],
};

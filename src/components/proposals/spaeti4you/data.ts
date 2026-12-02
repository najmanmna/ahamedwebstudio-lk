// ── Späti 4 You / 24U · Phase 1 proposal: content ───────────────────────────
// Source of truth: the agreed proposal brief, plus the indicative week ranges
// from the PDF version (Spaeti4You_24U_Phase1_Proposal_Ahamed_Web_Studio).
// Do not add scope here without a new agreement.

export const PROPOSAL_DATE = "2 December 2026";
export const PROJECT_FEE = 4500;
export const DELIVERY = "6–8 weeks";

export const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;

export const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "understanding", label: "Project understanding" },
  { id: "architecture", label: "Technical architecture" },
  { id: "scope", label: "Website scope" },
  { id: "quality", label: "Design & quality" },
  { id: "multi-brand", label: "Multi-brand architecture" },
  { id: "phases", label: "Phase 1 vs future" },
  { id: "experience", label: "Experience" },
  { id: "timeline", label: "Timeline" },
  { id: "investment", label: "Investment" },
  { id: "ownership", label: "Ownership & handover" },
  { id: "support", label: "Support & responsibilities" },
  { id: "next-steps", label: "Next steps" },
] as const;

export const HIGHLIGHTS = [
  { label: "Locations", value: "7 stores", note: "5 active · 2 planned" },
  { label: "Languages", value: "German · English", note: "German by default" },
  { label: "Content", value: "Sanity CMS", note: "Managed by your team" },
  { label: "Ownership", value: "Client-owned", note: "Accounts, code and designs" },
];

export const BRANDS = [
  { name: "Späti 4 You", phase1: true },
  { name: "Market 4U" },
  { name: "24U Quick Market" },
  { name: "24U To Go" },
  { name: "24U Café & Bakery" },
  { name: "24U Express" },
  { name: "24U Fresh" },
] as { name: string; phase1?: boolean }[];

export const STACK: [string, string][] = [
  ["Frontend", "Next.js App Router"],
  ["UI", "React and TypeScript"],
  ["Styling", "Tailwind CSS"],
  ["CMS", "Sanity"],
  ["Hosting", "Vercel Pro"],
  ["Version control", "GitHub"],
  ["Monorepo", "Turborepo and pnpm"],
  ["Animations", "GSAP / Framer Motion"],
  ["Email", "Resend"],
  ["Maps", "Google Maps Platform"],
  ["Design", "Figma"],
];

export type ArchNode = { id: string; title: string; sub: string; body: string };

export const ARCH_FLOW: ArchNode[] = [
  {
    id: "visitors",
    title: "Visitors",
    sub: "Mobile and desktop",
    body: "Customers, job seekers, landlords and business partners reach the website on any device.",
  },
  {
    id: "domain",
    title: "spaeti4you.de",
    sub: "Your domain",
    body: "Your existing domain points to the website. The domain and its DNS stay in your account.",
  },
  {
    id: "nextjs",
    title: "Next.js application",
    sub: "Hosted on Vercel Pro",
    body: "Next.js renders the website in German and English, and Vercel hosts it on your own Vercel Pro account.",
  },
  {
    id: "sanity",
    title: "Sanity CMS",
    sub: "Content managed by your team",
    body: "Sanity is where your team manages the content: stores, categories, vacancies, news and site text.",
  },
];

export const ARCH_PACKAGES = {
  id: "packages",
  title: "Shared packages",
  sub: "Turborepo monorepo",
  body: "Turborepo lets several brands reuse the same technical foundations, so the next 24U brand starts from proven building blocks instead of from scratch.",
  items: ["UI components", "Design tokens", "CMS schemas and queries", "Types", "Configuration", "Shared utilities"],
};

// Proposed main navigation for spaeti4you.de. A presentation change only:
// every page in SCOPE below is still built. Social lives in the footer.
export type NavItem = { label: string; children?: string[] };

export const NAV: NavItem[] = [
  { label: "Home" },
  { label: "About" },
  { label: "Stores" },
  { label: "Assortment" },
  { label: "Careers" },
  { label: "Company", children: ["Expansion", "Partnerships", "News"] },
  { label: "Contact" },
];

export type ScopeItem = { letter: string; title: string; items: string[]; note?: string };

export const SCOPE: ScopeItem[] = [
  {
    letter: "A",
    title: "Homepage",
    items: [
      "Animated full-screen hero",
      "Brand introduction",
      "Retail concept presentation",
      "Featured store locations",
      "Visual assortment showcase",
      "Expansion opportunities section",
      "Careers section and latest news",
      "Social media integration",
      "Responsive layouts",
      "Premium interactions and transitions",
    ],
  },
  {
    letter: "B",
    title: "About Us",
    items: [
      "Company and brand story",
      "Retail concept",
      "Brand values",
      "Customer experience",
      "Corporate photography and architectural visualisations",
    ],
  },
  {
    letter: "C",
    title: "Store locator",
    items: [
      "Interactive Google Maps locator",
      "Seven locations",
      "Store listing with operational status",
      "Individual store pages",
      "Photographs, address, opening hours, services and available categories",
      "Google Maps directions",
      "CMS-managed store information",
    ],
  },
  {
    letter: "D",
    title: "Product categories & assortment",
    items: [
      "Dedicated assortment page",
      "Approximately 11 visual categories",
      "Category images and descriptions",
      "Dynamic category detail pages",
      "Sanity CMS management",
    ],
  },
  {
    letter: "E",
    title: "Careers",
    items: [
      "CMS-managed vacancies",
      "Individual vacancy detail pages",
      "Application form: name, email, phone, cover letter and CV upload",
      "Applicant confirmation",
      "Recruitment-team email notification",
      "Secure private CV storage",
    ],
    note: "Applicant tracking and recruitment management systems are not included.",
  },
  {
    letter: "F",
    title: "Expansion & real estate",
    items: [
      "Dedicated page for property owners, landlords and real estate partners",
      "Property opportunity information",
      "Property submission form",
      "Optional photographs and documents",
      "Email notifications",
    ],
    note: "A property enquiry channel, not a franchise application system.",
  },
  {
    letter: "G",
    title: "Business partnerships",
    items: [
      "Partnership introduction",
      "Business collaboration information",
      "Partnership enquiry form",
      "Company and contact details",
      "Email notifications",
    ],
  },
  {
    letter: "H",
    title: "News & updates",
    items: ["CMS-managed articles", "News listing and article pages", "Featured images", "Publication dates", "SEO metadata"],
  },
  {
    letter: "I",
    title: "Social media",
    items: ["Social profile links and icons", "Selected social content showcase where appropriate"],
    note: "Placed in the footer and relevant sections rather than as a separate menu item.",
  },
  {
    letter: "J",
    title: "Contact",
    items: ["Contact information", "Social links", "General enquiry form", "Email notifications and confirmation messages"],
  },
];

export const DESIGN_PROCESS = [
  "Complete UI/UX design in Figma",
  "Custom visual design system",
  "Typography, colours, spacing and reusable components",
  "High-fidelity desktop layouts",
  "Mobile layouts",
  "Tablet-responsive considerations",
  "Clickable Figma prototype",
  "Design presentation and client approval",
  "Editable Figma source files",
];

export const QUALITY: { title: string; items: string[] }[] = [
  {
    title: "SEO",
    items: [
      "Technical SEO foundations",
      "SEO-friendly URLs",
      "Dynamic metadata",
      "Open Graph",
      "XML sitemap",
      "robots.txt",
      "Structured data for business and location pages",
      "German and English SEO",
      "Canonical URLs and hreflang",
    ],
  },
  {
    title: "Performance",
    items: [
      "Responsive image optimisation",
      "Efficient loading",
      "Server-side rendering and static generation where suitable",
      "Code splitting",
      "Animation optimisation",
      "Core Web Vitals optimisation",
      "Responsive testing",
    ],
  },
  {
    title: "Languages",
    items: [
      "German as default",
      "English as secondary",
      "Localised content through Sanity",
      "Language switcher",
      "Localised routes: /de/ and /en/",
      "Language-specific metadata",
    ],
  },
  {
    title: "Privacy & security",
    items: [
      "Cookie consent functionality",
      "Secure form processing",
      "Private file handling",
      "Privacy notices on forms",
      "Secure environment configuration",
      "Privacy-conscious third-party integrations",
    ],
  },
];

export const MONOREPO_ROLES: [string, string][] = [
  ["apps/spaeti4you", "The Phase 1 Next.js website"],
  ["apps/studio", "Sanity Studio, the editing interface"],
  ["packages/ui", "Shared React components"],
  ["packages/design-tokens", "Colours, type and spacing per brand"],
  ["packages/cms", "Brand-aware Sanity schemas and queries"],
  ["packages/types · config · utils", "Shared definitions, configuration and helpers"],
];

export const BRAND_OWN = ["Identity", "Styling", "Domain", "User experience"];
export const BRAND_SHARED = ["React components", "Design tokens", "Sanity schemas", "Shared configuration", "Utilities"];

export const PHASE1_INCLUDED = [
  "Turborepo monorepo foundation",
  "Initial Späti 4 You Next.js application",
  "Shared component library foundation",
  "Brand-specific design tokens",
  "Centralised Sanity CMS foundation",
  "Multi-language architecture",
  "Multi-domain-ready architecture",
  "Initial deployment and domain configuration",
  "CMS content management",
  "Shared technical packages",
];

export const FUTURE_NOT_INCLUDED = [
  "Market 4U website",
  "24U umbrella website",
  "Additional brand applications",
  "Extended brand CMS and permissions",
  "E-commerce",
  "Online ordering",
  "Inventory management",
  "POS integrations",
  "Customer accounts",
  "Mobile applications",
  "Loyalty and rewards",
  "Digital coupons and vouchers",
  "Franchise management",
];

export const PORTFOLIO = [
  {
    name: "Elvyn Store",
    kind: "Retail · e-commerce",
    points: ["Product collections", "Product presentation", "Pricing and promotions", "Online retail experience"],
    url: "https://elvynstore.com",
    host: "elvynstore.com",
    image: "/proposals/spaeti4you/elvyn-store.webp",
  },
  {
    name: "The Harley Lounge",
    kind: "Premium brand · editorial",
    points: ["Private members' club", "Editorial storytelling", "Services and membership tiers"],
    url: "https://theharleylounge.com",
    host: "theharleylounge.com",
    image: "/proposals/spaeti4you/harley-lounge.webp",
  },
];

// Indicative week ranges (from the PDF timeline), not fixed dates. 0.5 = mid-week.
export const TIMELINE: { title: string; detail: string; start: number; end: number }[] = [
  { title: "Planning & architecture", detail: "Planning, design direction, technical foundation", start: 0, end: 1 },
  { title: "UI/UX design & Figma approval", detail: "Figma design, client presentation and approval", start: 0, end: 2 },
  { title: "Platform foundation & CMS", detail: "Monorepo, Next.js, Sanity, shared components", start: 2, end: 4 },
  { title: "Website development", detail: "Pages, store locator, CMS, forms, animations", start: 3, end: 6 },
  { title: "CMS, forms & integrations", detail: "Content population, integrations, testing", start: 5, end: 7 },
  { title: "QA, deployment & handover", detail: "Final quality assurance, deployment, training, handover", start: 6, end: 8 },
];

export const INVEST_INCLUDED = [
  "Complete UI/UX and Figma design",
  "Next.js website development",
  "Turborepo monorepo foundation",
  "Shared technical packages",
  "Sanity CMS implementation",
  "Seven initial store locations",
  "Approximately 11 product categories",
  "All agreed pages and functionality",
  "German and English support",
  "Google Maps integration",
  "Resend email integration",
  "Forms and integrations",
  "SEO and performance optimisation",
  "Deployment and domain connection",
  "Documentation and handover",
  "30 days complimentary post-launch support",
];

export const INVEST_EXCLUDED = [
  "Third-party subscriptions",
  "Hosting and infrastructure usage",
  "Domain renewal charges",
  "Paid storage usage",
  "New features outside the agreed scope",
  "Future brand websites and integrations",
];

const MILESTONE_SPLIT: [string, number][] = [
  ["Project commencement", 30],
  ["Figma design approval", 25],
  ["Development completion / staging", 30],
  ["Production launch and handover", 15],
];

export const MILESTONES = MILESTONE_SPLIT.map(([label, pct]) => ({
  label,
  pct,
  amount: (PROJECT_FEE * pct) / 100,
}));

// Fail the build if the schedule ever stops adding up to the agreed fee.
{
  const pct = MILESTONES.reduce((s, m) => s + m.pct, 0);
  const total = MILESTONES.reduce((s, m) => s + m.amount, 0);
  if (pct !== 100 || total !== PROJECT_FEE) {
    throw new Error(`Payment schedule mismatch: ${pct}% / €${total}`);
  }
}

export const INFRA: { service: string; plan: string; cost: string; href: string }[] = [
  { service: "Vercel", plan: "Pro", cost: "$20/month", href: "https://vercel.com/pricing" },
  { service: "Sanity", plan: "Free initially, subject to requirements", cost: "$0/month", href: "https://www.sanity.io/pricing" },
  { service: "Resend", plan: "Free initially", cost: "$0/month", href: "https://resend.com/pricing" },
  { service: "Google Maps", plan: "Usage-based", cost: "$0 within the free allowance", href: "https://mapsplatform.google.com/pricing/" },
];

export const INFRA_NOTES = [
  "Vercel Pro includes a $20 monthly usage credit and one deploying seat. Additional usage and seats may cost more.",
  "Sanity Growth may start at $15 per seat/month if private datasets or additional permissions are needed.",
  "Resend Free includes 3,000 emails/month and 100/day; Pro starts at $20/month.",
  "Google Maps Dynamic Maps has a monthly free allowance of 10,000 billable events per SKU, followed by usage charges.",
  "Private storage may add usage-based charges.",
  "STRATO domain renewal remains separate.",
];

export const CLIENT_OWNED = [
  "GitHub repository",
  "Custom source code",
  "Editable Figma designs",
  "Sanity CMS configuration",
  "Hosting account",
  "Domain and DNS configuration",
  "Third-party accounts",
  "Technical documentation",
];

export const HANDOVER = [
  "Source code and repository access",
  "Installation instructions",
  "Deployment guide",
  "Environment configuration documentation",
  "CMS management documentation",
  "Basic architecture documentation",
  "Figma source files",
  "One CMS training session",
];

export const SUPPORT_INCLUDED = [
  "Bugs in delivered functionality",
  "Implementation issues",
  "CMS and deployment assistance",
  "Minor technical corrections",
];
export const SUPPORT_EXCLUDED = ["New functionality", "Major redesigns", "Additional integrations"];

export const CLIENT_SUPPLIES = [
  "Brand assets and logos",
  "Presentations and visualisations",
  "Store photographs",
  "Approved business content",
  "German and English translations",
  "Store details and hours",
  "Category information and imagery",
  "Job vacancy content",
  "Contact information",
  "Legal and privacy texts",
  "Account and domain access",
];

export const NEXT_STEPS = [
  "Confirm the proposal and place the commencement order via Fiverr.",
  "Kickoff call, account setup and content checklist in week 1.",
  "Figma design begins.",
];

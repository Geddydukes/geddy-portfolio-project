export const me = {
  name: "Geddy Dukes",
  roleLine: "ML & Sales Engineer at Danti · SF Bay Area",
  headline: "I build AI systems for messy, regulated work where hallucinations aren't an option.",
  headlineLead: "I build AI systems for messy, regulated work",
  headlineAccent: "where hallucinations aren't an option.",
  intro:
    "Currently building geospatial intelligence products and leading customer technical evaluations at Danti. Before engineering full-time, I spent five years inside affordable housing and community-development finance—underwriting loans up to $3M and managing $100M in regulated capital programs. On weekends I train small transformers on a Mac Mini and hack Game Boy Advance ROMs.",
  principleQuote:
    "In industries that require precision and auditability, LLMs should be treated as inexperienced contributors.",
  principleSource: "From my Provenance writeup",
  principleHref: "/blog/provenance-ai-underwriting",
  now: [
    { label: "Day job", value: "Sales & ML Engineering at Danti" },
    { label: "Side build", value: "Provenance — evidence-first credit underwriting" },
    { label: "For fun", value: "Pokémon Legacy: Concord Edition (4-region GBA)" },
  ],
  location: "SF Bay Area · Open to in-person and remote",
  email: "geddydukes@gmail.com",
  phone: "707-799-1271",
  links: {
    site: "https://geddydukes.com",
    github: "https://github.com/Geddydukes",
    linkedin: "https://www.linkedin.com/in/geddy-dukes/",
  },
}

export const story = {
  heading: "How I got here",
  paragraphs: [
    "My interest in public-interest and regulated software started long before I wrote production code. Growing up with a single disabled mother in HUD housing, I saw early on that slow, paper-heavy bureaucracy isn't an abstract annoyance—it directly shapes a family's stability.",
    "That pulled me into affordable housing finance and community-development lending first: recovering $2M in overdue housing subsidies at Dorjil, then spending three and a half years at Community Vision managing catalytic capital programs and underwriting loans up to $3M. Living inside those audits and compliance cycles is what pushed me into systems engineering—building deterministic tools that remove paperwork without ever hiding the math or handing human judgment to a black box.",
  ],
}

export type ExperienceItem = {
  company: string
  role: string
  range: string
  location?: string
  impactTag: string
  summary: string
  bullets: string[]
  highlight?: string
}

export const experience: ExperienceItem[] = [
  {
    company: "Danti",
    role: "Sales Engineer",
    range: "Sep 2026 – Present",
    impactTag: "Technical sales · ML & core eng",
    summary:
      "Owning technical discovery, architecture walkthroughs, AI reliability boundaries, and deployment scoping across ML and general engineering.",
    bullets: ["Sales Engineer supporting both ML and general engineering"],
  },
  {
    company: "Danti",
    role: "ML Engineer (Intern → Full-Time)",
    range: "Feb – Sep 2026",
    impactTag: "Intern → FT in 7 mo · 3 MVPs",
    summary:
      "Conceived and shipped Danti's Monitoring, Daily Brief, and CRE site-intelligence MVPs on grounded LLM workflows, hardening access controls and provider fallbacks.",
    bullets: [
      "Conceived and built Danti's Monitoring and Daily Brief products",
      "Identified a commercial real estate site-intelligence opportunity and built it from concept through MVP",
      "Hardened scaling, schema, access controls, and production AI workflows",
    ],
  },
  {
    company: "Community Vision",
    role: "Credit Analyst & Catalytic Capital Program Manager",
    range: "Dec 2023 – Nov 2025",
    location: "Remote",
    impactTag: "$30M program · $3M deals",
    summary:
      "Managed a $30M catalytic capital program, underwrote loans up to $3M, and built an internal financial spreading platform (Next.js / PostgreSQL) with RBAC and audit logs.",
    bullets: [
      "Built production financial spreading platform used across millions in loan volume",
      "Managed $30M catalytic capital program and personally underwrote loan deals up to $3M",
    ],
  },
  {
    company: "Community Vision",
    role: "Catalytic Capital Program Analyst",
    range: "Jun 2022 – Dec 2023",
    impactTag: "~$100M programs · +20% eff.",
    summary:
      "Coordinated budgeting and performance tracking across ~$100M in programs and managed AHP and AHEAD compliance cycles (~20% operational efficiency gain).",
    bullets: [
      "Improved program operational efficiency ~20% through data modeling",
      "Coordinated budgeting and performance tracking across ~$100M in programs",
    ],
  },
  {
    company: "Dorjil Company",
    role: "Finance Project Manager",
    range: "May 2020 – Oct 2021",
    impactTag: "$2M audit · $400K+ subsidies",
    summary:
      "Built Python/SQL automation securing $400K+ in affordable-housing operating subsidies and led a multi-year audit recovering $2M in overdue funds.",
    bullets: [
      "Built Python/SQL automation tools that secured $400K+ in operating subsidies",
      "Led multi-year audit that recovered $2M in overdue operating subsidies",
    ],
  },
  {
    company: "Blindly",
    role: "Full-Stack Software Engineer (Contract)",
    range: "Jun – Sep 2020",
    impactTag: "ID verification · Node/React",
    summary:
      "Implemented ID parsing and verification workflows (Node.js / React / Redux) for production identity authentication.",
    bullets: ["Implemented ID parsing and verification system (Node.js/React/Redux)"],
  },
]

export type ProjectLink = {
  type: "github" | "npm" | "docs" | "demo" | "site" | "blog" | "pypi" | "case-study" | "writeup" | "playtest"
  href: string
  label: string
}

export type Project = {
  slug: string
  name: string
  shortTitle: string
  label: string
  visual: "provenance" | "tiny-llm" | "agentft" | "concord"
  image?: { src: string; alt: string; width: number; height: number }
  impactStatement: string
  summary: string
  metric: string
  stack: string[]
  links: ProjectLink[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: "provenance",
    name: "Provenance",
    shortTitle: "Provenance",
    label: "Credit Underwriting · Active Build",
    visual: "provenance",
    impactStatement:
      "Evidence-first underwriting and covenant-monitoring workbench for CDFIs and mission lenders.",
    summary:
      "Separates bounded LLM extraction from deterministic DSCR math so every cell, adjustment, and memo paragraph links back to its exact PDF page.",
    metric: "199 backend tests · cell-to-PDF audit trail",
    stack: ["Python", "FastAPI", "TypeScript", "React", "PostgreSQL"],
    links: [
      { type: "blog", href: "/blog/provenance-ai-underwriting", label: "Architecture writeup" },
      { type: "github", href: "https://github.com/Geddydukes/underwriting_agent", label: "GitHub" },
    ],
    featured: true,
  },
  {
    slug: "tiny-llm",
    name: "TinyLLM",
    shortTitle: "TinyLLM",
    label: "Research · Featured in TLDR AI",
    visual: "tiny-llm",
    impactStatement:
      "67M-parameter transformer trained from scratch on a 24GB M4 Mac Mini.",
    summary:
      "Implemented RoPE, RMSNorm, SwiGLU, memory-mapped shards, and replay-buffered continual learning with strict evaluation gates.",
    metric: "93.94% exact match · CLI command eval",
    stack: ["Python", "PyTorch", "WandB"],
    links: [
      { type: "blog", href: "/blog/tiny-llm", label: "Read essay" },
      { type: "github", href: "https://github.com/Geddydukes/tiny_llm", label: "GitHub" },
      { type: "demo", href: "https://huggingface.co/spaces/Geddydukes/Tiny_llm", label: "Live demo" },
    ],
    featured: true,
  },
  {
    slug: "agentft",
    name: "AgentFT",
    shortTitle: "AgentFT",
    label: "Open Source · PyPI",
    visual: "agentft",
    impactStatement:
      "Evaluation harness that treats AI agents like testable software artifacts.",
    summary:
      "Async task runner, composite judges, and trace-level regression diffs to catch silent prompt, model, or tool regressions before shipping.",
    metric: "Published on PyPI · trace-level eval diffs",
    stack: ["Python", "AsyncIO", "PyTorch", "Jinja2"],
    links: [
      { type: "pypi", href: "https://pypi.org/project/agentft/", label: "View on PyPI" },
      { type: "github", href: "https://github.com/Geddydukes/agentflowtest", label: "GitHub" },
    ],
    featured: true,
  },
  {
    slug: "concord-edition",
    name: "Pokémon Legacy: Concord Edition",
    shortTitle: "Concord Edition",
    label: "Creative Engineering · GBA ROM Hack",
    visual: "concord",
    image: {
      src: "/games/concord-thumb.webp",
      alt: "Pokémon Legacy: Concord Edition title screen showing Kanto, Johto, Hoenn, and Sinnoh",
      width: 640,
      height: 427,
    },
    impactStatement:
      "Four regions, one GBA cartridge, 24 playable campaign orders—engineered like production software.",
    summary:
      "Built on pokeemerald-expansion with a JSON content registry, 256 Gym variants, versioned save migrations, and automated ARM tests.",
    metric: "4 regions · 24 orders · 256 Gym variants",
    stack: ["C", "ARM Assembly", "Python", "Make"],
    links: [
      { type: "case-study", href: "/creative/concord-edition", label: "Project notes" },
      { type: "github", href: "https://github.com/Geddydukes/Pokemon-Legacy-Concord", label: "GitHub" },
      { type: "playtest", href: "/playtest", label: "Playtest board" },
    ],
    featured: true,
  },
]

export const contactInfo = {
  heading: "Say hi",
  body: "Open to conversations on Sales Engineering, Forward-Deployed AI, and audit-first credit or public-sector software. Email is the fastest way to reach me.",
  location: "SF Bay Area · Open to in-person and remote",
}

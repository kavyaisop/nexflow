import {
  AppWindow,
  Bot,
  Building2,
  Cloud,
  Code2,
  Database,
  Factory,
  FileCode2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LifeBuoy,
  MonitorCog,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon
} from "lucide-react";

export type RouteHref =
  | "/"
  | "/services"
  | "/industries"
  | "/process"
  | "/about"
  | "/contact"
  | "/careers"
  | "/privacy"
  | "/terms"
  | "/cookies";

export type SearchItem = {
  title: string;
  description: string;
  href: RouteHref | string;
  group: string;
};

export const companyTagline = "Engineering Intelligent Software.";

export const companyDescription =
  "NexFlow designs and builds AI agents, enterprise software, and product-grade digital experiences for teams that need clarity, speed, and long-term maintainability.";

export const searchIndex: SearchItem[] = [
  { title: "Home", description: "Overview of NexFlow capabilities and work", href: "/", group: "Pages" },
  { title: "Services", description: "AI, SaaS, platforms, automation, and more", href: "/services", group: "Pages" },
  { title: "Process", description: "How we discover, design, build, and launch", href: "/process", group: "Pages" },
  { title: "About", description: "Mission, values, and leadership", href: "/about", group: "Pages" },
  { title: "Industries", description: "Healthcare, finance, logistics, and others", href: "/industries", group: "Pages" },
  { title: "Careers", description: "Open roles and culture", href: "/careers", group: "Pages" },
  { title: "Contact", description: "Start a project or book a call", href: "/contact", group: "Pages" },
  { title: "AI Agent Development", description: "Autonomous and supervised agents", href: "/services", group: "Services" },
  { title: "Custom SaaS", description: "Differentiated product systems", href: "/services", group: "Services" },
  { title: "Enterprise Platforms", description: "Governance and workflow at scale", href: "/services", group: "Services" },
  { title: "Privacy Policy", description: "How we handle data", href: "/privacy", group: "Legal" },
  { title: "Terms of Service", description: "Website and project terms", href: "/terms", group: "Legal" }
];

export const footerColumns = {
  services: [
    { label: "AI Agent Development", href: "/services" },
    { label: "Custom SaaS", href: "/services" },
    { label: "Enterprise Platforms", href: "/services" },
    { label: "Automation", href: "/services" },
    { label: "Cloud Infrastructure", href: "/services" },
    { label: "UI / UX Design", href: "/services" }
  ],
  industries: [
    { label: "Healthcare", href: "/industries" },
    { label: "Finance", href: "/industries" },
    { label: "Logistics", href: "/industries" },
    { label: "Education", href: "/industries" },
    { label: "Retail", href: "/industries" }
  ],
  resources: [
    { label: "Case Studies", href: "/#case-studies" },
    { label: "Open Source", href: "/#research" },
    { label: "Research Notes", href: "/#research" },
    { label: "Blog", href: "/contact" },
    { label: "Documentation", href: "/contact" }
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Process", href: "/process" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" }
  ]
};

export const socialLinksDetailed = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" }
];

export type NavItem = {
  label: string;
  href: RouteHref;
};

export type ServiceDetail = {
  icon: LucideIcon;
  title: string;
  summary: string;
  benefits: string[];
  process: string[];
  technologies: string[];
  deliverables: string[];
};

export type Industry = {
  icon: LucideIcon;
  title: string;
  focus: string;
  challenges: string[];
  outcomes: string[];
};

export type ProcessStep = {
  step: string;
  title: string;
  copy: string;
  output: string;
};

export const siteNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" }
];

export const liveMetrics = [
  { label: "Enterprise deployments", value: "140+" },
  { label: "Production AI systems", value: "48" },
  { label: "Countries served", value: "12" }
];

export const featuredProducts = [
  {
    title: "NexOS",
    tag: "Control plane",
    copy: "The operating layer for teams managing agents, approvals, workflows, and live product telemetry in one cinematic interface.",
    gradient: "linear-gradient(135deg, rgba(0,229,255,0.2) 0%, rgba(11,15,20,0.95) 50%, rgba(139,92,246,0.15) 100%)",
    features: ["Agent orchestration", "Live telemetry", "Approval gates"]
  },
  {
    title: "Signal",
    tag: "Decision intelligence",
    copy: "A decision surface that transforms product, support, and revenue signals into action — without adding noise to your stack.",
    gradient: "linear-gradient(225deg, rgba(139,92,246,0.25) 0%, rgba(4,4,4,0.9) 60%, rgba(59,130,246,0.12) 100%)",
    features: ["Signal fusion", "Priority routing", "Explainable AI"]
  },
  {
    title: "Orbit",
    tag: "Client experience",
    copy: "A premium portal for roadmap visibility, launch reviews, and stakeholder collaboration that feels like the future of delivery.",
    gradient: "linear-gradient(180deg, rgba(16,185,129,0.15) 0%, rgba(11,15,20,0.95) 70%, rgba(0,229,255,0.1) 100%)",
    features: ["Stakeholder portal", "Launch reviews", "Async rhythm"]
  }
];

export const caseStudies = [
  {
    title: "Northstar Health",
    sector: "Healthcare · AI Operations",
    summary: "Rebuilt clinical intake with an agent layer that reduced manual routing by 67% while maintaining full audit compliance.",
    gradient: "linear-gradient(135deg, rgba(0,229,255,0.15), rgba(139,92,246,0.1))",
    metrics: [
      { value: "67%", label: "Less manual routing" },
      { value: "3.2×", label: "Faster intake" }
    ]
  },
  {
    title: "Vault Capital",
    sector: "Finance · Decision Systems",
    summary: "Designed a risk intelligence platform where analysts navigate complex data through a calm, editorial interface language.",
    gradient: "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(59,130,246,0.08))",
    metrics: [
      { value: "41%", label: "Faster approvals" },
      { value: "99.9%", label: "Uptime SLA" }
    ]
  },
  {
    title: "Helix Logistics",
    sector: "Logistics · Automation",
    summary: "Orchestrated shipment exception handling with AI agents that coordinate across teams, carriers, and customer touchpoints.",
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(0,229,255,0.08))",
    metrics: [
      { value: "52%", label: "Fewer escalations" },
      { value: "18min", label: "Avg resolution" }
    ]
  }
];

export const careerRoles = [
  {
    title: "Senior Product Designer",
    team: "Experience",
    location: "Remote · Global",
    type: "Full-time"
  },
  {
    title: "Staff Frontend Engineer",
    team: "Engineering",
    location: "Remote · Global",
    type: "Full-time"
  },
  {
    title: "AI Systems Architect",
    team: "Intelligence",
    location: "Remote · Global",
    type: "Full-time"
  },
  {
    title: "Design Engineer",
    team: "Experience",
    location: "Remote · Global",
    type: "Full-time"
  }
];

export const footerLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" }
];

export const socialLinks = socialLinksDetailed.map((s) => s.label);

export const heroStats = [
  { label: "Product lens", value: "AI-first, design-led" },
  { label: "Build style", value: "Systems over screens" },
  { label: "Delivery posture", value: "Premium, calm, precise" }
];

export const showcaseCards = [
  { title: "Intelligent orchestration", copy: "One interface for prompts, tools, and decisions.", metric: "Less manual routing" },
  { title: "Operational clarity", copy: "Dashboards that show what matters, when it matters.", metric: "Single source of truth" },
  { title: "Premium delivery", copy: "A design language that feels custom and durable.", metric: "Design system first" }
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "TailwindCSS",
  "Framer Motion",
  "OpenAI",
  "Claude",
  "Gemini",
  "MCP",
  "LangChain",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes"
];

export const openSourceProjects = [
  {
    title: "Neon Kit",
    copy: "A premium UI primitives package for glass panels, motion cards, and dark-mode shells."
  },
  {
    title: "Signal Lattice",
    copy: "Experimental patterns for AI dashboards, timelines, and information-dense interfaces."
  },
  {
    title: "Flow Ops",
    copy: "Reusable workflow components for approvals, telemetry, and product delivery systems."
  }
];

export const researchNotes = [
  {
    title: "AI trust patterns",
    copy: "Designing outputs that feel accountable, explainable, and calm under pressure."
  },
  {
    title: "Interaction density",
    copy: "Balancing information richness with whitespace so complex products stay readable."
  },
  {
    title: "Motion hierarchy",
    copy: "Using movement only where it helps users orient, learn, or decide."
  }
];

export const globalPresence = [
  "North America",
  "Europe",
  "Middle East",
  "APAC",
  "Remote-first teams",
  "Distributed leadership"
];

export const testimonials = [
  {
    quote: "The experience felt like a product organization, not a vendor.",
    name: "Maya Patel",
    role: "VP Product, Northstar Health"
  },
  {
    quote: "Every screen made the complex stuff feel obvious.",
    name: "Jordan Lee",
    role: "COO, Vault Capital"
  },
  {
    quote: "It was calm, premium, and genuinely useful.",
    name: "Sofia Martinez",
    role: "Director of Operations, Helix Logistics"
  }
];

export const services: ServiceDetail[] = [
  {
    icon: Bot,
    title: "AI Agent Development",
    summary: "Autonomous and supervised agents for support, research, operations, and internal knowledge work.",
    benefits: ["Reduce repetitive work", "Improve decision speed", "Operate with guardrails"],
    process: ["Use-case mapping", "Tool and policy design", "Prototype delivery", "Production rollout"],
    technologies: ["OpenAI", "Claude", "LangChain", "MCP", "Vector Databases"],
    deliverables: ["Agent blueprint", "Prompt and tool map", "Telemetry dashboard", "Adoption guide"]
  },
  {
    icon: Code2,
    title: "Custom SaaS",
    summary: "A full product system for teams that need differentiated software instead of templates.",
    benefits: ["Own the roadmap", "Ship faster", "Scale cleanly"],
    process: ["Product framing", "Interaction design", "Frontend build", "Launch support"],
    technologies: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    deliverables: ["Design system", "Production UI", "Admin surface", "Launch checklist"]
  },
  {
    icon: Building2,
    title: "Enterprise Platforms",
    summary: "Large-scale internal and customer-facing platforms with governance, workflows, and access control.",
    benefits: ["Enterprise readiness", "Structured permissions", "Reliable operations"],
    process: ["Architecture review", "Security planning", "Build and integrate", "Hardening"],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
    deliverables: ["Platform architecture", "System modules", "Auth patterns", "Runbooks"]
  },
  {
    icon: Workflow,
    title: "Automation",
    summary: "Workflow automation that removes friction from handoffs, approvals, and repetitive tasks.",
    benefits: ["Lower manual load", "Fewer errors", "Faster throughput"],
    process: ["Process audit", "State mapping", "Workflow build", "Monitoring"],
    technologies: ["n8n", "Webhooks", "MCP", "PostgreSQL"],
    deliverables: ["Automation map", "Approval logic", "Alerting flow", "Ops dashboard"]
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    summary: "Secure infrastructure foundations for software, AI, and data products that need to stay resilient.",
    benefits: ["Lower operational risk", "Scalable deployment", "Better observability"],
    process: ["Environment design", "CI/CD setup", "Infrastructure as code", "Load testing"],
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
    deliverables: ["Infra blueprint", "Deployment pipeline", "Monitoring stack", "Recovery plan"]
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    summary: "Native-feel mobile experiences for customers, teams, and field operations.",
    benefits: ["Higher engagement", "Offline-capable flows", "Device-native polish"],
    process: ["Journey mapping", "Prototype", "Build", "Store release"],
    technologies: ["React Native", "TypeScript", "REST APIs", "Analytics"],
    deliverables: ["Mobile design system", "App shell", "Release assets", "Feature roadmap"]
  },
  {
    icon: Sparkles,
    title: "UI / UX Design",
    summary: "A premium product language with strong hierarchy, motion, and accessibility from the start.",
    benefits: ["Better trust", "Faster adoption", "Cleaner information density"],
    process: ["Research", "Wireframes", "Visual system", "Handoff"],
    technologies: ["Figma", "Tokens", "Motion specs", "Responsive grids"],
    deliverables: ["Design system", "Key screens", "Interaction specs", "Accessibility notes"]
  },
  {
    icon: AppWindow,
    title: "API Development",
    summary: "Reliable APIs and integrations that power products, services, and AI workflows.",
    benefits: ["Stable integrations", "Clear contracts", "Future-ready architecture"],
    process: ["Schema design", "Endpoint build", "Security review", "Versioning"],
    technologies: ["Node.js", "NestJS", "Python", "FastAPI"],
    deliverables: ["API contract", "Auth flows", "Docs", "Test suite"]
  },
  {
    icon: MonitorCog,
    title: "DevOps",
    summary: "Operational systems for delivery, monitoring, rollback safety, and repeatable deployment.",
    benefits: ["Shorter release cycles", "Less deployment risk", "Stronger visibility"],
    process: ["Pipeline design", "Observability setup", "Release discipline", "Tuning"],
    technologies: ["GitHub Actions", "Docker", "Kubernetes", "Sentry"],
    deliverables: ["CI/CD pipeline", "Alerting strategy", "Ops checklist", "Release workflow"]
  },
  {
    icon: Users,
    title: "Product Strategy",
    summary: "Discovery, prioritization, and roadmap design that align product ambition with execution reality.",
    benefits: ["Sharper focus", "Less waste", "Better sequencing"],
    process: ["Stakeholder workshop", "Opportunity framing", "Roadmap logic", "Decision map"],
    technologies: ["Research synthesis", "Roadmapping", "Analytics", "Workshops"],
    deliverables: ["Strategy brief", "Roadmap", "Opportunity map", "Decision framework"]
  }
];

export const industries: Industry[] = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    focus: "Clinical support, patient operations, and secure workflow automation.",
    challenges: ["Slow intake", "Fragmented systems", "Compliance overhead"],
    outcomes: ["Faster throughput", "Cleaner handoffs", "Safer data handling"]
  },
  {
    icon: Landmark,
    title: "Finance",
    focus: "Risk, reporting, internal tools, and decision support systems.",
    challenges: ["Review bottlenecks", "Audit constraints", "Disconnected data"],
    outcomes: ["Better governance", "Faster approvals", "Higher analyst leverage"]
  },
  {
    icon: Building2,
    title: "Real Estate",
    focus: "Portfolio views, investor tools, and transaction workflow design.",
    challenges: ["Scattered inputs", "Slow coordination", "Unclear status"],
    outcomes: ["More responsive teams", "Cleaner reporting", "Reduced friction"]
  },
  {
    icon: GraduationCap,
    title: "Education",
    focus: "Student support, learning operations, and program delivery systems.",
    challenges: ["High service load", "Siloed data", "Reporting cost"],
    outcomes: ["Improved retention", "Faster support", "Better visibility"]
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    focus: "Commerce operations, merchandising, and support automation.",
    challenges: ["Demand swings", "Manual reconciliation", "Support scale"],
    outcomes: ["Better conversion", "Smarter inventory decisions", "Lower overhead"]
  },
  {
    icon: Factory,
    title: "Manufacturing",
    focus: "Quality monitoring, production visibility, and field coordination.",
    challenges: ["Downtime risk", "Legacy systems", "Latency"],
    outcomes: ["Less downtime", "Faster escalation", "Higher output"]
  },
  {
    icon: Globe2,
    title: "Logistics",
    focus: "Routing intelligence, shipment visibility, and exception handling.",
    challenges: ["Late updates", "Complex coordination", "Manual status"],
    outcomes: ["Better ETAs", "Fewer escalations", "Improved service levels"]
  },
  {
    icon: Building2,
    title: "Hospitality",
    focus: "Guest service, booking flows, and operational orchestration.",
    challenges: ["Peak demand", "Staff bandwidth", "Service inconsistency"],
    outcomes: ["Faster responses", "Better guest journeys", "More control"]
  },
  {
    icon: FileCode2,
    title: "Legal",
    focus: "Contract analysis, case support, and document-heavy systems.",
    challenges: ["Review time", "Knowledge reuse", "Accuracy demands"],
    outcomes: ["Faster review", "Better traceability", "Higher consistency"]
  },
  {
    icon: Rocket,
    title: "Construction",
    focus: "Project coordination, reporting, and field visibility.",
    challenges: ["Timeline risk", "Communication gaps", "Manual updates"],
    outcomes: ["Clearer reporting", "Better coordination", "Faster actions"]
  }
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    copy: "We map goals, users, workflows, and constraints before the first interface is proposed.",
    output: "Opportunity brief"
  },
  {
    step: "02",
    title: "Shape",
    copy: "We define the product system, information hierarchy, and delivery path in one motion.",
    output: "Strategy + scope"
  },
  {
    step: "03",
    title: "Design",
    copy: "We create the visual language, motion rules, and interaction patterns that make the product feel premium.",
    output: "Design system"
  },
  {
    step: "04",
    title: "Build",
    copy: "Engineering turns the system into performant, accessible, production-ready software.",
    output: "Working product"
  },
  {
    step: "05",
    title: "Launch",
    copy: "We prepare release, analytics, and operational handoff so the launch feels controlled.",
    output: "Launch package"
  },
  {
    step: "06",
    title: "Refine",
    copy: "We learn from usage and iterate on friction, trust, and performance after release.",
    output: "Optimization plan"
  }
];

export const aboutValues = [
  { title: "Intentionality", copy: "Every screen, motion choice, and line of copy should earn its place." },
  { title: "Systems thinking", copy: "We design for the product ecosystem, not isolated interface moments." },
  { title: "Restraint", copy: "Premium work knows when to stop, leaving space for trust and focus." },
  { title: "Ownership", copy: "Clients should leave with clarity, documentation, and a durable product foundation." }
];

export const leadership = [
  { title: "Founder / CEO", copy: "Owns the product direction and client relationship." },
  { title: "Design Lead", copy: "Shapes the visual system, interaction language, and motion direction." },
  { title: "Engineering Lead", copy: "Guides architecture, performance, and production standards." }
];

export const officeInfo = {
  name: "NexFlow",
  location: "Remote-first · San Francisco · London · Singapore",
  address: "548 Market Street, Suite 35410, San Francisco, CA 94104",
  email: "hello@nexflow.dev",
  phone: "+1 (415) 555-0142",
  calendly: "calendly.com/nexflow/discovery"
};

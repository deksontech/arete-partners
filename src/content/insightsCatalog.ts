// Shared catalogue of Insights articles and the Services and Industries they are tagged with.
// Used by the Insights page and by Advisory Board profiles (related insights).

export type Article = {
  services: Service[];
  industries: Industry[];
  title: string;
  excerpt: string;
  image: string;
  href?: string;
};

// Filters mirror the Services and Industries menus in the site header.
export const SERVICES = [
  "Growth & Strategy",
  "Operational Excellence & Tech-Enabled Transformation",
  "Business Process & Industry 4.0",
  "Service Delivery",
  "Shared Services & GCC",
] as const;
export const INDUSTRIES = [
  "Pharmaceutical",
  "Manufacturing",
  "Healthcare",
  "Insurance",
  "Aerospace & Defence",
  "Automotive",
  "Global Capability Centers",
  "Education",
  "Cement",
] as const;
export type Service = (typeof SERVICES)[number];
export type Industry = (typeof INDUSTRIES)[number];
export const CROSS_INDUSTRY = "cross-industry";

// The tag shown on cards: the industry first, then the lead service.
export const tagLine = (article: Article) =>
  [article.industries[0] ?? "Cross-industry", article.services[0]].filter(Boolean).join(" · ");

// Newest first: the first entry is shown as the featured article.
export const latestInsights: Article[] = [
  {
    services: ["Growth & Strategy", "Shared Services & GCC", "Operational Excellence & Tech-Enabled Transformation"],
    industries: [],
    title: "When Growth Exposes the Gaps",
    excerpt: "The Organisational Coherence Gap: why complexity can outpace capability\u2014and how leaders can build organisations that scale with confidence.",
    image: "/assets/insights-growth-gaps-hero.jpg",
    href: "/insights/when-growth-exposes-the-gaps",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Growth & Strategy", "Business Process & Industry 4.0"],
    industries: ["Automotive"],
    title: "From Automated Factories to Adaptive Factories",
    excerpt: "How automotive manufacturers can connect intelligent production, flexible capacity, resilient supply networks and human decision-making to compete through disruption.",
    image: "/assets/insights-adaptive-factories-hero.jpg",
    href: "/insights/automated-to-adaptive-factories",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Growth & Strategy", "Business Process & Industry 4.0"],
    industries: ["Cement"],
    title: "The Cement Competitiveness Equation",
    excerpt: "Decarbonising the kiln. Strengthening the economics. Building the adaptive cement enterprise.",
    image: "/assets/insights-cement-competitiveness-hero.jpg",
    href: "/insights/cement-competitiveness-equation",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Growth & Strategy", "Business Process & Industry 4.0"],
    industries: ["Manufacturing"],
    title: "From Efficient to Adaptive",
    excerpt: "Building the manufacturing enterprise that competes on cost, quality and reliability.",
    image: "/assets/insights-adaptive-manufacturing-hero.jpg",
    href: "/insights/adaptive-manufacturing-enterprise",
  },
  {
    services: ["Growth & Strategy", "Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Pharmaceutical"],
    title: "The Intelligent Pharma Enterprise",
    excerpt: "Connecting R&D productivity, quality maturity, manufacturing reliability and supply resilience to bring better medicines to patients—faster.",
    image: "/assets/insights-intelligent-pharma-hero.jpg",
    href: "/insights/intelligent-pharma-enterprise",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Healthcare"],
    title: "From Digital Hospital to Intelligent Healthcare Enterprise",
    excerpt: "Moving beyond isolated digital applications towards integrated operational and patient intelligence.",
    image: "/assets/insights-intelligent-healthcare-hero.jpg",
    href: "/insights/intelligent-healthcare-enterprise",
  },
  {

    services: ["Operational Excellence & Tech-Enabled Transformation", "Shared Services & GCC"],
    industries: ["Healthcare"],
    title: "Healthcare Working Capital: The Untapped Opportunity in Inventory, Procurement and Asset Utilisation",
    excerpt: "Releasing cash. Strengthening clinical readiness. Improving the economics of care.",
    image: "/assets/insights-healthcare-working-capital-hero.jpg",
    href: "/insights/healthcare-working-capital",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Service Delivery"],
    industries: ["Healthcare"],
    title: "Healthcare Operations: Designing the High-Performance Hospital",
    excerpt: "From functional efficiency to integrated care operations.",
    image: "/assets/insights-high-performance-hospital-hero.jpg",
    href: "/insights/high-performance-hospital",
  },
  {
    services: ["Growth & Strategy", "Operational Excellence & Tech-Enabled Transformation"],
    industries: [],
    title: "Energy: Economics of Energy Transition",
    excerpt: "From decarbonisation commitments to commercial viability, energy security and sustainable value creation.",
    image: "/assets/insights-energy-transition-hero.jpg",
    href: "/insights/economics-of-energy-transition",
  },
  {
    services: ["Growth & Strategy", "Service Delivery"],
    industries: ["Education"],
    title: "Education: The Intelligent Institution",
    excerpt: "From traditional campus management to connected learning, intelligent operations and outcome-driven education.",
    image: "/assets/insights-intelligent-institution-hero.jpg",
    href: "/insights/intelligent-institution",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Aerospace & Defence"],
    title: "Aerospace: Programme Excellence",
    excerpt: "From programme execution to predictable delivery, cost discipline and lifecycle value.",
    image: "/assets/insights-aerospace-programme-hero.jpg",
    href: "/insights/aerospace-programme-excellence",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Service Delivery"],
    industries: ["Insurance"],
    title: "Insurance: The Claims Profitability Equation",
    excerpt: "Beyond claims settlement to cost intelligence, operational excellence and customer value.",
    image: "/assets/insights-claims-profitability-hero.jpg",
    href: "/insights/claims-profitability-equation",
  },
  {
    services: ["Growth & Strategy", "Shared Services & GCC"],
    industries: ["Global Capability Centers"],
    title: "GCC: Beyond Cost Arbitrage",
    excerpt: "From offshore efficiency to enterprise-wide value creation: a strategic perspective on the next chapter of Global Capability Centres.",
    image: "/assets/insights-gcc-beyond-cost-hero.jpg",
    href: "/insights/gcc-beyond-cost-arbitrage",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Service Delivery"],
    industries: ["Healthcare"],
    title: "The Economics of Patient Flow: From Bed Occupancy to Value-Driven Healthcare Operations",
    excerpt: "How hospitals can connect patient experience, clinical throughput, capacity utilisation and financial performance through an integrated operating model.",
    image: "/assets/insights-patient-flow-hero.jpg",
    href: "/insights/economics-of-patient-flow",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Pharmaceutical"],
    title: "Beyond Compliance: Building the Next-Generation Pharmaceutical Operating Model",
    excerpt: "From regulatory readiness to quality-led, resilient and intelligent operations.",
    image: "/assets/insights-pharma-beyond-compliance-hero.jpg",
    href: "/insights/pharma-excellence-beyond-compliance",
  },
  {
    services: ["Growth & Strategy", "Operational Excellence & Tech-Enabled Transformation"],
    industries: ["Manufacturing"],
    title: "The Margin Recovery Imperative: Why Manufacturing Leaders Must Rethink Profitability",
    excerpt: "Moving beyond cost reduction to build structurally profitable, resilient and competitive manufacturing enterprises.",
    image: "/assets/insights-margin-recovery-hero.jpg",
    href: "/insights/margin-recovery-imperative",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Growth & Strategy"],
    industries: ["Manufacturing"],
    title: "Beyond Traditional KPIs: The Value Chain Health Index (VCHI)™",
    excerpt: "Rethinking how manufacturing organisations measure performance, resilience and enterprise health.",
    image: "/assets/insights-vchi-hero.jpg",
    href: "/insights/value-chain-health-index",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Manufacturing"],
    title: "MOM 4.0: Reimagining the Manufacturing Operating Model",
    excerpt: "From operational efficiency to intelligent, resilient and value-driven manufacturing.",
    image: "/assets/insights-mom-4-hero.jpg",
    href: "/insights/mom-4-manufacturing-operating-model",
  },
  {
    services: ["Growth & Strategy", "Shared Services & GCC"],
    industries: ["Manufacturing"],
    title: "From Employee Ideas to Enterprise Innovation: Building an Ownership-Led Organisation",
    excerpt:
      "How organisations can move beyond suggestion schemes and isolated improvement initiatives to create a structured innovation ecosystem where employees take ownership, ideas become solutions and successful innovations translate into measurable business value.",
    image: "/assets/insights-idea-to-impact-hero.jpg",
    href: "/insights/employee-ideas-to-enterprise-innovation",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Shared Services & GCC"],
    industries: ["Manufacturing"],
    title: "Building a Lean + Digital Academy: From Training Programmes to Organisational Capability",
    excerpt:
      "How manufacturing organisations can integrate Lean thinking, digital technologies and practical learning to develop a workforce capable of improving operations, embracing innovation and delivering sustained business value.",
    image: "/assets/insights-lean-digital-academy-hero.jpg",
    href: "/insights/lean-digital-academy",
  },
  {
    services: ["Growth & Strategy", "Shared Services & GCC"],
    industries: ["Manufacturing"],
    title: "The Capability-to-Value Maturity Assessment™: Measuring Whether Your Organisation Is Truly Ready to Deliver",
    excerpt:
      "From individual skills to organisational capability: understanding the gap between what people know, what they can do and the business value they actually create.",
    image: "/assets/insights-maturity-assessment-hero.jpg",
    href: "/insights/capability-to-value-maturity-assessment",
  },
  {
    services: ["Growth & Strategy", "Shared Services & GCC"],
    industries: ["Manufacturing"],
    title: "The Capability-to-Value System™: Building Manufacturing Organisations That Think, Adapt and Deliver",
    excerpt:
      "Why manufacturing competitiveness increasingly depends on an organisation's ability to convert workforce capability into collective ownership, continuous innovation and measurable business performance.",
    image: "/assets/insights-capability-to-value-hero.jpg",
    href: "/insights/capability-to-value-system",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Growth & Strategy"],
    industries: ["Manufacturing"],
    title: "From Centralised or Decentralised to Adaptive: Rethinking Manufacturing Network Design for a Volatile World",
    excerpt:
      "Why the next generation of manufacturing organisations will compete through adaptive networks that combine global efficiency, local responsiveness and intelligent capacity orchestration.",
    image: "/assets/insights-adaptive-network-hero.jpg",
    href: "/insights/adaptive-manufacturing-networks",
  },
  {
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    industries: ["Manufacturing"],
    title: "Digital Operating Core: From ERP Backbone to Intelligent Manufacturing Operations",
    excerpt:
      "Moving beyond transaction-led systems to build manufacturing enterprises that connect data, technology, intelligence and people to deliver measurable business performance.",
    image: "/assets/insights-digital-operating-core-hero.jpg",
    href: "/insights/digital-operating-core",
  },
  {
    services: ["Growth & Strategy", "Operational Excellence & Tech-Enabled Transformation"],
    industries: ["Manufacturing"],
    title: "From Make-or-Buy to Value Orchestration",
    excerpt:
      "Why manufacturing leaders must move beyond cost-led sourcing decisions to build competitive, resilient and future-ready operating models.",
    image: "/assets/insights-value-orchestration-hero.jpg",
    href: "/insights/from-make-or-buy-to-value-orchestration",
  },
];


// Pages for each service and industry, matching the site header menus.
export const SERVICE_HREF: Record<Service, string> = {
  "Growth & Strategy": "/growth-strategy",
  "Operational Excellence & Tech-Enabled Transformation": "/operational-excellence-tech-enabled-transformation",
  "Business Process & Industry 4.0": "/business-process-industry-4-0",
  "Service Delivery": "/service-delivery",
  "Shared Services & GCC": "/shared-services-gcc",
};

export const INDUSTRY_HREF: Record<Industry, string> = {
  Pharmaceutical: "/pharmaceutical-sector",
  Manufacturing: "/industrial-manufacturing-sector",
  Healthcare: "/healthcare",
  Insurance: "/insurance",
  "Aerospace & Defence": "/aerospace-defence",
  Automotive: "/automotive",
  "Global Capability Centers": "/global-capability-centers",
  Education: "/education",
  Cement: "/cement-industry",
};

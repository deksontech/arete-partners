/*
  Cement Industry page copy, taken word for word from Cement_Industry.docx.
  "[Your Firm Name]" in the document is written as Arete Partners.
*/

export type CementIconName =
  | "growth"
  | "flame"
  | "truck"
  | "chip"
  | "leaf"
  | "people"
  | "gear"
  | "network"
  | "mine"
  | "factory"
  | "handshake"
  | "target"
  | "layers"
  | "shield";

export const challenges: { icon: CementIconName; title: string; points: string[] }[] = [
  {
    icon: "growth",
    title: "Growth, Competition & Margin Pressure",
    points: [
      "Increasing competition and pressure on cement realisations.",
      "Capacity expansion requiring disciplined capital allocation.",
      "Need to improve profitability across product, geography and customer segments.",
      "Limited differentiation in a largely commoditised market.",
      "Opportunities to expand premium, blended and green cement portfolios.",
    ],
  },
  {
    icon: "flame",
    title: "Rising Energy & Operating Costs",
    points: [
      "Volatility in coal, pet coke, power and fuel prices.",
      "High thermal and electrical energy consumption.",
      "Need to improve kiln, grinding and equipment efficiency.",
      "Increasing freight, warehousing and distribution costs.",
      "Pressure to improve cost per tonne without compromising quality.",
    ],
  },
  {
    icon: "truck",
    title: "Supply Chain & Logistics Complexity",
    points: [
      "High dependence on efficient movement of raw materials and finished products.",
      "Complex coordination between mines, integrated plants, grinding units, warehouses and dealers.",
      "High lead times and transportation costs.",
      "Inefficient inventory management and demand forecasting.",
      "Need for better network optimisation and distribution visibility.",
    ],
  },
  {
    icon: "chip",
    title: "Digital Transformation & Industry 4.0",
    points: [
      "Uneven digital maturity across manufacturing facilities.",
      "Limited integration between operational technology and enterprise systems.",
      "Opportunities to use AI, advanced analytics and predictive maintenance.",
      "Need for real-time visibility into plant performance and productivity.",
      "Challenges in scaling successful digital initiatives across multiple plants.",
    ],
  },
  {
    icon: "leaf",
    title: "Sustainability & Decarbonisation",
    points: [
      "Significant carbon emissions associated with clinker production and fuel combustion.",
      "Pressure to increase alternative fuel consumption and renewable energy usage.",
      "Greater adoption of fly ash, slag and other supplementary cementitious materials.",
      "Water conservation, waste utilisation and circular economy initiatives.",
      "Need to balance decarbonisation investments with financial returns.",
    ],
  },
  {
    icon: "people",
    title: "Organisation & Workforce Transformation",
    points: [
      "Building digital and analytical capabilities within plant teams.",
      "Developing leaders who understand both manufacturing and technology.",
      "Breaking functional silos between production, maintenance, quality, procurement and supply chain.",
      "Embedding continuous improvement as an organisational culture.",
      "Preparing the workforce for the next generation of smart manufacturing.",
    ],
  },
];

export const services: {
  icon: CementIconName;
  title: string;
  tagline: string;
  intro: string[];
  areas: string[];
  outcomes: string;
  href: string;
}[] = [
  {
    icon: "growth",
    title: "Growth & Strategy Transformation",
    tagline: "Driving profitable growth and competitive advantage.",
    intro: [
      "We help cement companies identify new growth opportunities, strengthen their market position and improve the returns from existing and planned investments.",
    ],
    areas: [
      "Growth strategy and business transformation roadmaps.",
      "Market expansion and geographical growth strategies.",
      "Premium cement and value-added product strategies.",
      "Product portfolio rationalisation and profitability improvement.",
      "Strategic partnerships and alliances.",
      "M&A integration and synergy realisation.",
      "Commercial excellence and sales effectiveness.",
      "Strategic planning and execution governance.",
    ],
    outcomes: "Improved market positioning, profitable growth, better capital productivity and stronger competitive advantage.",
    href: "/growth-strategy",
  },
  {
    icon: "gear",
    title: "Business Process & Operational Excellence",
    tagline: "Making every tonne more productive and profitable.",
    intro: [
      "Cement manufacturing is an asset-intensive business where even marginal improvements in energy, throughput, equipment availability and logistics can create significant economic value.",
      "We bring Lean, Six Sigma and process excellence methodologies to improve performance across the entire value chain.",
    ],
    areas: [
      "Lean transformation across integrated plants and grinding units.",
      "Kiln, clinker and grinding process efficiency improvement.",
      "OEE improvement and equipment reliability.",
      "Predictive and preventive maintenance effectiveness.",
      "Reduction in specific energy consumption.",
      "Raw material and inventory optimisation.",
      "Logistics and distribution cost optimisation.",
      "Process standardisation across multiple plants.",
      "Target Operating Model (TOM) design.",
      "Enterprise-wide cost optimisation and waste elimination.",
    ],
    outcomes: "Lower cost per tonne, improved asset utilisation, higher productivity, reduced operational losses and better margins.",
    href: "/operational-excellence-tech-enabled-transformation",
  },
  {
    icon: "chip",
    title: "Tech-Enabled Transformation & Industry 4.0",
    tagline: "Moving from conventional manufacturing to intelligent operations.",
    intro: [
      "We help cement manufacturers develop and execute digital transformation roadmaps that connect people, processes, machines and enterprise systems.",
    ],
    areas: [
      "Industry 4.0 maturity assessment and transformation roadmap.",
      "Smart manufacturing and digital plant initiatives.",
      "AI and advanced analytics for process optimisation.",
      "Predictive maintenance and asset performance management.",
      "Automation of repetitive operational and business processes.",
      "Real-time production and performance dashboards.",
      "Integration of ERP, MES, SCADA and operational data.",
      "Digital supply chain and logistics visibility.",
      "Data-driven decision-making frameworks.",
    ],
    outcomes: "Greater operational visibility, reduced downtime, improved process stability, faster decision-making and scalable digital capabilities.",
    href: "",
  },
  {
    icon: "leaf",
    title: "ESG & Sustainable Value Creation",
    tagline: "Making sustainability a driver of competitiveness.",
    intro: [
      "We help cement companies integrate sustainability into their business strategy and operating models, moving beyond compliance towards measurable value creation.",
    ],
    areas: [
      "ESG strategy and transformation roadmaps.",
      "Energy efficiency and carbon reduction initiatives.",
      "Alternative fuel and raw material utilisation improvement.",
      "Clinker factor optimisation and blended cement opportunities.",
      "Water management and conservation.",
      "Waste heat recovery opportunity assessment.",
      "Circular economy and industrial waste utilisation.",
      "ESG reporting and compliance frameworks.",
      "Sustainability performance measurement and governance.",
    ],
    outcomes: "Reduced resource intensity, improved environmental performance, stronger ESG positioning and long-term operational resilience.",
    href: "",
  },
  {
    icon: "network",
    title: "Shared Services & GCC Excellence",
    tagline: "Creating efficient, integrated and scalable enterprise support functions.",
    intro: [
      "As cement organisations expand across geographies and acquire new businesses, there is an opportunity to standardise and centralise selected support functions.",
    ],
    areas: [
      "Shared services strategy and operating model design.",
      "Finance, HR, procurement and IT shared services.",
      "Centralised procurement and vendor management.",
      "Enterprise performance management frameworks.",
      "Digital centres of excellence for analytics and automation.",
      "Governance and performance frameworks.",
      "Talent and skills transformation.",
    ],
    outcomes: "Lower support-function costs, standardised processes, better governance and improved enterprise-wide performance.",
    href: "/global-capability-centers",
  },
];

export const valueChain: { icon: CementIconName; title: string; body: string }[] = [
  { icon: "mine", title: "Mining & Raw Materials", body: "Resource utilisation, extraction efficiency and material handling." },
  { icon: "factory", title: "Manufacturing", body: "Kiln performance, grinding, energy and asset productivity." },
  { icon: "truck", title: "Supply Chain & Logistics", body: "Planning, distribution, freight and inventory optimisation." },
  { icon: "growth", title: "Sales & Commercial", body: "Market growth, product mix, customer experience and profitability." },
];

export const enablers = ["Lean & Six Sigma", "Industry 4.0", "AI & Analytics", "ESG", "People & Culture", "Governance"];

export const agenda = ["Growth", "Productivity", "Profitability", "Sustainability"];

export const differentiators: { icon: CementIconName; title: string; body: string }[] = [
  { icon: "people", title: "Senior-Led, Hands-On Engagement", body: "Our senior professionals remain actively involved throughout the engagement, bringing experience, ownership and faster decision-making." },
  { icon: "target", title: "Strategy Meets Execution", body: "We don’t stop at identifying opportunities. We help translate them into implementation roadmaps, transformation programmes and measurable business outcomes." },
  { icon: "network", title: "Integrated Business Perspective", body: "We connect growth, operations, technology, people and sustainability rather than treating them as independent initiatives." },
  { icon: "chip", title: "Lean + Digital DNA", body: "Our strength lies in combining Lean methodologies, Six Sigma, Industry 4.0, AI and analytics to create practical, scalable improvements." },
  { icon: "layers", title: "Flexible & Agile Delivery", body: "We offer customised engagement models suited to the organisation’s priorities, scale, maturity and investment appetite." },
  { icon: "shield", title: "Value for Every Consulting Investment", body: "Our philosophy is simple: every engagement must create tangible business value, with clear accountability for outcomes and sustainability." },
];

export const priorities: { priority: string; transformation: string }[] = [
  { priority: "Manufacturing productivity", transformation: "Lean plant transformation and OEE improvement" },
  { priority: "Energy efficiency", transformation: "Specific energy consumption optimisation" },
  { priority: "Maintenance", transformation: "Predictive maintenance and asset reliability" },
  { priority: "Supply chain", transformation: "Freight, inventory and network optimisation" },
  { priority: "Digital manufacturing", transformation: "Industry 4.0 and AI-led operations" },
  { priority: "Cost competitiveness", transformation: "Enterprise-wide cost transformation" },
  { priority: "Sustainability", transformation: "Decarbonisation and circular economy" },
  { priority: "Organisation", transformation: "Performance management and capability building" },
];

export const steps: { name: string; title: string; body: string; deliverable: string }[] = [
  { name: "Discover", title: "Understand the business", body: "Assess current performance, organisational maturity, operational challenges and strategic priorities.", deliverable: "Business diagnostic and opportunity assessment." },
  { name: "Design", title: "Build the transformation roadmap", body: "Identify improvement opportunities, quantify business value, define priorities and develop an actionable roadmap.", deliverable: "Transformation strategy and business case." },
  { name: "Deliver", title: "Execute the transformation", body: "Work with leadership and frontline teams to implement initiatives, redesign processes, deploy technology and build capabilities.", deliverable: "Implemented initiatives and measurable improvements." },
  { name: "Sustain", title: "Institutionalise excellence", body: "Establish governance, performance dashboards, capability-building programmes and continuous improvement mechanisms.", deliverable: "Sustainable performance and organisational ownership." },
];

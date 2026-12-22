import type { Industry, Service } from "@/content/insightsCatalog";

// HOW TO ADD AN ADVISOR
// 1. Save a portrait in /public/assets as advisor-<first>-<last>.jpg: 4:5 ratio, at least 800 x 1000 px,
//    face in the upper third. Plain light backgrounds sit best beside the others.
// 2. Copy one entry in `advisors` below and fill it in. Only slug, name, title, photo, photoAlt,
//    industries, services, summary, focus, marquee (five programmes), bio, expertise and education are required; leave any
//    other field out and its section is simply not shown.
// 3. Use industry and service names exactly as listed in insightsCatalog.ts. They drive the filters on
//    /advisory-board, the links on the profile, and the "Related insights" picked from the blogs.
// 4. Add /advisory-board/<slug> to src/app/sitemap.ts.
// The list page shows advisors in the order they appear in `advisors` below.

// Advisory Board profiles. Each advisor is tagged with the Industries and Services they
// support, using the same names as the Insights catalogue, so profiles can be linked to
// blogs and to service and industry pages.

export type AdvisorRole = {
  organisation: string;
  role?: string;
  period?: string;
  sector?: string;
  summary?: string;
  points?: string[];
};

export type Advisor = {
  slug: string;
  name: string;
  postNominals?: string;
  title: string;
  firm?: string;
  photo: string;
  photoAlt: string;
  email?: string;
  linkedin?: string;
  industries: Industry[];
  /** Optional wording to show for an industry on this advisor's card and profile (the filter and links still use the
   *  industry itself), e.g. { Insurance: "Banking, Financial Services and Insurance (BFSI)" }. */
  industryLabels?: Partial<Record<Industry, string>>;
  services: Service[];
  /** One line for the Advisory Board card. */
  summary: string;
  /** Short tags for the card. */
  focus: string[];
  highlights?: { figure: string; label: string }[];
  /** Five marquee programmes: names only, shown on the board page and the profile. */
  marquee: { name: string; client?: string }[];
  bio: string[];
  expertise: { title: string; text?: string }[];
  experience?: AdvisorRole[];
  exposure?: { group: string; names: string[] }[];
  assignments?: string[];
  projects?: string[];
  education: { title: string; detail?: string }[];
  credentials?: string[];
  awards?: string[];
  engagementAreas?: string[];
};

export const advisors: Advisor[] = [
  {
    slug: "anil-kumar-dwivedi",
    name: "Anil Kumar Dwivedi",
    title: "Advisor - Arête Partners",
    photo: "/assets/advisor-anil-dwivedi-portrait.jpg",
    photoAlt: "Portrait of Anil Kumar Dwivedi",
    email: "info@aretepartners.com",
    industries: ["Manufacturing", "Global Capability Centers"],
    services: ["Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    summary:
      "29+ years in business excellence, Lean Six Sigma, risk management and process improvement across manufacturing, IT / ITES and telecom.",
    focus: ["Lean Six Sigma", "Quality management systems", "Business transformation"],
    marquee: [
      { name: "Lean Transformation Diagnostics", client: "Taajeer Automobiles, Middle East" },
      { name: "Lean Simulation Workshops", client: "Maruti Udyog Limited" },
      { name: "Lean Transformation Workshops", client: "ITC Hotels Group" },
      { name: "Process & QMS Capability Programme", client: "Escorts Ltd" },
      { name: "Process Diagnostics Study", client: "York Services, US insurance process" },
    ],
    highlights: [
      { figure: "29+", label: "years in business excellence and process improvement" },
      { figure: "4", label: "ISO lead-auditor certifications" },
      { figure: "MBB", label: "Master Black Belt, Indian Statistical Institute" },
    ],
    bio: [
      "Anil Kumar Dwivedi has more than 29 years of proven experience in business excellence, Lean Six Sigma, risk management and process improvement.",
      "His multi-domain experience spans manufacturing, IT software development, BPO and telecom, and telecom infrastructure and system integration. He designs and implements quality management systems, leads business transformation projects and drives strategic, company-wide initiatives through Lean and Six Sigma.",
      "Anil serves as a jury member for Quality Circle, Kaizen and Supervisory Skills at regional and national competitions organised by CII. A natural trainer across industry verticals, he has been programme manager for multiple initiatives across the organisation.",
    ],
    expertise: [
      { title: "Lean, Six Sigma & risk training", text: "Training on Lean, Six Sigma, Minitab, risk management and ISO / IATF standards." },
      { title: "Custom capability programmes", text: "Custom trainings on policy deployment, quality and process controls." },
      { title: "Quality management systems", text: "Designing and implementing QMS based on ISO 9001, ISO 27001, CMMI, ITIL and TL 9000." },
      { title: "Business continuity & safety", text: "Implementation of BCMS (business continuity) and OHSMS (occupational health and safety)." },
      { title: "Audits", text: "Second- and third-party audits based on international standards or customer requirements." },
      { title: "Diagnostics & benchmarking", text: "Process diagnostics and benchmarking studies based on customer requirements." },
      { title: "Process transformation", text: "Driving process transformation across the organisation." },
    ],
    exposure: [
      { group: "IT / ITES", names: ["HCL Technologies", "Vertex Customer Services", "Aptara Corp.", "Accenture", "Twitter Services"] },
      { group: "Telecom / Telecom System Integration", names: ["Bharti Airtel", "Sterlite Technologies Limited"] },
      { group: "Manufacturing", names: ["Shriram Pistons & Rings", "Tecumseh Products", "Delphi Automotives", "Maruti Udyog", "Escorts"] },
      { group: "Others", names: ["GAIL", "Kerala State Electricity Board", "ITC Hotels Group", "KareXpert Technologies (Health Tech)"] },
    ],
    assignments: [
      "Lean trainings on behalf of the British Standards Institution for Amity University students",
      "Lean transformation project diagnostics for a Middle East automotive group – Taajeer Automobiles",
      "Process diagnostics study for a US-based insurance process – York Services",
      "Lean transformation workshops and trainings for a large Indian hotel chain – ITC Hotels Group",
      "Process and QMS trainings for a large Indian automotive manufacturer – Escorts Ltd",
      "QMS trainings for a medium-sized manufacturing organisation – V-Guard",
      "Lean simulation workshops over three years – Maruti Udyog Limited",
      "Transformation projects and trainings for True North Solutions, Singapore",
    ],
    projects: [
      "Six Sigma implementation at HCL",
      "Process diagnostics and inventory reduction for OSP (outside plant) materials",
      "Project management of the NFS project delivery for the Indian Army",
      "Lean transformation for Twitter Services, resulting in a 20% reduction in ticket resolution TAT",
    ],
    education: [
      { title: "Bachelor of Engineering", detail: "Mechanical" },
      { title: "MTech" },
      { title: "MBA" },
    ],
    credentials: [
      "Black Belt – ASQ",
      "Master Black Belt – Indian Statistical Institute",
      "Certified Lead Auditor – ISO 9001:2015",
      "Certified Lead Auditor – ISO 27001:2013",
      "Certified Lead Auditor – ISO 45001:2018",
      "Certified Lead Auditor – ISO 42001:2023",
    ],
  },
  {
    slug: "sandeep-kumar-srivastava",
    name: "Sandeep Kumar Srivastava",
    title: "Advisor - Arête Partners",
    photo: "/assets/advisor-sandeep-srivastava-portrait.jpg",
    photoAlt: "Portrait of Sandeep Kumar Srivastava",
    email: "info@aretepartners.com",
    industries: ["Manufacturing", "Global Capability Centers", "Insurance"],
    services: ["Growth & Strategy", "Operational Excellence & Tech-Enabled Transformation", "Business Process & Industry 4.0"],
    summary:
      "25+ years driving enterprise transformation, strategic programme delivery and business excellence across manufacturing, KPO and BFSI.",
    focus: ["Enterprise transformation", "Strategic PMO & governance", "Lean Six Sigma"],
    marquee: [
      { name: "Enterprise Transformation & Business Excellence", client: "Pramerica Life Insurance" },
      { name: "Strategic PMO & Transformation Governance", client: "Pramerica Life Insurance" },
      { name: "Lean / Quality Circle Champions Programme", client: "200+ champions certified" },
      { name: "Service Operations & Business Quality", client: "Genpact" },
      { name: "Manufacturing Excellence & Quality Assurance", client: "GE Motors India" },
    ],
    highlights: [
      { figure: "25+", label: "years in enterprise transformation and business excellence" },
      { figure: "400+", label: "improvement projects delivered" },
      { figure: "200+", label: "Lean / Quality Circle champions certified" },
    ],
    bio: [
      "Sandeep Kumar Srivastava is a senior management professional with more than 25 years of experience driving enterprise transformation, strategic programme delivery and business excellence across manufacturing, KPO and BFSI.",
      "He has partnered with senior leadership and Big Four consulting organisations, as part of serving organisations' growth strategies, to translate business priorities into measurable outcomes across business growth, cost optimisation, customer experience, digital adoption, governance and organisational effectiveness.",
      "He combines strategic problem-solving, Lean Six Sigma expertise, transformation governance and cross-functional leadership to deliver sustainable business impact.",
    ],
    expertise: [
      { title: "Strategy & Transformation", text: "Strategy design and execution, enterprise transformation roadmaps and measurable business outcomes." },
      { title: "Business & Cost Optimisation", text: "Structural efficiency, operating model optimisation, productivity improvement and cost reduction." },
      { title: "Strategic PMO & Governance", text: "Enterprise programme governance, executive reporting, risk management and benefits realisation." },
      { title: "Process Excellence", text: "Lean Six Sigma, business process re-engineering, root-cause analysis and continuous improvement / innovation." },
      { title: "Digital & Business Transformation", text: "Digital adoption, business integration, new product launches and operating model transitions." },
      { title: "Risk, Compliance & Customer Experience / NPS", text: "Control frameworks, regulatory compliance, process effectiveness and customer experience improvement." },
    ],
    experience: [
      {
        organisation: "Pramerica Life Insurance",
        period: "15 years",
        sector: "BFSI | Senior Management & Business Excellence",
        summary:
          "Life insurance business with a partnership heritage involving Prudential Financial and Piramal Group. Led and contributed to strategic business initiatives focused on enterprise performance, transformation, governance, process excellence and organisational effectiveness.",
      },
      {
        organisation: "Genpact",
        period: "5 years",
        sector: "KPO / BPO | Service Operations & Business Quality",
        summary:
          "Developed expertise in service delivery, data processing operations and business process management, supporting client performance and business growth through improved processes, quality governance and decision support.",
      },
      {
        organisation: "GE Motors India Limited",
        period: "9 years",
        sector: "Manufacturing | Quality Assurance across the value chain",
        summary:
          "US-based manufacturer of electrical motors for home appliances and commercial air-conditioning applications. Built foundational expertise in manufacturing excellence, process engineering, product quality, customer satisfaction and management systems.",
      },
    ],
    education: [
      { title: "Post Graduate Diploma in Business Administration", detail: "Operations Management" },
      { title: "Bachelor of Engineering", detail: "Mechanical Engineering" },
    ],
    credentials: [
      "Lean Six Sigma Black Belt – ASQ, 2009",
      "Six Sigma Green Belt – GE, 1997",
      "Certified ISO 9001 Auditor",
      "Project Management Professional – PMI",
      "BPR – BPMS Framework",
      "Theory of Constraints",
      "Electrical & Industrial Calibration – IDEMI, Mumbai, 1999",
    ],
    engagementAreas: [
      "Enterprise Transformation",
      "Strategy Execution",
      "Strategic PMO & Governance",
      "Business Process Re-engineering",
      "Cost & Productivity Optimisation",
      "Lean Six Sigma",
      "Digital Transformation",
      "Business Integration & Transition",
      "Quality & Risk Governance",
      "Process Audits",
      "Customer Experience Improvement",
    ],
  },
  {
    slug: "anand-prakash",
    name: "Anand Prakash",
    postNominals: "FIA, FIAI, FASM",
    title: "Advisor - Arête Partners",
    photo: "/assets/advisor-anand-prakash-portrait.jpg",
    photoAlt: "Portrait of Anand Prakash",
    email: "info@aretepartners.com",
    linkedin: "https://www.linkedin.com/in/anandactedge",
    industries: ["Insurance"],
    industryLabels: { Insurance: "Banking, Financial Services and Insurance (BFSI)" },
    services: ["Shared Services & GCC", "Business Process & Industry 4.0"],
    summary:
      "Consulting actuary with 22+ years across Asian insurance markets, including seven years in regional leadership roles.",
    focus: ["IFRS 17 & financial reporting", "Pricing & product development", "Capital & risk management"],
    marquee: [
      { name: "IFRS 17 Implementation", client: "Life insurer, Sri Lanka" },
      { name: "Financial Reporting Project", client: "AXA Indonesia" },
      { name: "Bonus Supportability Study", client: "AXA Thailand" },
      { name: "Regional Finance Transformation", client: "AXA Hong Kong" },
      { name: "MCEV Framework Implementation", client: "AVIVA India" },
    ],
    highlights: [
      { figure: "22+", label: "years across Asian insurance markets" },
      { figure: "7", label: "years in regional leadership roles" },
      { figure: "6", label: "AXA markets supported across Asia" },
    ],
    bio: [
      "Anand Prakash is a consulting actuary with over 22 years of experience across Asian insurance markets, including seven years in regional leadership roles. He is a Fellow of the Institute and Faculty of Actuaries, UK (FIA), a Fellow of the Institute of Actuaries of India (FIAI), and a Fellow of the Actuarial Society of Malaysia (FASM).",
      "Over his career, Anand has held senior actuarial leadership positions at AXA, Chubb Life Insurance and several leading Indian life insurers, including Bharti AXA Life, Pramerica Life, AVIVA Life and Max New York Life. As Head of Actuarial for AXA Group Operations in Malaysia, he led regional Life, Modelling and General Insurance teams and directed actuarial projects across Hong Kong, Thailand, the Philippines, Indonesia, Singapore and Malaysia.",
      "He later served as Chief Actuary of Chubb Life Insurance in Myanmar, where he held statutory sign-off responsibility for actuarial liabilities, solvency and financial reporting.",
      "Anand's technical expertise spans financial reporting under IFRS 17 and IFRS 4, pricing and product development, statutory valuation, embedded value, capital management, reinsurance, enterprise risk management and employee benefits. He has led IFRS 17 implementation and transition assignments for insurers in Sri Lanka and Indonesia, performed IFRS 17 valuations for a composite insurer in the Maldives, and reviewed insurance contract liabilities for a general insurer in the Middle East, working alongside global advisory firms including KPMG and WTW.",
      "His track record includes leading large, multi-disciplinary teams and managing relationships with regulators, boards and Group stakeholders across multiple jurisdictions.",
      "Anand is currently a Consulting Actuary at ActEdge Consultants, an actuarial and risk advisory firm, where he advises insurers across Asia and beyond on financial reporting, product development, capital management and regulatory compliance.",
    ],
    expertise: [
      { title: "Financial reporting", text: "IFRS 17, IFRS 4 and AIFRS; embedded value (EEV / MCEV) and statutory valuation." },
      { title: "Pricing & product development", text: "Pricing reviews and reports, risk second opinions, benefit illustrations and product filing." },
      { title: "Strategic planning & capital management", text: "Business planning, solvency capital based on RBC and Solvency II, ICAAP and ALM." },
      { title: "Reinsurance", text: "Reinsurance optimisation and administration, treaties and addenda." },
      { title: "Enterprise risk management", text: "Risk appetite, risk reporting, actuarial control cycle reviews and process and control audits." },
      { title: "Pensions & employee benefits", text: "Pension and employee benefits advisory; peer review and with-profit committees." },
    ],
    experience: [
      {
        organisation: "ActEdge Consultants",
        role: "Consulting Actuary",
        period: "May 2024 – present",
        points: [
          "Drives projects on financial reporting based on IFRS 17: implementation for a life company in Sri Lanka with KPMG; peer review of the transition approach for a life company in Sri Lanka (implementation partner WTW); IFRS 17 valuation for a composite company in the Maldives; review of insurance contract liabilities for a general insurer in RSA",
          "Product development, pricing reviews, pricing reports and risk second opinions",
          "Financial modelling, benefit illustration and admin system support",
          "Business and strategic planning, and capital management",
          "Solvency capital based on RBC, Solvency II and similar regimes",
          "Reinsurance optimisation and administration",
          "Peer review and with-profit committees",
          "Enterprise risk management",
          "Actuarial control cycle reviews, and process and control audits",
          "Pensions and employee benefits",
        ],
      },
      {
        organisation: "Chubb Life Insurance, Myanmar",
        role: "Chief Actuary",
        period: "Sep 2022 – Apr 2024",
        points: [
          "Ensured product development and pricing were in line with the standards and policies of the company, regulator and shareholders",
          "Ensured actuarial liabilities, solvency margin and business plan were adequate and in line with local financial reporting standards (MFRS) and US GAAP",
          "Signed and certified actuarial balances in financial statements, in accordance with regulations and for internal management purposes",
          "Identified, measured and reported financial and insurance risks to the Board and regulator",
          "Ensured the adequacy, management and control of the reinsurance programme",
          "Ensured annual Compliance Audit Review (CAR) requirements were satisfied, and complied with the Group Process & Control Review mandated by Chubb",
          "Asset liability management and decisions on investment strategy",
          "Established processes for experience studies and for using actuarial assumptions in pricing, valuation and projections",
          "Established and improved control and governance across actuarial functions",
          "Helped design the distribution compensation scheme and built the model to measure its success",
        ],
      },
      {
        organisation: "AXA Group Operations, Malaysia",
        role: "Head of Actuarial (Apr 2019 – Sep 2022); Head of Life Pricing & Valuation (Apr 2018 – Mar 2019)",
        period: "Apr 2018 – Sep 2022",
        points: [
          "Headed the regional actuarial function comprising Life, Modelling and General Insurance teams",
          "Delivered actuarial projects for AXA entities in Hong Kong, Thailand, the Philippines, Indonesia, Singapore and Malaysia",
          "Drove financial reporting projects based on IFRS 4, AIFRS and IFRS 17, and headed the financial reporting team helping AXA Indonesia implement IFRS 17",
          "Supported business units with QIS on IFRS 17 implementation, and assisted AXA Hong Kong in its strategic planning exercise",
          "Produced and reviewed pricing reports for AXA entities, and provided risk management second opinions on them",
          "Worked on the Bonus Supportability Study for AXA Thailand and prepared the ICAAP (regulatory capital adequacy) for AXA Malaysia",
          "Ensured consistent application of Group standards and supported regional initiatives",
          "Built constructive relationships with internal and external stakeholders, mainly Chief Actuaries and CFOs",
          "Drove efficiency, process improvement and quality of deliverables; managed the cost centre, P&L and resources of the actuarial team, and developed its capability and capacity",
        ],
      },
      {
        organisation: "AXA Asia Regional Office, Hong Kong & India",
        role: "AVP",
        period: "Nov 2015 – Mar 2018",
        points: [
          "Head of the regional life financial reporting team, liaising with Asian entities on all aspects of AIFRS reporting",
          "Reviewed and commented on AIFRS earnings and other management KPIs (NBV, APE, GWP) for the region",
          "Led regional and Group clearance calls with regional management (Hong Kong) and the Group office (France)",
          "Regional projects: transition of life financial reporting from Hong Kong to India; mitigating earnings volatility in Asian entities; standardising expense methodology and APE reporting across the region",
        ],
      },
      {
        organisation: "Bharti AXA Life Insurance, India",
        role: "VP & Head of Pricing, Planning & Risk Reporting",
        period: "Sep 2012 – Jun 2016",
        points: [
          "Headed the pricing and strategic planning team of 10+ actuaries",
          "Managed the migration from standard Prophet to the regional centralised modelling platform (CAMP)",
          "Submitted the Risk Appetite Framework, ALM report and Strategic Asset Allocation to regional teams",
          "Managed Group submissions and clearances for the Annual Assumption Review and Annual Product Review",
          "Supported finance teams with local and regional submissions of the annual planning exercise",
          "Maintained and reported the actuarial risk register, and led the value reporting team and Group clearances",
          "Reinsurance administration, including treaties, addenda and new product propositions",
        ],
      },
      {
        organisation: "Pramerica Life Insurance, India",
        role: "Associate Vice President",
        period: "Feb 2008 – Aug 2012",
        points: [
          "Founder member; led a 10-member actuarial team, reporting to the Chief Actuary",
          "Led the technical pricing team for all lines of business, and all aspects of product development: regulatory and Group filing, product approvals, policy wordings, product set-up and benefit illustration systems",
          "Led the Product Re-Pricing Project in 2010",
          "Reinsurance administration, including treaties, addenda and new product ideas",
          "Member of the Development Council promoting capability building; transversal projects including a new rural proprietary channel",
        ],
      },
      {
        organisation: "AVIVA Life Insurance, India",
        role: "Actuarial Analyst",
        period: "Aug 2006 – Feb 2008",
        points: [
          "EEV and MCEV reporting as per regional guidelines; led the MCEV framework implementation in Aviva India in 2007",
          "Helped develop the EEV reporting model for Eagle Insurance (Sri Lanka) and conducted EEV training for the Eagle team in Colombo",
          "Actuarial evaluation of strategic deals for tie-ups with distribution partners",
          "Trained the modelling team to build in-house capability in Prophet",
        ],
      },
      {
        organisation: "Max New York Life Insurance, India",
        role: "Manager, Actuarial",
        period: "Jun 2004 – Aug 2006",
        points: [
          "Monthly statutory valuation for traditional, unit-linked and Group business",
          "Set up new products for valuation in Prophet and PTS",
          "Regulatory and financial reporting, movement analysis, and policy data validation",
          "Periodic profitability investigations of the current year's new business",
        ],
      },
    ],
    projects: [
      "Financial Reporting Project – AXA Indonesia (2018 & 2020)",
      "Bonus Supportability Study – AXA Thailand (2018)",
      "Regional Finance Transformation Project – AXA Hong Kong (2016)",
      "Product Repricing Project – Pramerica (2010)",
      "MCEV QIS Project – AVIVA (2007)",
    ],
    education: [{ title: "Statistics (Honours)", detail: "Delhi University" }],
    credentials: [
      "Fellow, Institute and Faculty of Actuaries, UK (FIA)",
      "Fellow, Institute of Actuaries of India (FIAI)",
      "Fellow, Actuarial Society of Malaysia (FASM)",
    ],
    awards: [
      "Prudential Corporation Asia Award (2018), for SA2",
      "Reinsurance Group of America (RGA) Award (2018), for SA2",
      "Shri G.S. Diwan Memorial Prize, for SA2",
      "Sunlife Academic Excellence Award (2007), for CA2",
    ],
  },
];

export const getAdvisor = (slug: string) => advisors.find((advisor) => advisor.slug === slug);

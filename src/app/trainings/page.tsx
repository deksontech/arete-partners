import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import styles from "./trainings.module.css";
import { ProgrammeExplorer } from "./ProgrammeExplorer";
import { TrainingIcon } from "./TrainingIcon";

export const metadata: Metadata = {
  title: "Trainings",
  description:
    "Arete Transformation Academy builds AI, Lean, operational excellence, transformation and leadership capabilities for professionals and organisations.",
};


const differenceCards = [
  ["Practitioner-led", "Learn from experienced transformation and business practitioners - not just theory."],
  ["Business-focused", "Every programme is aligned to real business challenges and outcomes that matter."],
  ["AI-enabled", "AI is embedded across our programmes, tools and frameworks to accelerate insights and impact."],
  ["Application-driven", "Apply tools and frameworks to solve real-world problems and deliver meaningful results."],
  ["Built to sustain", "We build internal capability that stays, grows and creates long-term impact."],
];

const signatureProgrammes = [
  {
    title: "Lean Six Sigma Green Belt",
    subtitle: "Build the foundation of improvement.",
    themes: ["Lean principles & value creation", "DMAIC methodology", "Data & statistical analysis", "Problem solving with analytics", "Practical improvement project"],
    school: "Lean & Operational Excellence",
    duration: "8–10 weeks",
    image: "/assets/training-programme-01.png",
    accent: "violet",
  },
  {
    title: "Lean Six Sigma Black Belt",
    subtitle: "Lead complex, high-impact business improvement.",
    themes: ["Advanced DMAIC & statistics", "Data science & ML applications", "Process mining & analytics", "Change management", "Leadership & coaching"],
    school: "Lean & Operational Excellence",
    duration: "12–16 weeks",
    image: "/assets/training-programme-02.png",
    accent: "blue",
  },
  {
    title: "Design for Excellence",
    subtitle: "Design better products, services and processes.",
    themes: ["Customer insights & VOC", "Design thinking & DFSS", "Risk analysis & FMEA", "Digital simulation & analytics", "Design-to-cost"],
    school: "Innovation & Design",
    duration: "10–12 weeks",
    image: "/assets/training-programme-03.png",
    accent: "teal",
  },
  {
    title: "Arête Operating Excellence System",
    subtitle: "From operational friction to sustainable performance.",
    themes: ["Lean management", "Process standardisation", "Performance & quality", "Digital & automation", "Continuous improvement"],
    school: "Lean & Operational Excellence",
    duration: "10–12 weeks",
    image: "/assets/training-programme-04.png",
    accent: "violet",
  },
  {
    title: "Growth & Commercial Excellence",
    subtitle: "From sales activity to profitable growth.",
    themes: ["Growth strategy & market insight", "Sales force effectiveness", "Customer & key account mgmt", "Pricing & margin improvement", "CRM & data-driven sales"],
    school: "Business Excellence & Sustainable Growth",
    duration: "10–12 weeks",
    image: "/assets/training-programme-05.png",
    accent: "amber",
  },
  {
    title: "Intelligent Business Transformation",
    subtitle: "Where Lean meets data, technology and AI.",
    themes: ["Process redesign & automation", "Data & analytics", "ML and deep learning use cases", "Digital operating models", "AI governance & value realisation"],
    school: "AI & Digital Transformation",
    duration: "10–16 weeks",
    image: "/assets/training-programme-06.png",
    accent: "blue",
  },
  {
    title: "Strategy to Execution Leadership",
    subtitle: "Turning strategic ambition into measurable results.",
    themes: ["Strategy deployment", "Transformation management", "Change leadership", "Organisation design", "Performance & value realisation"],
    school: "Transformation & Leadership",
    duration: "10–12 weeks",
    image: "/assets/training-programme-07.png",
    accent: "violet",
  },
];

const impactModel = [
  ["book", "Understand", "Build conceptual knowledge & context"],
  ["target", "Diagnose", "Apply frameworks to real business challenges"],
  ["settings", "Design", "Develop practical solutions"],
  ["rocket", "Execute", "Implement through live projects"],
  ["flow", "Sustain", "Embed for lasting impact"],
  ["chart", "Scale", "Transfer capability across the organisation"],
];

const schools = [
  {
    title: "AI & Digital Transformation",
    text: "Build AI fluency and leverage digital technologies to drive innovation, productivity and business impact.",
    items: ["AI for Leaders", "Generative AI", "AI Strategy & Transformation", "AI-Powered Decision Making", "Responsible AI", "Building an AI-Ready Organisation"],
    icon: "brain",
    image: "/assets/training-school-01.png",
    accent: "violet",
  },
  {
    title: "AI + Lean & Operational\u00A0Excellence",
    text: "Combine Lean, Six Sigma and AI to improve processes, quality, speed and performance at scale.",
    items: ["AI-Enabled Lean Practitioner", "AI-Enabled Lean Six Sigma Green Belt", "AI-Enabled Lean Six Sigma Black Belt", "Operational Excellence Leader", "Lean Management", "Kaizen & Continuous Improvement"],
    icon: "chart",
    image: "/assets/training-school-02.png",
    accent: "blue",
  },
  {
    title: "Transformation & Leadership",
    text: "Develop the leadership and transformation capabilities to turn strategy into sustained results.",
    items: ["Transformation Leadership", "Strategy to Execution", "Change Leadership", "Transformation Office / PMO", "Organisation Design", "Performance Management", "Innovation & Design Thinking"],
    icon: "people",
    image: "/assets/training-school-03.png",
    accent: "teal",
  },
  {
    title: "AI for Functions",
    text: "Apply AI to core business functions and unlock new levels of efficiency, insight and value.",
    items: ["AI for HR", "AI for Finance", "AI for Operations & Supply Chain", "AI for Sales & Marketing", "AI for Corporate Functions", "AI for Risk & Compliance"],
    icon: "briefcase",
    image: "/assets/training-school-04.png",
    accent: "orange",
  },
  {
    title: "Business Excellence & Lean Six Sigma",
    text: "Build the foundation of disciplined, data-driven improvement and quality excellence.",
    items: ["Lean Fundamentals", "Lean Six Sigma Yellow Belt", "Lean Six Sigma Green Belt", "Lean Six Sigma Black Belt", "Master Black Belt", "Quality Management", "Problem Solving & RCA"],
    icon: "award",
    image: "/assets/training-school-05.png",
    accent: "indigo",
  },
];

const schoolOutcomes = [
  ["people", "Role-Specific Learning"],
  ["target", "Business-Aligned Outcomes"],
  ["book", "AI-Enabled Learning"],
  ["chart", "Measurable Impact"],
];

const differenceSteps = [
  {
    title: "Learn",
    icon: "book",
    image: "/assets/training-difference-01-clean.png",
    accent: "blue",
    text: "Build the right knowledge, mindset and skills through expert-led, engaging and practical learning.",
    items: ["Expert practitioner-led sessions", "Concepts, frameworks and tools", "Real-world case studies", "Interactive discussions"],
  },
  {
    title: "Apply",
    icon: "target",
    image: "/assets/training-difference-02-clean.png",
    accent: "purple",
    text: "Apply learning to real business situations through guided practice, projects and structured application.",
    items: ["Hands-on exercises & workshops", "Business problem-solving", "Project-based application", "Feedback and expert coaching"],
  },
  {
    title: "Transform",
    icon: "chart",
    image: "/assets/training-difference-03-clean.png",
    accent: "navy",
    text: "Translate application into measurable results, new ways of working and lasting impact for your organisation.",
    items: ["Measurable business outcomes", "Improved performance & efficiency", "Capability building & adoption", "Sustained transformation"],
  },
];

const differenceOutcomes = [
  ["people", "Practitioner Expertise", "Learn from experienced professionals who have done it in real organisations."],
  ["settings", "Real-World Relevance", "Content and examples drawn from industry, business and transformation projects."],
  ["target", "Outcome Focused", "Every programme is designed to deliver tangible business impact and ROI."],
  ["shield", "Built to Sustain", "We help embed capability inside your organisation for long-term success."],
];

const corporateSteps = [
  ["Diagnose", "Understand capability gaps, business priorities and transformation requirements."],
  ["Design", "Create role-specific learning journeys around the organisation's context."],
  ["Learn", "Build knowledge, skills, tools and leadership behaviours."],
  ["Apply", "Connect learning to live business problems and improvement opportunities."],
  ["Sustain", "Embed playbooks, routines, coaching and internal capability."],
];

const onlineFormats = [
  ["people", "Live Online", "Practitioner-led sessions"],
  ["flow", "Blended", "Live and self-paced learning"],
  ["rocket", "Executive Programmes", "Focused, high-impact journeys"],
  ["award", "Certification", "Recognised capability pathways"],
];

const leanSteps = [
  ["See", "Identify waste, friction and opportunities."],
  ["Think", "Understand root causes and value drivers."],
  ["Design", "Redesign the process before automating it."],
  ["Augment", "Apply AI, analytics and automation where they create value."],
  ["Scale", "Build governance, capability and operating routines."],
  ["Sustain", "Measure outcomes and continuously improve."],
];

const pathways = [
  { title: "Business Leader", description: "For leaders who set direction, drive growth and create value.", stages: ["AI Awareness", "AI for Leaders", "AI Strategy", "AI-Enabled Transformation"] },
  { title: "Transformation Leader", description: "For leaders who turn strategy into measurable impact.", stages: ["Transformation Fundamentals", "Operational Excellence", "AI + Transformation", "Transformation Leadership"] },
  { title: "Lean Practitioner", description: "For professionals who improve, optimise and deliver.", stages: ["Lean Fundamentals", "Yellow Belt", "Green Belt", "AI-Enabled Lean Black Belt"] },
  { title: "Functional Professional", description: "For domain experts who want to do more with data and AI.", stages: ["AI Foundations", "AI for Your Function", "AI Workflows", "AI-Powered Productivity"] },
  { title: "Enterprise", description: "For organisations building a future-ready workforce.", stages: ["AI Literacy", "Role-Based AI", "Process Transformation", "AI Academy"] },
];



const whyPillars = [
  ["people", "People Capability"],
  ["settings", "Practical Application"],
  ["chart", "Real Business Impact"],
];

const capabilityLoop = [
  { position: "learnStage", icon: "book", title: "Learn", text: "Build the concepts, methods and tools." },
  { position: "applyStage", icon: "brain", title: "Apply", text: "Work on real business situations and practical challenges." },
  { position: "transformStage", icon: "chart", title: "Transform", text: "Drive measurable results and sustainable change." },
  { position: "sustainStage", icon: "target", title: "Sustain", text: "Embed learnings, build habits and create lasting impact." },
];

const principleIcons = ["practitioner", "briefcase", "brain", "rocket", "shield"];
const pathwayIcons = ["briefcase", "rocket", "settings", "person", "people"];

const leanDisciplines = [
  ["brain", "AI", "Accelerate analysis, decisions and execution."],
  ["flow", "Lean", "Remove friction and redesign value flow."],
  ["target", "Six Sigma", "Build capable, controlled processes."],
  ["chart", "Transformation", "Connect improvement to measurable outcomes."],
];

const aiLeanOutcomes = [
  ["people", "Higher Productivity"],
  ["award", "Better Quality"],
  ["chart", "Lower Costs"],
  ["star", "Greater Customer Value"],
  ["shield", "A More Sustainable Future"],
];

const learningValues = [
  ["target", "Real-World Relevance", "Practical, business-focused learning"],
  ["practitioner", "Expert Faculty", "Industry and consulting experience"],
  ["chart", "Measurable Impact", "Tools, frameworks and application"],
  ["shield", "Built for the Future", "Capabilities that last"],
];

const ecosystemValues = [
  ["people", "Role-Relevant Journeys"],
  ["clipboard", "Practical Application"],
  ["chart", "Measurable Outcomes"],
  ["star", "Future-Ready Organisation"],
];

const closingOutcomes = [
  ["people", "People Capability", "Future-ready talent"],
  ["settings", "Practical Application", "Real business scenarios"],
  ["chart", "Measurable Outcomes", "Capability that delivers"],
  ["shield", "Sustainable Impact", "A stronger tomorrow"],
];

function Button({ href, children, tone = "solid" }: { href: string; children: React.ReactNode; tone?: "solid" | "outline" | "outlineLight" }) {
  return (
    <Link className={`${styles.button} ${styles[tone]}`} href={href}>
      {children}
      <TrainingIcon name="arrow" />
    </Link>
  );
}

function AcademyMark() {
  return (
    <div className={styles.mark} role="img" aria-label="Arete Transformation Academy — Learn, Apply, Transform">
      <Image src="/assets/arete-partners-icon.png" alt="" width={290} height={240} />
      <span>
        <strong>Transformation Academy</strong>
        <small>Learn <b>|</b> Apply <b>|</b> Transform</small>
      </span>
    </div>
  );
}

function SectionIntro({ kicker, children, id, light = false }: { kicker: string; children: React.ReactNode; id?: string; light?: boolean }) {
  return (
    <div className={`${styles.intro} ${light ? styles.introLight : ""}`}>
      <p className={styles.kicker}>{kicker}</p>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function SectionNote({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`${styles.sectionNote} ${light ? styles.sectionNoteLight : ""}`}>{children}</p>;
}

export default function TrainingsPage() {
  return (
    <div className={styles.page}>
      {/* Opening */}
      <section className={styles.opening}>
        <div className={styles.openingPhoto} aria-hidden="true">
          <Image src="/assets/training-hero-executive.png" alt="" fill priority sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <div className={styles.wrap}>
          <div className={styles.openingCopy}>
            <p className={styles.kicker}>Arete Transformation Academy</p>
            <h1>
              Build the Skills. <span>Transform the Future.</span>
            </h1>
            <p className={styles.openingLead}>
              From AI and Lean Six Sigma to leadership and operational excellence, Arete Academy empowers individuals and organisations to turn capability into measurable business impact.
            </p>
            <div className={styles.actions}>
              <Button href="#online">Explore Online Programmes</Button>
              <Button href="#corporate" tone="outlineLight">Build a Corporate Academy</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Arete */}
      <section className={styles.why} id="why-arete" aria-labelledby="why-arete-title">
        <div className={styles.wrap}>
          <div className={styles.whyGrid}>
            <div className={styles.whyCopy}>
              <p className={styles.kicker}>Arete Transformation Academy</p>
              <h2 id="why-arete-title">
                Don&apos;t just learn. <em>Transform.</em>
              </h2>
              <p>At Arete, we go beyond training. We partner with individuals and organisations to build the capabilities that drive real change.</p>
              <p>Our programmes combine deep domain expertise, practical application, and measurable outcomes&mdash;helping you turn knowledge into action and action into lasting impact.</p>
              <ul className={styles.chips} aria-label="Transformation Academy outcomes">
                {whyPillars.map(([icon, label]) => (
                  <li key={label}><TrainingIcon name={icon} />{label}</li>
                ))}
              </ul>
            </div>

            {/* The four stages on one line, read left to right. */}
            <figure className={styles.timeline} aria-label="Learn, apply, transform and sustain: transforming capability into impact">
              <figcaption className={styles.timelineHead}>
                <Image src="/assets/arete-partners-icon.png" alt="" width={290} height={240} />
                <strong>Transforming Capability Into Impact</strong>
              </figcaption>
              <ol className={styles.track}>
                {capabilityLoop.map((stage, index) => (
                  <li key={stage.title}>
                    <span className={styles.node}><TrainingIcon name={stage.icon} /></span>
                    <span className={styles.nodeNo}>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{stage.title}</strong>
                    <p>{stage.text}</p>
                  </li>
                ))}
              </ol>
            </figure>
          </div>

          {/* The five principles as a model: five connected chevrons (navy → plum → gold), each carrying its number,
              icon and title, with the full description underneath. */}
          <ol className={styles.chevronModel} aria-label="Five principles behind every Arete Academy programme">
            {differenceCards.map(([title, text], index) => (
              <li key={title}>
                <div className={styles.chevron}>
                  <span className={styles.chevronIcon}><TrainingIcon name={principleIcons[index] ?? "star"} /></span>
                  <span className={styles.chevronNo}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </li>
            ))}
          </ol>

          <blockquote className={styles.quote}>
            <span className={styles.quoteIcon}><TrainingIcon name="star" /></span>
            <p>&ldquo;We don&apos;t just close training programmes. We open doors to transformation.&rdquo;</p>
          </blockquote>
        </div>
      </section>

      {/* Flagship programmes */}
      <section className={`${styles.band} ${styles.tint}`} id="programmes">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="Our Flagship Programmes"
          >
            Seven Programmes. <em>One Transformation Journey.</em>
          </SectionIntro>

          <ProgrammeExplorer
            programmes={signatureProgrammes.map(({ title, subtitle, themes, school, duration }) => ({ title, subtitle, themes, school, duration }))}
          />

          {/* The six stages as the same connected-chevron model as the principles above. */}
          <div className={styles.impactModel}>
            <div className={styles.impactModelIntro}>
              <h3>The Arête Learning-to-Impact Model</h3>
              <p>More than learning. A clear path to transformation.</p>
            </div>
            <ol className={`${styles.chevronModel} ${styles.chevronModelSix}`} aria-label="The Arête Learning-to-Impact Model">
              {impactModel.map(([icon, title, text], index) => (
                <li key={title}>
                  <div className={styles.chevron}>
                    <span className={styles.chevronIcon}><TrainingIcon name={icon} /></span>
                    <span className={styles.chevronNo}>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>

          <SectionNote>Practical, application-led programmes designed to build future-ready professionals and high-performance teams — across core disciplines, digital innovation and business leadership.</SectionNote>
        </div>
      </section>

      {/* Schools */}
      <section className={`${styles.band} ${styles.white}`} id="schools">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="Programme Schools"
          >
            Five Schools. <em>End-to-End Capability.</em>
          </SectionIntro>

          <div className={styles.schools}>
            {schools.map((school) => (
              <article className={styles.school} key={school.title}>
                <div className={styles.schoolTop}>
                  <span className={styles.iconGold}><TrainingIcon name={school.icon} /></span>
                  <h3>{school.title}</h3>
                  <p>{school.text}</p>
                </div>
                <ul className={styles.schoolList}>
                  {school.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className={styles.textLink} href="/contact-us">Explore School <TrainingIcon name="arrow" /></Link>
              </article>
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryLead}>
              <h3>Integrated. Practical. Impactful.</h3>
              <p>Each school is designed to be practical and application-focused&mdash;ensuring learners build real skills and apply them to real business challenges.</p>
            </div>
            <ul className={styles.summaryIcons}>
              {schoolOutcomes.map(([icon, label]) => (
                <li key={label}><span className={styles.iconDot}><TrainingIcon name={icon} /></span>{label}</li>
              ))}
            </ul>
          </div>

          <SectionNote>Our programmes are organised into five schools to help you build the right skills for your role, your team, and your organisation&apos;s transformation journey.</SectionNote>
        </div>
      </section>

      {/* Method */}
      <section className={`${styles.band} ${styles.tint}`} id="methodology">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="The Arete Difference"
          >
            Learn <span className={styles.arrow} aria-hidden="true">&rarr;</span> Apply <span className={styles.arrow} aria-hidden="true">&rarr;</span> <em>Transform</em>
          </SectionIntro>

          <ol className={styles.phases}>
            {differenceSteps.map((step) => (
              <li key={step.title}>
                <div className={styles.phaseHead}>
                  <span className={styles.iconDot}><TrainingIcon name={step.icon} /></span>
                  <h3>{step.title}</h3>
                </div>
                <p>{step.text}</p>
                <ul className={styles.checks}>
                  {step.items.map((item) => <li key={item}><TrainingIcon name="check" />{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>

          <div className={styles.partner}>
            <div className={styles.partnerLead}>
              <h3>More than training. A transformation partner.</h3>
              <p>We partner with learners and organisations at every step of the journey&mdash;before, during and long after the programme.</p>
            </div>
            <dl className={styles.partnerGrid}>
              {differenceOutcomes.map(([icon, title, text]) => (
                <div key={title}>
                  <span className={styles.iconGold}><TrainingIcon name={icon} /></span>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <SectionNote>We go beyond knowledge transfer. Our approach ensures that learning turns into real-world application and measurable, sustainable transformation.</SectionNote>
        </div>
      </section>

      {/* Learning formats */}
      <section className={`${styles.band} ${styles.white}`} id="online">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="Flexible Learning"
          >
            Learn Your Way. <em>Build Capability That Lasts.</em>
          </SectionIntro>

          <div className={styles.formats}>
            <article className={styles.format}>
              <div className={styles.formatPhoto}>
                <Image src="/assets/industry-hero-education.jpg" alt="Learners working together with a facilitator" fill sizes="(max-width: 900px) 100vw, 45vw" />
                <p className={styles.formatTag}><TrainingIcon name="book" />Online Programmes</p>
              </div>
              <div className={styles.formatBody}>
                <h3>Learn from anywhere. Apply everywhere.</h3>
                <p>Our online programmes combine live practitioner-led sessions, digital learning, practical exercises and application-based assignments.</p>
                <p>Designed for professionals who want to build relevant capabilities without stepping away from their careers.</p>
                <dl className={styles.formatList}>
                  {onlineFormats.map(([icon, title, text]) => (
                    <div key={title}>
                      <span className={styles.iconDot}><TrainingIcon name={icon} /></span>
                      <dt>{title}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                <Button href="/contact-us">Explore Online Learning</Button>
              </div>
            </article>

            <article className={styles.format} id="corporate">
              <div className={styles.formatPhoto}>
                <Image src="/assets/industry-hero-gcc.jpg" alt="Leadership team in a facilitated working session" fill sizes="(max-width: 900px) 100vw, 45vw" />
                <p className={styles.formatTag}><TrainingIcon name="people" />Corporate Transformation Academies</p>
              </div>
              <div className={styles.formatBody}>
                <h3>Build capability inside the organisation.</h3>
                <p>Every organisation has different priorities, maturity and challenges. Arete works with leadership teams to create customised learning journeys aligned to business strategy and transformation priorities.</p>
                <ol className={styles.journey}>
                  {corporateSteps.map(([title, text]) => (
                    <li key={title}>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </div>

          <dl className={styles.values}>
            {learningValues.map(([icon, title, text]) => (
              <div key={title}>
                <span className={styles.iconDot}><TrainingIcon name={icon} /></span>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>

          <SectionNote>Choose focused professional learning or build a tailored academy around your organisation&apos;s priorities.</SectionNote>
        </div>
      </section>

      {/* AI + Lean */}
      <section className={`${styles.band} ${styles.tint}`} id="ai-lean">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="A More Intelligent Way to Operate"
          >
            The future of operational excellence <em>is not AI alone.</em>
          </SectionIntro>

          {/* Drawn as one connected system: four disciplines merge into a single integrated approach, which runs as one chain from See to Sustain and lands in the outcomes strip. */}
          <div className={styles.system}>
            <ul className={styles.inputs}>
              {leanDisciplines.map(([icon, title, text]) => (
                <li key={title}>
                  <span className={styles.iconGold}><TrainingIcon name={icon} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <svg className={styles.merge} viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
              {[125, 375, 625, 875].map((x) => <path key={x} d={`M${x} 0 C ${x} 40, 500 24, 500 64`} vectorEffect="non-scaling-stroke" />)}
            </svg>
            <span className={`${styles.drop} ${styles.dropCompact}`} aria-hidden="true" />
            <p className={styles.hub}>Integrated disciplines. <b>A stronger tomorrow.</b></p>
            <span className={styles.drop} aria-hidden="true" />
            <ol className={styles.chain}>
              {leanSteps.map(([title, text], index) => (
                <li key={title}>
                  <span className={styles.node}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <span className={styles.drop} aria-hidden="true" />
          </div>

          <div className={styles.strip}>
            <div>
              <strong>AI-Enabled Operational Excellence.</strong>
              <span>Disciplined thinking. Smarter execution. Measurable impact.</span>
            </div>
            <ul>
              {aiLeanOutcomes.map(([icon, label]) => <li key={label}><TrainingIcon name={icon} />{label}</li>)}
            </ul>
          </div>

          <SectionNote>AI accelerates the work. Lean, Six Sigma and transformation ensure it is the right work—designed, controlled and connected to business outcomes.</SectionNote>
        </div>
      </section>

      {/* Pathways */}
      <section className={`${styles.band} ${styles.white}`} id="pathways">
        <div className={styles.wrap}>
          <SectionIntro
            kicker="Learning Pathways"
          >
            Build Capability <em>Progressively.</em>
          </SectionIntro>

          {/* Pathways drawn as a route map: one line per role, programmes as stops, every line ending at its destination programme. Hover a line to follow it. */}
          <div className={styles.routeMap}>
            <header className={styles.routeHead}>
              <Image src="/assets/arete-partners-icon.png" alt="" width={290} height={240} />
              <div>
                <strong>Different Roles. A Stronger Tomorrow.</strong>
                <span>From individual capability to enterprise transformation.</span>
              </div>
            </header>
            <div className={styles.routes}>
              {pathways.map(({ title, description, stages }, index) => (
                <article className={styles.route} key={title} style={{ "--line": `var(--route-${index})` } as CSSProperties}>
                  <div className={styles.routeWho}>
                    <span className={styles.routeBadge}><TrainingIcon name={pathwayIcons[index] ?? "person"} /></span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                  <ol className={styles.track5} aria-label={`${title} pathway`} data-stops={stages.length} style={{ "--stops": stages.length } as CSSProperties}>
                    {stages.map((stage, stop) => (
                      <li key={stage} className={stop === stages.length - 1 ? styles.terminus : undefined}>
                        <i aria-hidden="true" />
                        <span>{stage}</span>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.ecosystem}>
            <div>
              <strong>A Unified Learning Ecosystem</strong>
              <span>Flexible. Relevant. Impactful.</span>
            </div>
            <ul>
              {ecosystemValues.map(([icon, label]) => <li key={label}><span className={styles.iconDot}><TrainingIcon name={icon} /></span>{label}</li>)}
            </ul>
          </div>

          <SectionNote>Structured journeys that meet learners where they are and guide them towards role-relevant mastery.</SectionNote>
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing} id="academy-closing">
        <div className={styles.closingPhoto} aria-hidden="true">
          <Image src="/assets/city-consulting.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className={styles.wrap}>
          <div className={styles.closingGrid}>
            <div className={styles.closingCopy}>
              <AcademyMark />
              <h2>Don&apos;t Just Build Skills. <em>Build Transformation Capability.</em></h2>
              <p className={styles.openingLead}>Equip your people to think differently, work smarter, use AI intelligently, and turn improvement ideas into measurable business outcomes.</p>
              <div className={styles.actions}>
                <Button href="/trainings">Explore the Academy</Button>
                <Button href="/contact-us" tone="outlineLight">Talk to Us</Button>
              </div>
            </div>
            <dl className={styles.closingOutcomes}>
              {closingOutcomes.map(([icon, title, text]) => (
                <div key={title}>
                  <span className={styles.iconGold}><TrainingIcon name={icon} /></span>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className={styles.closingSignoff}>
            People <b>|</b> Capability <b>|</b> Business Impact <b>|</b> A Better Tomorrow
          </p>
        </div>
      </section>
    </div>
  );
}

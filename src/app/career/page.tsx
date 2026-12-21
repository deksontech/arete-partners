import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { career } from "@/content/live/career";
import { CareerIcon, type CareerIconName } from "./CareerIcon";
import styles from "./career.module.css";

export const metadata: Metadata = {
  title: career.title,
  description:
    "Join a team that brings strategy, technology and execution together to solve real business challenges and create measurable impact.",
  alternates: { canonical: career.route },
};

const APPLY_HREF = "mailto:info@aretepartners.com?subject=Career%20application%20%E2%80%93%20Arete%20Partners";

const reasons: { icon: CareerIconName; title: string; body: string }[] = [
  { icon: "globe", title: "Global impact, local heart", body: "Work on transformations that drive growth and sustainability for clients across the globe." },
  { icon: "growth", title: "Growth without limits", body: "From Lean Six Sigma to ESG and Industry 4.0, build structured opportunities, deepen your expertise and expand your horizons." },
  { icon: "people", title: "Extended family, not just colleagues", body: "Be part of a close-knit, trusted and supportive team that empowers you to learn, innovate and deliver results that matter." },
  { icon: "laptop", title: "Tech + human-centric approach", body: "Shape the future using advanced digital tools and analytics, while keeping people, insight and sustainable change at the core." },
  { icon: "sprout", title: "Sustainable value creation", body: "Work on initiatives that create lasting value—for our clients, their stakeholders and the society at large." },
];

const life: { id: string; chip: string; icon: CareerIconName; title: string; body: string }[] = [
  { id: "life-purpose", chip: "Purpose driven", icon: "target", title: "Purpose-driven culture", body: "Everything we do is anchored in client success and meaningful impact. You’ll see the effect of your work in real business outcomes, not just in slide decks." },
  { id: "life-agility", chip: "High pace", icon: "bolt", title: "Agility in action", body: "You’ll thrive in a fast-paced environment where change is treated as opportunity, not obstacle — with teams that move quickly and decide clearly." },
  { id: "life-learning", chip: "Learning first", icon: "book", title: "Learning & growth built-in", body: "Structured career paths, mentorship, and continuous development programs keep you future-ready — from foundational consulting skills to advanced digital, lean, and leadership capabilities." },
  { id: "life-collaboration", chip: "Global collaboration", icon: "team", title: "Collaboration beyond borders", body: "Work with global talent pools, industry leaders, and ecosystem partners — across regions, sectors, and disciplines." },
  { id: "life-ownership", chip: "Ownership", icon: "layers", title: "Ownership from day one", body: "We reward initiative, innovation, and accountability. You’ll get real responsibility early, with the support to turn good ideas into visible outcomes." },
];

const values: { icon: CareerIconName; title: string; body: string }[] = [
  { icon: "target", title: "Purpose", body: "Anchor every decision in long-term impact — for our clients, their stakeholders, and the communities we serve." },
  { icon: "bolt", title: "Agility", body: "Adapt fast, act smart. We test, learn, and move quickly without losing discipline or clarity." },
  { icon: "team", title: "Collaboration", body: "Harness collective intelligence — across teams, clients, and partners — to solve problems that matter." },
  { icon: "lock", title: "Trust", body: "Deliver with integrity, transparency, and follow-through so people can rely on what we say and do." },
  { icon: "star", title: "Excellence", body: "Always go the extra mile — in the quality of our thinking, our execution, and the experience we create." },
];

const pathways: { icon: CareerIconName; title: string; body: string; tags: string[]; image: string }[] = [
  { icon: "growth", title: "Growth & Strategy Consulting", body: "Shape strategic direction, operating models, and execution roadmaps with measurable outcomes.", tags: ["Strategy", "TOM", "Governance"], image: "/assets/insights-value-orchestration-hero.jpg" },
  { icon: "chip", title: "Tech-Enabled Transformation", body: "Enable digital transformation through data, automation, AI, and modern platforms — grounded in execution.", tags: ["Digital", "Analytics", "AI"], image: "/assets/insights-digital-operating-core-hero.jpg" },
  { icon: "sprout", title: "ESG & Sustainability", body: "Build resilient, responsible organisations through ESG strategy, reporting, and sustainability programs.", tags: ["ESG", "Reporting", "Value"], image: "/assets/insights-energy-transition-hero.jpg" },
  { icon: "gear", title: "Operational Excellence", body: "Drive productivity, quality, and speed using Lean, continuous improvement, and Industry 4.0 thinking.", tags: ["Lean", "CI", "Performance"], image: "/assets/industry-hero-manufacturing.jpg" },
  { icon: "nodes", title: "Business Process Advisory", body: "Design better processes, shared services, and governance — building systems that scale.", tags: ["Shared Services", "BPM", "KPIs"], image: "/assets/insights-adaptive-network-hero.jpg" },
  { icon: "layers", title: "Open Roles Across Functions", body: "We also hire across research, delivery, program management, and capability building.", tags: ["PMO", "Delivery", "Enablement"], image: "/assets/city-consulting.jpg" },
];

const pathwayTraits: { icon: CareerIconName; label: string }[] = [
  { icon: "target", label: "Impact" },
  { icon: "layers", label: "Learning" },
  { icon: "sprout", label: "Ownership" },
  { icon: "team", label: "Client-Side" },
];

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

export default function CareerPage() {
  return (
    <div className={styles.page}>
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="career-title">
        <svg className={styles.heroSwoosh} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.heroSwooshFill} d="M520 260C860 238 1180 170 1440 40V260Z" />
          <path className={styles.heroSwooshEdge} d="M520 260C860 238 1180 170 1440 40" />
        </svg>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Careers at Arete Partners</p>
            <h1 id="career-title">
              Build your career.
              <br />
              Shape the future of <em>business.</em>
            </h1>
            <p className={styles.heroLead}>
              Join a team that brings strategy, technology and execution together to solve real business challenges and create measurable impact.
            </p>
            <div className={styles.actions}>
              <Link className={`${styles.btn} ${styles.btnPrimary}`} href="#pathways">
                Explore Opportunities <Arrow />
              </Link>
              <Link className={`${styles.btn} ${styles.btnGhost}`} href="#life">
                Life at Arete Partners
              </Link>
            </div>
          </div>

          <div className={styles.emblem} aria-hidden="true">
            <Image alt="" height={1060} priority sizes="(max-width: 900px) 340px, 470px" src="/assets/career-hero-emblem.png" width={1060} />
          </div>
        </div>
      </section>

      {/* ---------- Why join us ---------- */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="why-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>Why join us</p>
            <h2 id="why-title">
              Build a career that creates real, <em>lasting change.</em>
            </h2>
          </header>
          <div className={styles.reasons}>
            {reasons.map((item) => (
              <article className={styles.reason} key={item.title}>
                <CareerIcon className={styles.reasonIcon} name={item.icon} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.note}>
            When you join Arete Partners, you don’t just work on projects. You help shape organisations, enable leaders, and build capabilities that outlast any engagement.
          </p>
        </div>
      </section>

      {/* ---------- Life at Arete Partners ---------- */}
      <section className={`${styles.band} ${styles.navy}`} id="life" aria-labelledby="life-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={`${styles.kicker} ${styles.kickerGold}`}>Life at Arete Partners</p>
            <h2 id="life-title">
              A place to grow fast, do real work, and <em>stay grounded.</em>
            </h2>
          </header>
          <div className={styles.life}>
            {life.map((item) => (
              <article className={styles.lifeCard} id={item.id} key={item.id}>
                <div className={styles.lifeTop}>
                  <CareerIcon className={styles.lifeIcon} name={item.icon} />
                  <span className={styles.lifeTag}>{item.chip}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className={`${styles.note} ${styles.noteLight}`}>
            Life here is built around three things: meaningful client impact, deep learning, and teams that genuinely have your back.
          </p>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="values-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>Our values in action</p>
            <h2 id="values-title">
              What we stand for when we <em>show up to work.</em>
            </h2>
          </header>
          <dl className={styles.values}>
            {values.map((item) => (
              <div className={styles.value} key={item.title}>
                <CareerIcon className={styles.valueIcon} name={item.icon} />
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
          <p className={`${styles.note} ${styles.noteOneLine}`}>
            These are the principles that shape how we think, decide, and deliver — with clients, with each other, and in the way we grow the firm.
          </p>
        </div>
      </section>

      {/* ---------- Career pathways ---------- */}
      <section className={`${styles.band} ${styles.tint}`} id="pathways" aria-labelledby="pathways-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>Career pathways</p>
            <h2 id="pathways-title">
              Where you can <em>grow with us.</em>
            </h2>
          </header>
          {/* Expanding photo accordion: one pathway open at a time (the first by default, then whichever is hovered or
              focused); the others fold into slim coloured strips with their names running up the side. Phones stack them. */}
          <div className={styles.pathAccordion}>
            {pathways.map((item, index) => (
              <article className={styles.pathPanel} key={item.title} tabIndex={0} aria-labelledby={`pathway-${index}`}>
                <Image alt="" className={styles.pathPhoto} fill sizes="(max-width: 860px) 100vw, 60vw" src={item.image} />
                <span className={styles.pathShade} aria-hidden="true" />
                <div className={styles.pathStrip} aria-hidden="true">
                  <span className={styles.pathNo}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.pathStripTitle}>{item.title}</span>
                  <CareerIcon className={styles.pathStripIcon} name={item.icon} />
                </div>
                <div className={styles.pathContent}>
                  <span className={styles.pathBadge}><CareerIcon className={styles.pathIcon} name={item.icon} /></span>
                  <span className={styles.pathCount}>{String(index + 1).padStart(2, "0")} / {String(pathways.length).padStart(2, "0")}</span>
                  <h3 id={`pathway-${index}`}>{item.title}</h3>
                  <p>{item.body}</p>
                  <ul aria-label={`${item.title} focus areas`}>
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.pathFoot}>
            <p className={styles.note}>
              We’re always looking for problem-solvers, innovators, and leaders who want to build real capability — and deliver outcomes that last.
            </p>
            <ul className={styles.traits} aria-label="What every pathway offers">
              {pathwayTraits.map((trait) => (
                <li key={trait.label}>
                  <CareerIcon className={styles.traitIcon} name={trait.icon} />
                  {trait.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Your journey with us ---------- */}
      <section className={styles.journey} aria-labelledby="journey-title">
        <div className={styles.journeyArt} aria-hidden="true">
          <Image alt="" fill sizes="(max-width: 900px) 100vw, 45vw" src="/assets/career-journey-summit.jpg" />
        </div>
        <div className={`${styles.wrap} ${styles.journeyGrid}`}>
          <div>
            <p className={`${styles.kicker} ${styles.kickerGold}`}>Your journey with us</p>
            <h2 id="journey-title">
              From day one, you’re part of <em>the real work.</em>
            </h2>
            <p className={styles.journeyLead}>
              You’ll be on live projects, mentored by experienced leaders, and involved in work that connects <strong>strategy</strong> to{" "}
              <strong>execution</strong> — so you can see the <strong>impact</strong> of your work in real business outcomes, not just presentations.
            </p>
            <div className={styles.actions}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href={APPLY_HREF}>
                Apply now <Arrow />
              </a>
              <Link className={`${styles.btn} ${styles.btnGhostLight}`} href="#pathways">
                View role pathways
              </Link>
            </div>
            <p className={styles.hint}>No perfect CV? If you’re curious, driven, and collaborative, we still want to hear from you.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

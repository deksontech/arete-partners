"use client";

import type { CSSProperties } from "react";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import styles from "./industryPartner.module.css";

export type IndustryShowcaseService = {
  title: string;
  short: string;
  heading: string;
  intro: string;
  label: string;
  bullets: string[];
  impact: string;
  icon: string;
};

export type IndustryShowcaseContent = {
  sectorLabel: string;
  helpTitle: string;
  services: IndustryShowcaseService[];
  partnerTitle: string;
  partnerIntro: string;
  partnerReasons: [string, string][];
  workSteps: [string, string, string][];
  focusText: string;
  valueIntro: string;
};

const services: IndustryShowcaseService[] = [
  {
    title: "Growth & Strategy",
    short: "Future-ready enterprise",
    heading: "Building a Future-Ready Pharma Enterprise",
    intro: "We help pharma organisations build actionable growth strategies across geographies and portfolios.",
    label: "How we support pharma:",
    bullets: [
      "Strategic growth plans for domestic & international expansion",
      "Market entry & diversification strategy (new therapies, new regions)",
      "Commercial excellence & sales productivity improvement",
      "Partnership & alliance strategies for distribution, digital, and R&D",
      "M&A synergy assessment & integration support",
    ],
    impact: "Enhanced revenue pipelines, accelerated launch strategies, and improved commercial execution across markets.",
    icon: "↗",
  },
  {
    title: "Shared Services & GCC Excellence",
    short: "Scalable pharma operations",
    heading: "Building Scalable Pharma Operations",
    intro: "Pharma organisations are increasingly establishing GCCs, digital hubs, and shared services to centralise operations.",
    label: "We help with:",
    bullets: [
      "GCC set-up for IT, analytics, supply chain, finance, or regulatory",
      "Shared services operating model for enterprise functions",
      "Governance, performance frameworks, and KPI design",
      "Talent & capability development for pharma leadership",
    ],
    impact: "Standardised, cost-efficient, globally consistent processes across the enterprise.",
    icon: "◉",
  },
  {
    title: "Tech-Enabled Transformation",
    short: "Digitise the value chain",
    heading: "Digitising the Pharma Value Chain",
    intro: "We enable digital transformation that aligns with regulatory standards while simplifying complexity.",
    label: "Where we support:",
    bullets: [
      "Process digitisation across R&D, QA, QC & manufacturing",
      "AI-driven quality analytics, deviations prediction, batch release optimisation",
      "Industry 4.0 roadmaps for smart manufacturing",
      "Cloud transformation & data platform modernization",
      "Automation (RPA) for regulatory, pharmacovigilance, documentation, and supply chain",
      "LIMS/MES/QMS enablement support",
    ],
    impact: "Reduced manual errors, faster cycle times, improved traceability, and enhanced real-time decision making.",
    icon: "✣",
  },
  {
    title: "ESG & Sustainable Value Creation",
    short: "Sustainable manufacturing",
    heading: "ESG & Sustainable Value Creation for Pharma",
    intro: "Pharma is under significant pressure to demonstrate environmental stewardship and transparent reporting.",
    label: "Our support includes:",
    bullets: [
      "ESG strategy & roadmap aligned to global standards",
      "GHG emissions measurement & carbon reduction plan",
      "Waste, water, and energy optimisation frameworks",
      "ESG reporting, compliance & assurance",
      "Purpose-led stakeholder engagement",
    ],
    impact: "Enhanced investor confidence, regulatory compliance, and sustainable manufacturing operations.",
    icon: "◒",
  },
  {
    title: "Business Process & Operational Excellence",
    short: "Lean & stable operations",
    heading: "Creating Lean & Stable Pharma Systems",
    intro: "Pharmaceutical operations require precision, predictability, and compliance.",
    label: "Our services include:",
    bullets: [
      "Lean transformation across plants and QC labs",
      "Value stream mapping for API, formulations & packaging",
      "Cost optimisation & productivity improvement programs",
      "Target operating model (TOM) design across R&D to supply chain",
      "Process standardisation across global operations",
    ],
    impact: "Lower deviations, reduced cycle time, improved batch reliability, and higher OEE.",
    icon: "⚙",
  },
] ;

const partnerReasons: [string, string][] = [
  ["Strategy + Execution Under One Roof", "We transform boardroom strategy into frontline results."],
  ["Deep Understanding of Regulated Environments", "Audit-readiness, data integrity, and GxP-first design."],
  ["Tech-First, Human-Centric Approach", "Digitisation that simplifies work — not complicates it."],
  ["Proven Methodologies", "Lean, Industry 4.0, Agile, ESG, TQM, and transformation frameworks."],
];

const workSteps: [string, string, string][] = [
  ["Align strategy to regulated execution", "Clear priorities, governance, and owners — designed to survive audits and operational reality.", "Boardroom → Plant"],
  ["Simplify processes, then digitise", "Digital enablement that improves flow, reduces errors, and strengthens traceability.", "Lean → Digital"],
  ["Build capability to sustain change", "Operating rhythm, skills, and playbooks — so performance holds after the engagement.", "Scale-ready"],
];

const partnerValues = [
  ["Impact-First Mindset", "Every engagement is tied to measurable business outcomes.", "◎"],
  ["Senior-Led Delivery", "Experienced leaders directly involved in every engagement.", "◉"],
  ["Fit-for-Pharma Solutions", "Solutions tailored for the unique realities of regulated environments.", "✧"],
  ["Long-Term Partnership", "Built on trust, transparency, and a commitment to your success.", "◇"],
] as const;

/* Simple line icons for the four partner values (replacing unicode glyphs). */
/** One icon per reason, in order: strategy + execution, regulated / sector understanding, tech + people, methodologies. */
const reasonIcons: ReactNode[] = [
  <svg key="strategy" viewBox="0 0 24 24"><path d="M3 20h5v-5h5v-5h5V5" /><path d="m15 5 3-3 3 3" /></svg>,
  <svg key="regulated" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2.8h6V4" /><path d="m8.5 13 2.5 2.5 4.5-5" /></svg>,
  <svg key="tech-human" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><circle cx="12" cy="9" r="2" /><path d="M8.5 13.5c.8-1.3 2-2 3.5-2s2.7.7 3.5 2" /></svg>,
  <svg key="method" viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-14.3 4.9" /><path d="M4 12A8 8 0 0 1 18.3 7.1" /><path d="M18.5 3v4.2h-4.2" /><path d="M5.5 21v-4.2h4.2" /></svg>,
];

const valueIcons: ReactNode[] = [
  <svg key="impact" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="m12 12 7-7M16 5h3v3" /></svg>,
  <svg key="senior" viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3.5" /><path d="M5 20c0-4 3-7 7-7s7 3 7 7" /><path d="m15.5 4 1.5-1.5L18.5 4" /></svg>,
  <svg key="fit" viewBox="0 0 24 24"><path d="M12 3c3 2.5 6 2.5 8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6c2-.5 5-.5 8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>,
  <svg key="long" viewBox="0 0 24 24"><path d="M3 12h4l3-3 4 4 3-3h4" /><path d="M3 17h18M3 7h18" /></svg>,
];

/** Pharma's heading keeps its original emphasis; other sectors highlight "Work With Us". */
function partnerHeadingFor(title?: string): ReactNode {
  if (!title) return <>Why Pharma <em>Firms</em> Work With Us</>;
  const cut = title.lastIndexOf(" Work With Us");
  return cut > 0 ? <>{title.slice(0, cut)} <em>Work With Us</em></> : title;
}

export default function PharmaHelpShowcase({ content, isPharma = false, leadImage }: { content?: IndustryShowcaseContent; isPharma?: boolean; leadImage?: string }) {
  const showcaseServices = content?.services ?? services;
  const showcaseReasons = content?.partnerReasons ?? partnerReasons;
  const showcaseSteps = content?.workSteps ?? workSteps;
  const partnerHeading = partnerHeadingFor(content?.partnerTitle);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const service = showcaseServices[active];
  const previewOne = showcaseServices[(active + 1) % showcaseServices.length];
  const previewTwo = showcaseServices[(active + 2) % showcaseServices.length];
  const select = (index: number) => {
    if (index === active) return;
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };
  const move = (step: number) => {
    setDirection(step);
    setActive((current) => (current + step + showcaseServices.length) % showcaseServices.length);
  };

  return (
    <>
    <section className={`pharma-help${isPharma ? " pharma-help--pharma" : ""}`} aria-labelledby="pharma-help-heading">
      <div className="pharma-help__stage">
        <div className="industry-shell pharma-help__layout">
          <header className="pharma-help__intro">
            <p>{content?.sectorLabel ?? "Pharmaceutical Sector"}</p>
            <h2 id="pharma-help-heading">How We Help the <em>{content?.helpTitle ?? "Pharmaceutical Sector"}</em></h2>
            <div className="pharma-help__menu" aria-label={`${content?.sectorLabel ?? "Pharmaceutical"} services`}>
              <h3>Our Services</h3>
              {showcaseServices.map((item, index) => (
                <button className={index === active ? "is-active" : ""} key={item.title} onClick={() => select(index)} type="button">
                  <span aria-hidden="true">{item.icon}</span>
                  <b>{item.title}<small>{item.short}</small></b>
                  <i aria-hidden="true">→</i>
                </button>
              ))}
            </div>
          </header>

          <div className="pharma-help__deck" data-active={active}>
            <article className="pharma-help__ghost pharma-help__ghost--two" key={`two-${previewTwo.title}`} aria-hidden="true"><span>{previewTwo.title}</span><h4>{previewTwo.heading}</h4><p>{previewTwo.intro}</p></article>
            <article className="pharma-help__ghost pharma-help__ghost--one" key={`one-${previewOne.title}`} aria-hidden="true"><span>{previewOne.title}</span><h4>{previewOne.heading}</h4><p>{previewOne.intro}</p></article>
            <article className={`pharma-help__card ${direction > 0 ? "is-forward" : "is-backward"}`} key={service.title}>
              {/* Every service is laid out in the same grid cell so the card always takes the tallest one's height — switching tabs no longer makes the section jump. Only the active one is visible. */}
              <div className="pharma-help__bodies">
                {showcaseServices.map((item, index) => (
                  <div className={`pharma-help__body${index === active ? " is-current" : ""}`} key={item.title} aria-hidden={index === active ? undefined : true}>
                    <div className="pharma-help__meta"><b>{item.title}</b></div>
                    <h3>{item.heading}</h3>
                    <p>{item.intro}</p>
                    <strong>{item.label}</strong>
                    <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                    <div className="pharma-help__impact"><span aria-hidden="true">↗</span><p><b>Impact:</b> {item.impact}</p></div>
                  </div>
                ))}
              </div>
              <div className="pharma-help__dots" aria-label={`Service ${active + 1} of ${showcaseServices.length}`}>
                {showcaseServices.map((item, index) => <button aria-label={`Show ${item.title}`} className={index === active ? "is-active" : ""} key={item.title} onClick={() => select(index)} type="button" />)}
              </div>
            </article>
            <button className="pharma-help__arrow pharma-help__arrow--prev" aria-label="Previous service" onClick={() => move(-1)} type="button">‹</button>
            <button className="pharma-help__arrow pharma-help__arrow--next" aria-label="Next service" onClick={() => move(1)} type="button">›</button>
          </div>
        </div>
      </div>

    </section>

    {/* Why partner with us — its own section */}
    <section className={styles.why} aria-labelledby="industry-why-title">
      <div className={`industry-shell ${styles.inner}`}>
        <header className={styles.head}>
          <p className={styles.kicker}>Why Partner With Us</p>
          <h2 id="industry-why-title">{partnerHeading}</h2>
        </header>

        <div className={styles.reasons}>
          {showcaseReasons.map(([title, body], index) => (
            <article key={title}>
              <span className={styles.check} aria-hidden="true">
                {reasonIcons[index] ?? <svg viewBox="0 0 20 20"><path d="m5 10.5 3.2 3.2L15 7" /></svg>}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.values}>
          <div className={styles.valuesLead} style={leadImage ? ({ "--lead-image": `url("${leadImage}")` } as CSSProperties) : undefined}>
            <b>A New Partner<br />Focused on Impact</b>
            <p>{content?.valueIntro ?? "We are a new firm built by industry leaders with a shared mission — to create measurable value for pharma organisations."}</p>
          </div>
          {partnerValues.map(([title, body], index) => (
            <article key={title}>
              <span className={styles.valueIcon} aria-hidden="true">{valueIcons[index]}</span>
              <b>{title}</b>
              <p>{body}</p>
            </article>
          ))}
        </div>

        <div className={styles.foot}>
          <p className={styles.note}>{content?.partnerIntro ?? "A boardroom-grade approach built for regulated environments — designed to translate strategy into outcomes across quality, compliance, cost, and speed."}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact-us">Talk to us <span aria-hidden="true">→</span></Link>
            <Link className={styles.ghost} href="/#offerings">View services</Link>
          </div>
        </div>
      </div>
    </section>

    {/* How we work — its own section */}
    <section className={styles.work} aria-labelledby="industry-work-title">
      <div className={`industry-shell ${styles.inner}`}>
        <header className={styles.head}>
          <p className={`${styles.kicker} ${styles.kickerGold}`}>How We Work</p>
          <h2 id="industry-work-title">From intent <span aria-hidden="true">→</span> execution <span aria-hidden="true">→</span> <em>measurable outcomes</em></h2>
        </header>

        <ol className={styles.steps}>
          {showcaseSteps.map(([title, body, tag], index) => (
            <li key={title}>
              <span className={styles.stepNo}>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className={styles.tag}>{tag}</span>
            </li>
          ))}
        </ol>

        <p className={`${styles.note} ${styles.noteLight}`}>
          <b>Focus on What Matters:</b> {content?.focusText ?? "Every engagement is designed to improve growth, cost efficiency, quality, and compliance."}
        </p>
      </div>
    </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IndustryRail } from "@/components/IndustryDirectionPage";
import { CementIcon } from "./CementIcon";
import { agenda, challenges, differentiators, enablers, priorities, steps, valueChain } from "./content";
import { ServiceExplorer } from "./ServiceExplorer";
import styles from "./cement.module.css";

export const metadata: Metadata = {
  title: "Cement Industry",
  description:
    "Partnering with the cement industry to build smarter, leaner and more sustainable businesses — from growth strategy and Lean plants to Industry 4.0, ESG and shared services.",
  alternates: { canonical: "/cement-industry" },
};

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

export default function CementIndustryPage() {
  return (
    <div className={styles.page}>
      <IndustryRail route="/cement-industry" />

      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="cement-title">
        <div className={styles.heroMedia} aria-hidden="true">
          {/* Replace public/assets/industry-hero-cement.jpg with a cement plant photo; nothing else needs to change. */}
          <Image alt="" fill priority sizes="(max-width: 900px) 100vw, 55vw" src="/assets/industry-hero-cement.jpg" />
        </div>
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <p className={`${styles.kicker} ${styles.kickerGold}`}>Cement Industry</p>
          <h1 id="cement-title">
            Driving Growth, <em>Efficiency</em> &amp; <em>Sustainable Transformation</em>
          </h1>
          <p className={styles.heroLead}>Partnering with the Cement Industry to Build Smarter, Leaner and More Sustainable Businesses</p>
          <div className={styles.actions}>
            <Link className={`${styles.btn} ${styles.btnPrimary}`} href="#cement-services">
              Explore How We Help <Arrow />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGhostLight}`} href="/contact-us">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Context ---------- */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="cement-context-title">
        <div className={`${styles.wrap} ${styles.context}`}>
          <h2 id="cement-context-title">
            The next phase of competitiveness will not come from <em>capacity expansion alone.</em>
          </h2>
          <div className={styles.contextCopy}>
            <p>
              The cement industry is at the heart of India’s infrastructure and economic growth story. With ambitious infrastructure investments,
              urbanisation, housing demand and expanding industrial development, the sector has significant opportunities for growth.
            </p>
            <p>
              However, the industry is also facing a fundamental transformation. Rising energy and fuel costs, pressure on margins, intense
              competition, logistics complexity, decarbonisation commitments and the need for technology-led manufacturing are reshaping the way
              cement companies operate.
            </p>
            <p>
              The next phase of competitiveness will not come from capacity expansion alone. It will come from{" "}
              <strong>
                producing more with less, improving asset productivity, strengthening supply chains, accelerating digital adoption and creating
                sustainable value across the entire value chain.
              </strong>
            </p>
            <p>
              At <strong>Arete Partners</strong>, we partner with cement manufacturers to translate these opportunities into measurable business
              outcomes.
            </p>
            <p>
              Our integrated approach brings together Growth &amp; Strategy, Lean Transformation, Industry 4.0, Technology, ESG and Business
              Process Excellence to help cement companies grow faster, operate smarter and create lasting value.
            </p>
          </div>
          <p className={styles.statement}>
            We don’t just advise. <strong>We partner with leadership teams, work alongside their people and take transformation from strategy to execution.</strong>
          </p>
        </div>
      </section>

      {/* ---------- Challenges ---------- */}
      <section className={`${styles.band} ${styles.tint}`} aria-labelledby="cement-challenges-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>Key challenges</p>
            <h2 id="cement-challenges-title">
              Understanding the Challenges Facing the <em>Cement Industry</em>
            </h2>
          </header>
          <div className={styles.challenges}>
            {challenges.map((item, index) => (
              <article className={styles.challenge} key={item.title}>
                <div className={styles.challengeHead}>
                  <CementIcon className={styles.icon} name={item.icon} />
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{item.title}</h3>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <aside className={styles.source}>
            <p>
              India’s cement sector has made substantial progress in energy efficiency, but reducing process emissions and dependence on fossil
              fuels remains a major challenge. NITI Aayog’s 2026 cement decarbonisation roadmap highlights the need for a coordinated transition
              across technology, energy, materials and operations.
            </p>
            <small>Source: NITI Aayog</small>
          </aside>
        </div>
      </section>

      {/* ---------- How we help ---------- */}
      <section className={`${styles.band} ${styles.white}`} id="cement-services" aria-labelledby="cement-services-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>How we help</p>
            <h2 id="cement-services-title">
              How We Help the <em>Cement Industry</em>
            </h2>
          </header>
          <ServiceExplorer />
          <p className={styles.note}>We bring together our five core service offerings to address the industry’s most critical business priorities.</p>
        </div>
      </section>

      {/* ---------- Value chain ---------- */}
      <section className={`${styles.band} ${styles.navy}`} aria-labelledby="cement-chain-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={`${styles.kicker} ${styles.kickerGold}`}>Our differentiator</p>
            <h2 id="cement-chain-title">
              Connecting the Entire <em>Cement Value Chain</em>
            </h2>
          </header>

          <p className={styles.chainLabel}>The integrated cement value chain</p>
          <ol className={styles.chain}>
            {valueChain.map((stage) => (
              <li key={stage.title}>
                <CementIcon className={styles.chainIcon} name={stage.icon} />
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
              </li>
            ))}
          </ol>

          <div className={styles.enablers}>
            <p className={styles.chainLabel}>Enterprise-wide enablers</p>
            <ul>
              {enablers.map((enabler) => <li key={enabler}>{enabler}</li>)}
            </ul>
          </div>

          <div className={styles.agenda}>
            <p className={styles.chainLabel}>One integrated transformation agenda</p>
            <p className={styles.agendaLine}>
              {agenda.map((word, index) => (
                <span key={word}>
                  {index > 0 && <b aria-hidden="true">+</b>}
                  {word}
                </span>
              ))}
            </p>
          </div>

          <div className={`${styles.note} ${styles.noteLight} ${styles.chainNote}`}>
            <p>We believe that sustainable transformation cannot happen through isolated improvement projects.</p>
            <p>
              A reduction in kiln energy consumption, for example, should be evaluated alongside production quality, throughput, maintenance,
              emissions and overall profitability.
            </p>
            <p>Our integrated approach connects the different parts of the cement value chain.</p>
          </div>
        </div>
      </section>

      {/* ---------- What makes us different ---------- */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="cement-why-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>What makes us different?</p>
            <h2 id="cement-why-title">
              Why Partner With a <em>Boutique Transformation Firm</em> Like Us?
            </h2>
          </header>
          <div className={styles.whyIntro}>
            <p>
              The cement industry does not need another consultant producing lengthy reports and generic recommendations. It needs partners who
              understand business priorities, connect strategy with operations and work alongside teams to deliver measurable improvements.
            </p>
            <p>Our boutique model gives us several advantages:</p>
          </div>
          <div className={styles.why}>
            {differentiators.map((item, index) => (
              <article className={styles.whyItem} key={item.title}>
                <div className={styles.challengeHead}>
                  <CementIcon className={styles.icon} name={item.icon} />
                  <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>
            Our approach reflects our brand promise: <strong>turning every consulting investment into a multiplier of growth, innovation and lasting impact.</strong>
          </p>
        </div>
      </section>

      {/* ---------- Where we create maximum impact ---------- */}
      <section className={`${styles.band} ${styles.tint}`} aria-labelledby="cement-impact-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>Impact areas</p>
            <h2 id="cement-impact-title">
              Where We Can Create the <em>Maximum Impact</em>
            </h2>
          </header>
          <div className={styles.matrix} role="table" aria-label="Business priorities and potential transformations">
            <div className={styles.matrixHead} role="row">
              <span role="columnheader">Business priority</span>
              <span role="columnheader">Potential transformation</span>
            </div>
            {priorities.map((row) => (
              <div className={styles.matrixRow} role="row" key={row.priority}>
                <span role="cell">{row.priority}</span>
                <span role="cell">
                  <Arrow />
                  {row.transformation}
                </span>
              </div>
            ))}
          </div>
          <p className={styles.note}>We see several high-potential transformation opportunities for cement companies.</p>
        </div>
      </section>

      {/* ---------- How we engage ---------- */}
      <section className={`${styles.band} ${styles.white}`} aria-labelledby="cement-engage-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <p className={styles.kicker}>How we engage</p>
            <h2 id="cement-engage-title">
              From Assessment to <em>Sustainable Results</em>
            </h2>
          </header>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.name}>
                <span className={styles.stepNo}>{index + 1}</span>
                <p className={styles.stepName}>{step.name}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <p className={styles.deliverable}>
                  <strong>Deliverable:</strong> {step.deliverable}
                </p>
              </li>
            ))}
          </ol>
          <p className={styles.note}>We believe in starting with business priorities rather than prescribing a predetermined consulting solution.</p>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className={styles.closing} aria-labelledby="cement-close-title">
        <div className={`${styles.wrap} ${styles.closingInner}`}>
          <p className={`${styles.kicker} ${styles.kickerGold}`}>Let’s create</p>
          <h2 id="cement-close-title">
            Let’s Create the Next Generation of <em>Cement Companies</em>
          </h2>
          <div className={styles.closingCopy}>
            <p>
              The future of the cement industry will belong to organisations that can combine scale with efficiency, manufacturing excellence with
              digital intelligence, and growth with environmental responsibility.
            </p>
            <p>We invite cement manufacturers to partner with us in building this future.</p>
            <p>
              Whether the priority is improving plant performance, reducing cost per tonne, developing smart factories, transforming supply chains,
              accelerating ESG initiatives or building a high-performance organisation, we bring an integrated approach to make transformation
              happen.
            </p>
          </div>
          <p className={styles.closingStatement}>
            We don’t just help cement companies improve their operations. We partner with them to build organisations that are more competitive,
            intelligent, resilient and sustainable.
          </p>
          <div className={styles.actions}>
            <Link className={`${styles.btn} ${styles.btnPrimary}`} href="/contact-us">
              Let’s create something extraordinary together <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

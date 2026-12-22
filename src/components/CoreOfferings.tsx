"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AreteIcon, type AreteIconName } from "./AreteIcon";

/** Small trend line that draws itself in when an offering is selected: rising for "↑", falling for "↓". */
function OutcomeTrend({ rising }: { rising: boolean }) {
  return (
    <svg className="home-clean-outcome__trend" viewBox="0 0 56 32" aria-hidden="true">
      <path className="home-clean-outcome__base" d="M2 30H54" />
      {rising ? (
        <>
          <path className="home-clean-outcome__line" pathLength={1} d="M3 26 15 18l9 4 22-16" />
          <path className="home-clean-outcome__head" pathLength={1} d="M38 6h8v8" />
        </>
      ) : (
        <>
          <path className="home-clean-outcome__line" pathLength={1} d="M3 5l12 8 9-4 22 16" />
          <path className="home-clean-outcome__head" pathLength={1} d="M38 25h8v-8" />
        </>
      )}
    </svg>
  );
}

const offerings: Array<{
  title: string;
  shortTitle: string;
  desc: string;
  detail: string;
  bullets: string[];
  /** One icon per bullet, in the same order. */
  bulletIcons: AreteIconName[];
  outcomes: string[];
  href: string;
}> = [
  {
    title: "Growth & Strategy",
    shortTitle: "Growth & Strategy",
    desc: "Revenue growth, market expansion, competitive advantage.",
    detail: "We help you define where to play and how to win — then translate strategy into executable roadmaps that deliver sustainable, profitable growth.",
    bullets: ["Sales Growth Strategy & Execution", "Market Expansion & Entry Planning", "Strategic Partnerships & Alliances", "M&A Integration Support"],
    bulletIcons: ["chart", "pin", "handshake", "merge"],
    outcomes: ["↑ Revenue & Profit Uplift", "↓ Time-to-Value", "↑ EBITDA Increase"],
    href: "/growth-strategy",
  },
  {
    title: "Shared Services & GCC",
    shortTitle: "GCC Excellence",
    desc: "Design & scale high-performing global hubs.",
    detail: "We create scalable shared services and GCC models with the governance, performance systems and talent capabilities required for lasting value.",
    bullets: ["Global Capability Centre (GCC) Set-up & Optimisation", "Shared Services Design & Implementation", "Governance & Performance Frameworks", "Talent and Skills Transformation"],
    bulletIcons: ["building", "network", "clipboard", "cap"],
    outcomes: ["↓ Cost-to-Serve", "↑ Service Performance", "↑ Value per FTE"],
    href: "/global-capability-centers",
  },
  {
    title: "Tech-Enabled Transformation",
    shortTitle: "Tech Transformation",
    desc: "Digitisation, automation, analytics, operating model.",
    detail: "We combine process digitisation, automation, AI and analytics to improve how work gets done and how customers experience the organisation.",
    bullets: ["Process Digitisation & Automation", "AI & Analytics Integration", "Operational Excellence Enablement", "RPA & Intelligent Process Automation"],
    bulletIcons: ["screen", "brain", "gauge", "robot"],
    outcomes: ["↑ Digital and AI Adoption at Scale", "↓ Time to Process", "↑ Value Realisation per FTE"],
    href: "/#offerings",
  },
  {
    title: "ESG & Value Creation",
    shortTitle: "ESG & Value Creation",
    desc: "Sustainability embedded into strategy & delivery.",
    detail: "We translate ESG ambition into actionable roadmaps, credible reporting and stakeholder strategies that support responsible, purpose-led growth.",
    bullets: ["ESG Strategy & Transformation", "ESG Reporting & Compliance", "Purpose-led Value Creation", "Climate & Decarbonisation Strategy"],
    bulletIcons: ["sprout", "report", "heart", "cloudDown"],
    outcomes: ["↑ Sustainable Revenue", "↓ Cost & Resource Intensity", "↑ Enterprise Value"],
    href: "/#offerings",
  },
  {
    title: "Business Process & Industry 4.0",
    shortTitle: "Business Process & Industry 4.0",
    desc: "Lean processes, productivity, innovation enablement.",
    detail: "We redesign end-to-end processes and operating models to eliminate waste, reduce cost and embed sustainable operational performance.",
    bullets: ["Lean Transformation", "Process Re-engineering & Standardisation", "Target Operating Model (TOM) Design", "Cost Optimisation & Waste Reduction"],
    bulletIcons: ["cycle", "workflow", "org", "coins"],
    outcomes: ["↑ Process Productivity", "↓ Cycle Time", "↓ Operating Cost"],
    href: "/business-process-industry-4-0",
  },
];

const offeringIcons: AreteIconName[] = ["target", "people", "chip", "leaf", "process"];
const benefitItems: Array<[AreteIconName, string]> = [
  ["leader", "Executive perspective, practical solutions"],
  ["shield", "Proven frameworks, measurable outcomes"],
  ["globe", "Global delivery, local insight"],
  ["target", "Impact that lasts, not just reports"],
];

export function CoreOfferings() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeOffering = offerings[activeIndex];

  return (
    <section className="home-clean-offerings home-offerings-v2" id="offerings">
      <div className="container">
        <div className="home-clean-section-head home-clean-section-head--split">
          <div>
            <p className="home-clean-kicker">What We Do</p>
            <h2>Our Core Offerings</h2>
            <p>Select a capability to view how we help clients drive revenue growth,<br className="home-offerings-v2__desktop-break" /> operational excellence, and tech-enabled transformation.</p>
          </div>
        </div>

        <div className="home-clean-offering-shell">
          <aside className="home-clean-rail" aria-label="Core offering capabilities">
            <div className="home-clean-rail__head">
              <strong>Capabilities</strong>
              <span><b aria-hidden="true">▣</b> Boardroom Tech</span>
            </div>
            {offerings.map((item, index) => (
              <button
                aria-controls="active-offering-detail"
                aria-pressed={activeIndex === index}
                className={`home-clean-rail__item${activeIndex === index ? " is-active" : ""}`}
                key={item.title}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <span className="home-clean-icon" aria-hidden="true"><AreteIcon name={offeringIcons[index]} /></span>
                <span className="home-clean-rail__copy">
                  <strong>{item.title}</strong>
                  <small>{item.desc}</small>
                </span>
              </button>
            ))}
          </aside>

          <article className="home-clean-detail" id="active-offering-detail" aria-live="polite">
            <div className="home-clean-detail__head">
              <h3>{activeOffering.title}</h3>
              <p>{activeOffering.detail}</p>
            </div>
            <ul>
              {activeOffering.bullets.map((bullet, index) => (
                <li key={bullet}><span><AreteIcon name={activeOffering.bulletIcons[index]} /></span>{bullet}</li>
              ))}
            </ul>
            <div className="home-clean-outcomes" aria-label="Outcomes we drive">
              {activeOffering.outcomes.map((outcome, index) => {
                const rising = outcome.trim().startsWith("↑");
                const label = outcome.replace(/^[↑↓]\s*/, "");
                return (
                  <div
                    className={`home-clean-outcome home-clean-outcome--${rising ? "up" : "down"}`}
                    key={`${activeOffering.title}-${outcome}`}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <OutcomeTrend rising={rising} />
                    <p>
                      <small>{rising ? "Increase" : "Reduce"}</small>
                      {label}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="home-clean-detail__actions">
              <Link className="home-clean-btn home-clean-btn--white" href="/contact-us">Talk to us</Link>
              <Link className="home-clean-btn home-clean-btn--brand" href={activeOffering.href}>
                Explore {activeOffering.shortTitle} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>
        </div>

        <div className="home-offerings-v2__benefits">
          <div className="home-offerings-v2__benefit-title">
            <span><AreteIcon name="star" /></span>
            <strong>What Sets<br />Us Apart</strong>
          </div>
          {benefitItems.map(([icon, label]) => (
            <div className="home-offerings-v2__benefit" key={label}>
              <span><AreteIcon name={icon} /></span>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

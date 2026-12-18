import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "Aerospace: Programme Excellence",
  description: "From programme execution to predictable delivery, cost discipline and lifecycle value.",
  alternates: { canonical: "/insights/aerospace-programme-excellence" },
};

const sections = [
  ["01", "Executive perspective", "executive-perspective"],
  ["02", "The real challenge: complexity travels across boundaries", "real-challenge"],
  ["03", "Six sources of programme underperformance", "underperformance"],
  ["04", "A six-stage architecture for programme excellence", "programme-architecture"],
  ["05", "The programme control tower: move from reporting to foresight", "control-tower"],
  ["06", "Five management disciplines that change programme outcomes", "management-disciplines"],
  ["07", "Digital, data and AI: strengthen judgement, do not automate accountability", "digital-data-ai"],
  ["08", "A practical 90-day programme excellence reset", "ninety-day-reset"],
  ["09", "The leadership agenda: questions that expose the real condition of a programme", "leadership-agenda"],
] as const;

export default function AerospaceProgrammeExcellenceArticle() {
  return <div className="article-page arete-article ap-article ov-article">
    <section className="article-hero">
      <Image src="/assets/insights-aerospace-programme-hero.jpg" alt="An airliner on a runway at dawn beside a hangar, with an engine blueprint, a satellite and global route lines in the sky" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">AEROSPACE</p>
        <h1>Programme <span>Excellence</span></h1>
        <div className="article-byline"><span><b>Arête Partners</b> | Perspectives</span><i/><span><Clock3/> 13 minute read</span></div>
      </div>
    </section>

    <div className="article-shell">
      <aside className="article-toc">
        <p>IN THIS ARTICLE</p>
        <nav>{sections.map(([number,title,id])=><a key={id} href={`#${id}`}><i>{number}</i><span>{title}</span></a>)}</nav>
      </aside>

      <article className="article-content">
        <section className="article-summary ov-intro" aria-label="Introduction">
          <p className="ov-standfirst">From Programme Execution to Predictable Delivery, Cost Discipline and Lifecycle Value</p>
          <p>A leadership agenda for managing complexity across the aerospace programme lifecycle.</p>
          <figure className="article-infographic ov-figure">
            <Image src="/assets/insights-aerospace-lifecycle.jpg" alt="A jet engine and wing leading through a series of lit gates past panels showing an aircraft, an engine, gears, a certification shield and a production line" width={1672} height={941} sizes="(max-width: 900px) 100vw, 860px"/>
          </figure>
        </section>

        <ArticleSection number="01" id="executive-perspective" title="Executive perspective">
          <p>Aerospace programmes are among the most demanding forms of industrial execution. They bring together long development cycles, exacting safety and certification requirements, complex engineering, globally distributed supply networks, capital-intensive assets and customers who cannot accept performance shortfalls. A programme can appear healthy in a monthly review while its underlying design maturity, supplier readiness or test evidence is quietly deteriorating.</p>
          <p>The conventional response is familiar: strengthen the project plan, increase reporting frequency, escalate delayed milestones and ask teams to recover lost time. These actions may improve visibility, but visibility alone does not create control. When engineering decisions, supplier commitments, industrial capacity, certification evidence and customer requirements are managed as separate workstreams, the programme is left to absorb the gaps between them.</p>
          <p>Programme excellence requires a different operating logic. It treats the programme as an interconnected value system in which every major decision is tested for its effect on technical performance, safety, cost, schedule, manufacturability, certification and lifecycle support. The objective is not simply to complete activities on time. It is to deliver a qualified, supportable capability at an economically sustainable cost, with confidence in the commitments made to the customer.</p>
          <p>The latest evidence from large public-sector aerospace and defence programmes reinforces the point. The US Government Accountability Office&apos;s July 2026 assessment examined 104 of the Department of Defense&apos;s costliest weapon programmes. It reported that the average time to deliver an initial capability had risen to more than 12 years, and found that programmes continued to struggle with immature technologies, delayed milestones and inconsistent adoption of leading product-development practices. These are defence acquisition data, not a universal benchmark for commercial aerospace; their relevance is the scale of the programme-management challenge they expose. [1]</p>
          <p>In commercial aviation, supply-chain constraints have also become a programme-level issue rather than a procurement problem alone. IATA and Oliver Wyman reported in October 2025 that the global commercial aircraft backlog had reached more than 17,000 aircraft in 2024, while supply-chain challenges were delaying aircraft and parts production and affecting airline fleet plans. [2] The implication is clear: programme performance is shaped by the readiness of the entire industrial ecosystem, not just the performance of the prime contractor.</p>
        </ArticleSection>
        <ArticleSection number="02" id="real-challenge" title="The real challenge: complexity travels across boundaries">
          <p>Aerospace programmes rarely fail because one team does not know how to do its job. They struggle because a decision made in one part of the system creates consequences somewhere else, often months or years later. A late requirement change can trigger redesign, requalification, new tooling, supplier rework, revised test plans and additional certification evidence. A component that is technically compliant may still be difficult to manufacture consistently. A supplier that reports green progress may not have demonstrated process capability, material traceability or capacity at the required rate.</p>
          <p>These dependencies are amplified by the long feedback loops inherent in aerospace. The cost of changing a design generally increases as the programme moves from concept into detailed design, tooling, qualification and production. Yet pressure to win business can encourage optimistic bids, compressed schedules and assumptions about technology maturity or supplier readiness that have not been demonstrated.</p>
          <p>The programme leader&apos;s task is therefore not to optimise each function independently. It is to manage the interfaces between them, make trade-offs visible early and ensure that the programme baseline reflects the work required to deliver the promised capability.</p>
        </ArticleSection>
        <ArticleSection number="03" id="underperformance" title="Six sources of programme underperformance">
          <h3 className="ov-subhead"><span>Source 1</span>Bid commitments that outrun delivery reality</h3>
          <p>Programme risk often enters before the programme formally begins. Bid teams work to customer deadlines and competitive price points. Engineering, operations, procurement and quality may contribute estimates, but not always with a common view of assumptions, maturity and risk. Schedule commitments can be built around ideal supplier lead times, unproven technologies, optimistic certification pathways or a production ramp that has not been stress-tested.</p>
          <p>A robust bid-to-programme handover should preserve the logic behind the offer: scope boundaries, assumptions, exclusions, customer dependencies, make-or-buy decisions, cost drivers, technical risks, schedule confidence and contingency. The handover is not a document transfer; it is the transfer of an executable business case. A programme should not inherit a promise without inheriting the evidence and assumptions that support it.</p>
          <h3 className="ov-subhead"><span>Source 2</span>Requirements volatility and engineering maturity</h3>
          <p>Aerospace engineering is a systems discipline. Requirements cascade across aircraft or platform architecture, structures, propulsion, avionics, software, electrical systems, thermal management, maintainability and safety. A change that appears local can propagate through interfaces and verification evidence. When requirements are ambiguous, duplicated or not traceable to verification, teams can progress design activity without achieving genuine maturity.</p>
          <p>The discipline is to establish a controlled requirements baseline, maintain bidirectional traceability, manage interfaces explicitly and use evidence-based maturity gates. Design reviews should test whether the system is becoming more stable and producible—not merely whether drawings and documents have been completed. Technology readiness, design maturity and manufacturing readiness are related, but they are not interchangeable. A technically promising solution may still be too immature for integration into a schedule-critical programme.</p>
          <h3 className="ov-subhead"><span>Source 3</span>Supply-chain fragility hidden by tiered reporting</h3>
          <p>A prime contractor may have strong relationships with direct suppliers and still lack visibility of critical sub-tier dependencies. A single-source component, specialist material, casting, forging, semiconductor, software element or test facility can become the pacing item for an entire programme. Supplier status reports often measure activity—orders placed, engineering hours booked, parts started—rather than the evidence that matters: capacity demonstrated, process qualified, first article accepted, yield stable and recovery options available.</p>
          <p>Supplier management must therefore be risk-based and technically informed. Critical suppliers should be segmented by programme impact, not just spend. For each pacing item, the programme should know the true lead time, capacity constraint, quality history, financial resilience, tooling status, raw-material exposure and recovery path. The focus must extend beyond purchase-order expediting to industrial readiness and supply continuity.</p>
          <h3 className="ov-subhead"><span>Source 4</span>Certification and test treated as late-stage events</h3>
          <p>Certification is not a final administrative hurdle. It is the structured demonstration that the design and the production system satisfy the applicable requirements. If compliance strategy, means of compliance, test coverage, configuration control and evidence ownership are not designed into the programme early, certification becomes a source of late discovery and rework.</p>
          <p>The FAA&apos;s description of aircraft certification illustrates the connection between design approval and production readiness: production certification examines whether the manufacturing facility and quality system can consistently build aircraft that conform to the approved design, while safety verification includes physical inspection and flight testing. [3] The practical lesson is that design conformity, manufacturing control and verification evidence must mature together.</p>
          <p>A programme should maintain an integrated certification and verification plan, with every requirement mapped to an approved means of compliance, responsible owner, planned evidence, configuration and closure status. Test readiness reviews should be evidence-based, with entry criteria that cannot be waived simply to preserve a headline date.</p>
          <h3 className="ov-subhead"><span>Source 5</span>Industrialisation and production ramp-up</h3>
          <p>A successful prototype is not proof of a stable production system. Industrialisation requires capable processes, trained people, released work instructions, qualified tooling, calibrated equipment, material availability, supplier throughput, inspection plans and a controlled configuration. Ramping production before these elements are ready can create queues, work-in-progress, rework, schedule volatility and quality escapes.</p>
          <p>Production readiness should be assessed at the level of the complete value stream. The programme must understand the constraint at each stage, the rate the system can actually sustain, the quality loss at source and the time required to recover from disruption. A production ramp curve is credible only when supported by demonstrated process capability and supplier capacity—not simply by a target volume in a spreadsheet.</p>
          <h3 className="ov-subhead"><span>Source 6</span>Lifecycle value underweighted in programme decisions</h3>
          <p>Programme success is often measured at delivery or acceptance, while customers experience value over decades of operation. Reliability, maintainability, spares availability, repair turnaround, technical publications, obsolescence management and upgradeability influence the economics of the platform long after the initial programme closes.</p>
          <p>Design and sourcing decisions should therefore consider lifecycle cost and supportability, not just acquisition cost. A lower-cost component that increases maintenance burden or creates a fragile supply dependency may be a poor programme decision. Sustainment data should also feed back into design, supplier quality and future bids, creating a learning loop across the product lifecycle.</p>
        </ArticleSection>
        <ArticleSection number="04" id="programme-architecture" title="A six-stage architecture for programme excellence">
          <p>A practical programme excellence model connects the full lifecycle through six stages. Each stage has a distinct management question, but none can be governed in isolation.</p>
          <figure className="ov-journey ov-journey--six ov-journey--detail" aria-label="The aerospace programme lifecycle">
            <ol>
              <li><span>Stage 1</span><b>Define</b><em>Value, scope &amp; bid integrity</em></li>
              <li><span>Stage 2</span><b>Engineer</b><em>Requirements, architecture &amp; maturity</em></li>
              <li><span>Stage 3</span><b>Industrialise</b><em>Suppliers, tooling &amp; production readiness</em></li>
              <li><span>Stage 4</span><b>Qualify</b><em>Verification, validation &amp; certification</em></li>
              <li><span>Stage 5</span><b>Deliver</b><em>Ramp-up, quality &amp; customer acceptance</em></li>
              <li><span>Stage 6</span><b>Sustain</b><em>Reliability, support &amp; lifecycle value</em></li>
            </ol>
            <p className="ov-journey__band">One integrated control system across engineering, supply chain, operations, quality, finance and customer</p>
          </figure>
          <p>The lifecycle is held together by a single integrated control system. Engineering, supply chain, operations, quality, certification, finance and customer teams work from a common view of scope, configuration, risk, evidence and forecast. This does not mean centralising every decision. It means making the consequences of decisions visible across the programme.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Six stages: leadership questions and evidence of readiness</caption>
              <thead><tr><th scope="col">Stage</th><th scope="col">Leadership question</th><th scope="col">Evidence of readiness</th></tr></thead>
              <tbody>
                <tr><th scope="row">Define</th><td>Is the commitment executable?</td><td>Validated assumptions, scope baseline, risk-adjusted bid, integrated handover</td></tr>
                <tr><th scope="row">Engineer</th><td>Is the solution mature and controlled?</td><td>Requirements traceability, interface closure, design maturity, change control</td></tr>
                <tr><th scope="row">Industrialise</th><td>Can the supply network and factory deliver the rate?</td><td>Supplier capacity, tooling, process qualification, material and workforce readiness</td></tr>
                <tr><th scope="row">Qualify</th><td>Can compliance and performance be demonstrated?</td><td>Verification coverage, test readiness, configuration integrity, evidence closure</td></tr>
                <tr><th scope="row">Deliver</th><td>Can output rise without destabilising quality or cost?</td><td>Stable takt/throughput, first-pass yield, acceptance performance, recovery plans</td></tr>
                <tr><th scope="row">Sustain</th><td>Will the capability remain available and supportable?</td><td>Reliability, maintainability, spares, obsolescence and lifecycle-cost performance</td></tr>
              </tbody>
            </table>
          </div>
        </ArticleSection>
        <ArticleSection number="05" id="control-tower" title="The programme control tower: move from reporting to foresight">
          <p>Many programmes have no shortage of dashboards. The weakness is that dashboards are often organised around functions and lagging indicators. A programme control tower should combine the leading indicators that reveal whether future delivery is becoming more or less achievable. It should connect the integrated master schedule to engineering maturity, supplier readiness, production constraints, quality performance, certification evidence and the estimate at completion.</p>
          <figure className="ov-scorecard" aria-label="A programme control tower: six dimensions, one view">
            <p className="ov-scorecard__title">A programme control tower: six dimensions, one view</p>
            <div className="ov-scorecard__grid">
              <div><b>Delivery</b><ul><li>Milestone confidence</li><li>Critical-path stability</li></ul></div>
              <div><b>Cost</b><ul><li>Estimate at completion</li><li>Cost-to-complete variance</li></ul></div>
              <div><b>Engineering</b><ul><li>Requirements maturity</li><li>Design change exposure</li></ul></div>
              <div><b>Supply chain</b><ul><li>Supplier readiness</li><li>Long-lead coverage</li></ul></div>
              <div><b>Quality</b><ul><li>First-pass yield</li><li>Non-conformance ageing</li></ul></div>
              <div><b>Certification</b><ul><li>Evidence closure</li><li>Test readiness</li></ul></div>
            </div>
          </figure>
          <p>The measures below are a suggested management architecture. They should be tailored to programme type, contract structure, regulatory environment and product lifecycle; there is no single universal aerospace KPI set.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Programme control tower: leading and outcome indicators</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Leading indicators</th><th scope="col">Outcome indicators</th></tr></thead>
              <tbody>
                <tr><th scope="row">Schedule</th><td>Critical-path float trend; milestone confidence; schedule-risk exposure; constraint ageing</td><td>Milestone adherence; delivery variance; recovery-plan effectiveness</td></tr>
                <tr><th scope="row">Cost</th><td>Estimate-at-completion movement; unpriced change exposure; cost-to-complete confidence</td><td>Cost variance; margin erosion; cost of rework; cash-flow variance</td></tr>
                <tr><th scope="row">Engineering</th><td>Requirements volatility; open interface issues; design maturity; change incorporation cycle</td><td>Design rework; verification closure; engineering escape rate</td></tr>
                <tr><th scope="row">Supply chain</th><td>Long-lead coverage; supplier capacity demonstrated; overdue technical actions; sub-tier risk</td><td>Supplier OTD; shortage-related line stops; supplier PPM; premium freight</td></tr>
                <tr><th scope="row">Industrialisation</th><td>Tooling readiness; process qualification; training completion; constraint capacity</td><td>Throughput; first-pass yield; cycle time; WIP; ramp attainment</td></tr>
                <tr><th scope="row">Quality &amp; certification</th><td>Non-conformance ageing; audit closure; test readiness; evidence completeness</td><td>Escape rate; repeat findings; test failure/retest; certification closure</td></tr>
                <tr><th scope="row">Lifecycle</th><td>Reliability growth; spares readiness; obsolescence exposure; repair capability</td><td>In-service availability; mean time to repair; warranty cost; lifecycle cost</td></tr>
              </tbody>
            </table>
          </div>
        </ArticleSection>
        <ArticleSection number="06" id="management-disciplines" title="Five management disciplines that change programme outcomes">
          <h3 className="ov-subhead"><span>Discipline 1</span>Establish one integrated baseline</h3>
          <p>Scope, schedule, cost, technical performance and configuration must be reconciled into one programme baseline. The integrated master schedule should represent the actual sequence and dependencies of work, including engineering release, supplier qualification, tooling, test, certification and customer acceptance. It should be resource-loaded where appropriate and subjected to schedule-risk analysis. A date without logic, ownership and evidence is not a reliable commitment.</p>
          <h3 className="ov-subhead"><span>Discipline 2</span>Govern by evidence-based gates</h3>
          <p>Stage gates should test readiness, not reward document completion. A design maturity review should examine requirements stability, interface closure, verification strategy and manufacturing implications. A production readiness review should examine process capability, tooling, workforce, material, supplier throughput and quality controls. A certification gate should verify the completeness and traceability of evidence. NASA&apos;s systems engineering guidance similarly frames lifecycle decision points as structured readiness decisions, with risk considered across safety, technical, cost and schedule dimensions. [4]</p>
          <h3 className="ov-subhead"><span>Discipline 3</span>Manage risk as a set of scenarios</h3>
          <p>A risk register that records probability and impact but does not connect to programme decisions can become an administrative artefact. High-impact risks should be expressed as credible scenarios: what could happen, what triggers it, how the programme would detect it, what the consequence would be and what action reduces either likelihood or impact. Risk owners should be accountable for mitigation evidence, not just status updates. The most useful risk reviews focus on the few scenarios that can change the programme outcome.</p>
          <h3 className="ov-subhead"><span>Discipline 4</span>Integrate supplier and factory execution</h3>
          <p>The programme should create a shared view of critical parts, suppliers, tooling, capacity, process readiness and production constraints. For strategic suppliers, joint recovery plans should have named owners, dates, capacity evidence and escalation triggers. At the factory, daily management should surface quality, safety, material, equipment and skill constraints early, while programme governance removes cross-functional blockers that cannot be solved at shop-floor level.</p>
          <h3 className="ov-subhead"><span>Discipline 5</span>Build a learning system across programmes</h3>
          <p>Lessons learned should be converted into reusable standards: bid assumptions, estimating factors, design-for-manufacture rules, supplier qualification criteria, test planning patterns, risk libraries and production-readiness checklists. Programme reviews should compare forecast accuracy with actual outcomes and identify where the organisation repeatedly underestimates complexity. Without this feedback loop, every new programme pays again for lessons already learned.</p>
        </ArticleSection>
        <ArticleSection number="07" id="digital-data-ai" title="Digital, data and AI: strengthen judgement, do not automate accountability">
          <p>Digital engineering, model-based systems engineering, digital thread capabilities and integrated programme data can improve traceability and expose dependencies earlier. When product configuration, requirements, engineering changes, supplier status, manufacturing execution, quality records and test evidence are connected, leaders can understand the operational consequence of a change before it spreads through the programme.</p>
          <p>AI can add value in targeted use cases: identifying schedule slippage patterns, predicting supplier delivery risk, classifying non-conformance trends, searching technical knowledge, detecting configuration inconsistencies and helping estimate the likely impact of engineering changes. But aerospace decisions require explainability, validated data, controlled models, cybersecurity and human authority. AI should strengthen the evidence available to accountable engineers and programme leaders; it should not become an ungoverned substitute for engineering judgement or certification responsibility.</p>
          <p>The priority is not to launch a collection of disconnected digital pilots. It is to establish trusted programme data, common definitions, configuration discipline and decision workflows. Technology creates value when it changes the timing and quality of decisions.</p>
        </ArticleSection>
        <ArticleSection number="08" id="ninety-day-reset" title="A practical 90-day programme excellence reset">
          <ol className="ov-stages" aria-label="A practical 90-day programme excellence reset">
            <li>
              <span className="ov-stages__label">Days 1–30 · Diagnose</span>
              <h4>Establish the facts</h4>
              <p>Validate scope, baseline, critical path, estimate at completion, top technical risks, supplier constraints, certification status and production bottlenecks. Identify the few dependencies driving the programme.</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 31–60 · Stabilise</span>
              <h4>Control the critical interfaces</h4>
              <p>Create integrated risk and dependency reviews; validate recovery plans for pacing suppliers; close ownership gaps; reset evidence-based gates; improve change control and forecast integrity.</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 61–90 · Institutionalise</span>
              <h4>Make control repeatable</h4>
              <p>Launch the programme control tower; standardise readiness reviews; embed daily/weekly management routines; create escalation triggers; establish lessons-learned feedback into bids and future programmes.</p>
            </li>
          </ol>
        </ArticleSection>
        <ArticleSection number="09" id="leadership-agenda" title="The leadership agenda: questions that expose the real condition of a programme">
          <ol className="ov-priorities">
            <li>Which assumptions in the original bid have not yet been validated by engineering, suppliers or operations?</li>
            <li>Where is the true pacing constraint—and what evidence confirms that it can support the committed rate?</li>
            <li>Which requirements, interfaces or design changes have the greatest downstream impact on cost, schedule, certification or manufacturability?</li>
            <li>Are our milestone dates supported by an integrated, logic-linked schedule and realistic resource and supplier capacity?</li>
            <li>What critical technologies or processes remain immature, and are they being developed outside the schedule-critical path where appropriate?</li>
            <li>Can we demonstrate that the production system can repeatedly build to the approved configuration and quality standard?</li>
            <li>How complete is the certification and verification evidence, and what are the remaining critical-path gaps?</li>
            <li>What is the programme&apos;s most credible estimate at completion, and what has changed since the last forecast?</li>
            <li>Which risks could materially alter customer delivery or lifecycle value in the next 6–12 months?</li>
            <li>What are we learning across programmes—and how is that learning changing the next bid, design or industrialisation plan?</li>
          </ol>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">CONCLUSION</p>
          <h2>Excellence is the confidence <span>to deliver what was promised</span></h2>
          <p className="ov-conclusion-tail">Aerospace programme excellence is not achieved through tighter reporting alone, nor through a recovery plan assembled after the programme has lost control. It is built much earlier: in the realism of the bid, the maturity of the engineering, the integrity of the baseline, the readiness of suppliers, the discipline of industrialisation and the integration of certification evidence into the development process.</p>
          <p className="ov-conclusion-tail">The strongest programmes do not assume that complexity can be removed. They make complexity visible, manage its dependencies and act before local issues become systemic delays. They connect the customer promise to the engineering solution, the engineering solution to the industrial system, and the industrial system to the capability delivered and sustained in service.</p>
          <p className="ov-conclusion-tail ov-conclusion-strong">That is the real measure of programme excellence: not whether every workstream reports green, but whether the organisation can demonstrate—through evidence—that the programme is becoming more capable of delivering the right outcome, at the right cost, at the right time, and with the reliability the customer expects.</p>
        </section>

        <section className="ov-help" aria-label="Arête Partners">
          <p className="ov-signoff"><strong>Arête Partners</strong></p>
          <p className="ov-tagline">Strategy • Execution • Results</p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>

        <section className="ov-references ov-references--cited" aria-labelledby="references">
          <h2 id="references">References and evidence base</h2>
          <ol>
            <li>U.S. Government Accountability Office (GAO), Weapon Systems Annual Assessment: Requiring Mature Technologies Could Enable Shift to Rapid Delivery, GAO-26-108457, 2 July 2026. <a href="https://www.gao.gov/products/gao-26-108457" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>International Air Transport Association (IATA) and Oliver Wyman, Supply Chain Challenges Could Cost Airlines More than $11 Billion in 2025, 13 October 2025. <a href="https://www.iata.org/en/pressroom/2025-releases/2025-10-13-01/" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Federal Aviation Administration (FAA), How It Works: Aircraft Certification. <a href="https://www.faa.gov/newsroom/how-it-works-aircraft-certification" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>NASA, Systems Engineering Handbook, including lifecycle decision points, technical planning and risk management guidance. <a href="https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>GAO, Weapon Systems Acquisition: Beyond Business as Usual—Using Leading Practices to Curb Waste and Save Billions, GAO-26-109135, 9 June 2026. <a href="https://www.gao.gov/reports/GAO-26-109135/index.html" target="_blank" rel="noreferrer">View source</a>.</li>
          </ol>
          <p><strong>Data note.</strong> The GAO programme statistics cited here relate to US Department of Defense acquisition programmes and should not be interpreted as an industry-wide aerospace average. IATA/Oliver Wyman supply-chain figures relate to commercial aviation. The operating model and KPI architecture in this article are proposed management practices, not externally prescribed standards.</p>
        </section>
      </article>
    </div>
  </div>;
}

function ArticleSection({number,id,title,children}:{number:string;id:string;title:string;children:React.ReactNode}) {
  return <section className="article-section" id={id}><header><span>{number}</span><h2>{title}</h2></header>{children}</section>;
}

type IconProps = SVGProps<SVGSVGElement>;

function ArrowLeft(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="m15 18-6-6 6-6"/><path d="M9 12h12"/></svg>;
}

function ArrowRight(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>;
}

function Clock3(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/></svg>;
}

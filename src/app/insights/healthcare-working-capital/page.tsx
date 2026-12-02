import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "Healthcare Working Capital: The Untapped Opportunity in Inventory, Procurement and Asset Utilisation",
  description: "Releasing cash. Strengthening clinical readiness. Improving the economics of care.",
  alternates: { canonical: "/insights/healthcare-working-capital" },
};

const sections = [
  ["01", "Executive perspective", "executive-perspective"],
  ["02", "Why working capital is a strategic healthcare issue", "strategic-issue"],
  ["03", "The working-capital opportunity: five connected value pools", "value-pools"],
  ["04", "A connected operating model: the Healthcare Working Capital System", "operating-model"],
  ["05", "The Healthcare Working Capital Value Equation", "value-equation"],
  ["06", "A leadership scorecard: measure cash, availability and productivity together", "leadership-scorecard"],
  ["07", "Digital enablement: from retrospective reports to operational intelligence", "digital-enablement"],
  ["08", "The 90-day transformation roadmap", "ninety-day-roadmap"],
  ["09", "A practical case: how Taunton and Somerset NHS Foundation Trust released cash and clinical capacity", "taunton-case"],
  ["10", "A complementary example: improving theatre asset utilisation", "theatre-utilisation"],
  ["11", "Translating the case evidence into a hospital action plan", "action-plan"],
  ["12", "Illustrative opportunity case: how value can accumulate", "illustrative-case"],
  ["13", "Common failure modes—and how leaders can avoid them", "failure-modes"],
  ["14", "The leadership agenda: five questions that matter", "leadership-agenda"],
] as const;

export default function HealthcareWorkingCapitalArticle() {
  return <div className="article-page arete-article ap-article ov-article ov-article--long-title">
    <section className="article-hero">
      <Image src="/assets/insights-healthcare-working-capital-hero.jpg" alt="An hourglass of gold sand filling into stacks of coins, set on a purple ring with procurement, inventory and imaging icons, in a hospital corridor" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">HEALTHCARE OPERATIONS · LEADERSHIP &amp; VALUE CREATION</p>
        <h1>Healthcare Working Capital: <span>The Untapped Opportunity in Inventory, Procurement and Asset Utilisation</span></h1>
        <div className="article-byline"><span><b>Arête Partners</b> | Perspectives</span><i/><span><Clock3/> 24 minute read</span></div>
      </div>
    </section>

    <div className="article-shell">
      <aside className="article-toc">
        <p>IN THIS ARTICLE</p>
        <nav>{sections.map(([number,title,id])=><a key={id} href={`#${id}`}><i>{number}</i><span>{title}</span></a>)}</nav>
      </aside>

      <article className="article-content">
        <section className="article-summary ov-intro" aria-label="Introduction">
          <p className="ov-standfirst">Releasing cash. Strengthening clinical readiness. Improving the economics of care.</p>
          <p>An executive perspective on connecting procurement, inventory, equipment and financial performance.</p>
          <figure className="article-infographic ov-figure">
            <Image src="/assets/insights-healthcare-working-capital-system.jpg" alt="Hospital supply, inventory and equipment flows illustrated as a connected working-capital system" width={1672} height={941} sizes="(max-width: 900px) 100vw, 860px"/>
          </figure>
        </section>

        <ArticleSection number="01" id="executive-perspective" title="Executive perspective">
          <p>Hospitals are capital-intensive organisations that manage an unusually complex combination of products, services, assets and clinical risk. Medicines, implants, surgical consumables, diagnostic reagents, linen, food, engineering spares and high-value medical equipment must all be available at the right place and time. At the same time, hospitals operate under pressure to protect affordability, maintain quality, invest in new capabilities and deliver sustainable margins. The tension is familiar: a hospital can have substantial value sitting in stores, pharmacies, cath labs and equipment rooms, while still experiencing stock-outs, emergency purchases, idle assets and avoidable delays.</p>
          <p>This is the working-capital paradox in healthcare. The issue is rarely simply that the organisation has too much inventory or too many assets. More often, the organisation lacks a connected view of what it owns, what it consumes, what it has committed to buy, what is available for use, what is expiring, and what is underutilised. Procurement may be decentralised across departments; item masters may be inconsistent; clinical demand may not translate into reliable forecasts; purchase decisions may be driven by local urgency rather than enterprise economics; and equipment utilisation may be measured in fragments rather than across its full lifecycle.</p>
          <p>The result is cash trapped in the operating system. It appears as excess and slow-moving stock, duplicated purchases, unproductive equipment, fragmented supplier terms, avoidable expiry, high repair costs, and capital expenditure that could have been deferred or better deployed. These are not isolated finance variances. They are symptoms of operating-model design.</p>
          <p>A mature approach to healthcare working capital therefore goes beyond tighter controls or across-the-board cost reduction. It connects clinical demand, procurement strategy, inventory policy, supplier performance, equipment lifecycle management and financial governance. It releases cash without compromising availability, quality or patient safety. It also improves the reliability of care delivery by ensuring that the right materials and functioning assets are available when clinical teams need them.</p>
          <aside className="ov-question"><strong>The central thesis</strong><p>Working capital in a hospital is the financial expression of operational flow. When demand, supply, inventory and assets are managed as one connected system, cash is released and clinical readiness improves together.</p></aside>
        </ArticleSection>
        <ArticleSection number="02" id="strategic-issue" title="Why working capital is a strategic healthcare issue">
          <p>In many sectors, inventory optimisation is treated as a supply-chain discipline. In healthcare, it is inseparable from clinical operations. A shortage of a routine consumable can disrupt a procedure; an expired implant can create a financial write-off; a missing diagnostic reagent can delay a clinical decision; and an unavailable infusion pump can constrain bed capacity. Conversely, excess stock does not automatically create resilience. It can conceal poor planning, duplicate buffers and weak visibility while tying up funds that could be invested in clinical capability, technology or patient access.</p>
          <p>The World Health Organization&apos;s 2025 guidance on medical-device inventory and maintenance management reinforces this lifecycle perspective. It links needs assessment, procurement, receipt, inventory, training, maintenance and eventual decommissioning. It also highlights that knowing the location and status of equipment supports availability, safety, maintenance planning and avoidance of unnecessary purchases. The implication for hospital leaders is clear: asset and inventory records are not back-office housekeeping; they are part of safe and effective care.</p>
          <p>The same principle applies to medicines and consumables. A 2025 study on redesigning the public-health medicines supply chain in Uttar Pradesh describes the importance of stable essential-medicine lists, centralised procurement, quality control, centralised payment and digital e-tracking. While public-sector supply chains differ from private hospital networks, the design lessons are relevant: clear accountability, standardisation and real-time information improve the ability to match supply with need.</p>
          <p>For private hospital groups, the opportunity is amplified by scale. Multiple facilities may purchase similar categories from overlapping suppliers, negotiate separately, hold inconsistent buffers and use different product codes. Each site may optimise its own local availability while the group as a whole carries avoidable cost. A network-level view can uncover category leverage, standardisation opportunities, inter-hospital stock balancing and better utilisation of expensive equipment.</p>
        </ArticleSection>
        <ArticleSection number="03" id="value-pools" title="The working-capital opportunity: five connected value pools">
          <h3 className="ov-subhead"><span>Value pool 1</span>Procurement fragmentation and the loss of enterprise leverage</h3>
          <p>Procurement fragmentation rarely begins with a deliberate decision to fragment. It develops as hospitals add specialties, clinicians specify products, departments protect their own service continuity and local teams respond to urgent needs. Over time, the same or clinically equivalent products may be sourced under different descriptions, prices, contract terms and service-level arrangements. Spend becomes difficult to aggregate, supplier concentration is not fully understood, and negotiated rates may not be consistently realised at the point of purchase.</p>
          <p>The response is not to centralise every decision indiscriminately. Clinical choice, patient-specific requirements and emergency sourcing must remain protected. The opportunity is to distinguish strategic category decisions from clinical exceptions. Group procurement can own category strategy, supplier qualification, commercial negotiation, contract governance and data standards, while clinicians retain structured input into product selection, equivalence and safety. Local teams can execute within agreed catalogues and approval thresholds.</p>
          <ul className="ov-bullets">
            <li>Create a clean spend cube by category, supplier, facility, department, item and procedure.</li>
            <li>Rationalise item masters and identify clinically equivalent products through multidisciplinary review.</li>
            <li>Consolidate addressable demand and negotiate total-cost-of-ownership terms, not only unit price.</li>
            <li>Track contract compliance, off-contract spend, price variance and supplier service levels.</li>
            <li>Use dual sourcing and contingency arrangements for critical categories where resilience requires it.</li>
          </ul>
          <p>The financial opportunity is not simply a lower purchase price. It includes reduced price dispersion, fewer emergency orders, better payment terms, lower freight and handling costs, reduced duplication and improved supplier reliability.</p>
          <h3 className="ov-subhead"><span>Value pool 2</span>Inventory visibility: from stock accumulation to clinical availability</h3>
          <p>Hospitals often hold inventory at several points: central stores, satellite stores, pharmacies, operating theatres, ICUs, wards, laboratories, cath labs and individual departments. In some environments, the same item may exist in multiple locations with limited visibility of aggregate stock. A central ERP balance can therefore create a false sense of control if transactions are delayed, units of measure differ, consignment stock is not reconciled or departmental cupboards remain outside the formal system.</p>
          <p>A better model begins with a single, trusted view of stock across the network. Each item needs a standard description, unit of measure, category, criticality, storage condition, expiry profile, approved supplier and replenishment logic. Stock movements should be captured close to the point of use, with barcode or RFID support where the economics and workflow justify it. Inventory accuracy is a clinical reliability measure as much as a finance metric.</p>
          <p>The most useful policy is differentiated inventory management. High-value, predictable items should not be managed in the same way as low-cost, high-volume consumables or unpredictable emergency items. ABC analysis identifies financial significance; XYZ analysis considers demand variability; criticality analysis recognises the clinical consequence of unavailability. Combining these lenses allows leaders to set different service levels, review frequencies, safety stocks and replenishment methods.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Differentiated inventory management</caption>
              <thead><tr><th scope="col">Inventory lens</th><th scope="col">What it reveals</th><th scope="col">Management response</th></tr></thead>
              <tbody>
                <tr><th scope="row">ABC</th><td>Annual consumption value and financial concentration</td><td>Tight governance, cycle counts and senior review for A items</td></tr>
                <tr><th scope="row">XYZ</th><td>Demand predictability and variability</td><td>Forecast-led replenishment for X; scenario-based buffers for Z</td></tr>
                <tr><th scope="row">Criticality</th><td>Clinical consequence if unavailable</td><td>Protect critical items with defined minimum service levels and contingency plans</td></tr>
                <tr><th scope="row">Expiry / shelf life</th><td>Risk of deterioration, obsolescence or expiry</td><td>FEFO rotation, expiry alerts, redistribution and supplier return terms</td></tr>
                <tr><th scope="row">Location / ownership</th><td>Where stock sits and who is accountable</td><td>Location-level visibility, issue discipline and periodic reconciliation</td></tr>
              </tbody>
            </table>
          </div>
          <p>A crucial distinction is between inventory reduction and inventory optimisation. Reducing stock indiscriminately can increase stock-outs, emergency buying and clinical disruption. Optimisation seeks the lowest responsible level of working capital consistent with clinical risk, supplier lead times and service continuity.</p>
          <h3 className="ov-subhead"><span>Value pool 3</span>Expiry, obsolescence and avoidable write-offs</h3>
          <p>Expiry is often treated as a periodic stores problem, surfaced during an annual stock count or a finance review. By then, the options may be limited. A more proactive approach treats shelf life as a managed attribute from the moment an item is ordered. Purchase quantities, minimum order values, batch sizes, shelf-life guarantees, demand variability and consumption rates should be considered together.</p>
          <p>First-expiry-first-out (FEFO) must be operationally embedded, not merely stated in a procedure. Near-expiry alerts should trigger action at multiple thresholds, allowing transfer to another facility, return to supplier where contractually possible, controlled use where clinically appropriate, or purchase cancellation for replenishment orders not yet dispatched. For implants, reagents and specialty products, the process should include clinical owners because substitution and usage decisions cannot be made by stores teams alone.</p>
          <p>The leadership question is not only &apos;How much expired stock did we write off?&apos; It is &apos;How much stock is at risk of expiry today, what is the projected exposure in the next 30, 60 and 90 days, and who owns the recovery action?&apos;</p>
          <h3 className="ov-subhead"><span>Value pool 4</span>Asset utilisation: unlocking value from equipment already purchased</h3>
          <p>High-value medical equipment is often managed as a capital asset after commissioning, while its utilisation is managed locally by the department that operates it. This creates a gap between asset ownership and asset productivity. MRI and CT scanners, cath labs, endoscopy suites, operating theatres, dialysis equipment, ultrasound systems and laboratory analysers can be underused for reasons that have little to do with clinical demand: scheduling constraints, staffing gaps, maintenance downtime, referral leakage, uneven demand by time of day, consumable availability or slow patient preparation.</p>
          <p>A credible utilisation programme starts with a common asset register and a reliable definition of productive capacity. Leaders should distinguish installed capacity, staffed capacity, technically available capacity and actual productive use. A scanner may be technically available for 14 hours but staffed for 9; a theatre may be scheduled for 10 hours but lose time to late starts, turnover delays or cancellations. A single utilisation percentage can hide these causes.</p>
          <p>WHO&apos;s medical-device management guidance supports lifecycle visibility: equipment should be traceable by unique identity, location, operating status, maintenance history and service provider. This enables not only preventive maintenance and compliance, but also better capital planning, spare-parts decisions and the avoidance of unnecessary purchases.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Asset performance dimensions</caption>
              <thead><tr><th scope="col">Asset performance dimension</th><th scope="col">Useful measure</th><th scope="col">Questions to investigate</th></tr></thead>
              <tbody>
                <tr><th scope="row">Capacity</th><td>Available hours / staffed hours / planned hours</td><td>Is capacity defined consistently and realistically?</td></tr>
                <tr><th scope="row">Utilisation</th><td>Productive clinical hours ÷ available staffed hours</td><td>Is demand being routed to the right asset and time slot?</td></tr>
                <tr><th scope="row">Availability</th><td>Uptime; downtime by cause</td><td>Are maintenance, spares or vendor response constraining service?</td></tr>
                <tr><th scope="row">Throughput</th><td>Cases or scans per operating hour</td><td>Are preparation, turnaround and scheduling limiting throughput?</td></tr>
                <tr><th scope="row">Economics</th><td>Cost per procedure; contribution per hour</td><td>Is the asset generating the expected clinical and financial value?</td></tr>
                <tr><th scope="row">Lifecycle</th><td>Age, maintenance cost, service contract, replacement risk</td><td>Repair, refurbish, redeploy, share or replace?</td></tr>
              </tbody>
            </table>
          </div>
          <p>The objective is not to maximise utilisation at any cost. Equipment must remain available for urgent cases, maintenance and clinical variation. The aim is to understand the true capacity envelope and remove avoidable idle time while protecting access and quality.</p>
          <h3 className="ov-subhead"><span>Value pool 5</span>Supplier terms, payables and cash discipline</h3>
          <p>Working capital is shaped by more than stock. Payment terms, invoice accuracy, goods-receipt discipline, consignment arrangements, rebates, returns, vendor-managed inventory and service-level commitments all influence cash conversion and supply resilience. Hospitals can lose value when purchase orders, goods receipts and invoices do not match; when invoices are processed late and early-payment discounts are missed; or when payment timing is managed without considering supplier criticality.</p>
          <p>A strategic payables model segments suppliers by clinical criticality, substitutability, market concentration, quality performance and financial resilience. It seeks to use negotiated terms responsibly, pay accurately and on time, and avoid creating fragility in critical supply relationships. For selected high-value or high-variability items, consignment or vendor-managed inventory may reduce on-site stock exposure, but only where ownership, replenishment, expiry, traceability and emergency access are contractually clear.</p>
          <p>The right measure is not simply days payable outstanding. It is the quality and sustainability of the cash relationship: terms achieved versus terms contracted, invoice match rates, dispute cycle time, discount capture, supplier fill rates and the frequency of emergency exceptions.</p>
        </ArticleSection>
        <ArticleSection number="04" id="operating-model" title="A connected operating model: the Healthcare Working Capital System">
          <p>These five value pools should not be run as independent improvement projects. They are connected by one operating system that links clinical demand to supply, supply to inventory, inventory to use, and use to financial outcomes. The proposed Healthcare Working Capital System has six mutually reinforcing components.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The Healthcare Working Capital System</caption>
              <thead><tr><th scope="col">System component</th><th scope="col">Core design</th><th scope="col">Accountable leadership</th></tr></thead>
              <tbody>
                <tr><th scope="row">Clinical demand intelligence</th><td>Procedure plans, patient volumes, seasonality, case mix, formulary and clinician input translated into demand signals</td><td>Clinical operations + service-line leaders</td></tr>
                <tr><th scope="row">Category and procurement strategy</th><td>Spend segmentation, catalogues, sourcing, contracts, supplier risk and total-cost analysis</td><td>Chief procurement / supply chain</td></tr>
                <tr><th scope="row">Inventory control tower</th><td>Network stock visibility, replenishment rules, expiry exposure, transfers and exception management</td><td>Supply chain + pharmacy + stores</td></tr>
                <tr><th scope="row">Asset lifecycle management</th><td>Asset register, utilisation, uptime, maintenance, service contracts and capital decisions</td><td>COO + biomedical engineering + clinical departments</td></tr>
                <tr><th scope="row">Finance and working-capital governance</th><td>Cash release, inventory valuation, payables, savings validation and investment decisions</td><td>CFO + finance business partners</td></tr>
                <tr><th scope="row">Data, systems and accountability</th><td>Master data, ERP integration, barcode/RFID, dashboards, role clarity and review cadence</td><td>CIO / digital + process owners</td></tr>
              </tbody>
            </table>
          </div>
          <p>The operating model requires explicit decision rights. Clinical teams define safety and suitability requirements; procurement owns category strategy and commercial discipline; stores and pharmacy teams own physical control and replenishment execution; biomedical engineering owns technical availability and maintenance governance; finance validates the cash and cost impact; and the COO sponsors cross-functional trade-offs. Without this shared accountability, each function can optimise its own metric while the enterprise outcome deteriorates.</p>
        </ArticleSection>
        <ArticleSection number="05" id="value-equation" title="The Healthcare Working Capital Value Equation">
          <aside className="ov-question"><strong>Value equation</strong><p>Cash released from inventory + avoided write-offs + procurement savings + improved asset productivity + lower emergency and maintenance costs − implementation and resilience costs = sustainable working-capital value.</p></aside>
          <p>This equation deliberately separates cash release from recurring savings. Reducing average inventory releases cash once; it does not automatically create an equivalent recurring profit improvement. Avoided expiry, reduced purchase prices, lower emergency freight, better maintenance performance and higher throughput can create recurring economic value. Better asset utilisation may also defer capital expenditure, although the value depends on demand, staffing, operating hours and the feasibility of redeployment.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Value levers and how to calculate them</caption>
              <thead><tr><th scope="col">Value lever</th><th scope="col">Illustrative calculation approach</th><th scope="col">Financial character</th></tr></thead>
              <tbody>
                <tr><th scope="row">Inventory cash release</th><td>Baseline average inventory − sustainable target inventory</td><td>One-time cash release; balance-sheet improvement</td></tr>
                <tr><th scope="row">Expiry / obsolescence avoidance</th><td>Baseline write-offs − post-improvement write-offs</td><td>Recurring cost avoidance</td></tr>
                <tr><th scope="row">Procurement savings</th><td>Comparable volume × validated price / specification improvement</td><td>Recurring savings if sustained</td></tr>
                <tr><th scope="row">Emergency purchase reduction</th><td>Baseline premium and expedite cost − current cost</td><td>Recurring cost avoidance</td></tr>
                <tr><th scope="row">Asset productivity</th><td>Incremental cases × contribution per case, net of variable cost</td><td>Incremental contribution, subject to demand and capacity</td></tr>
                <tr><th scope="row">Capex deferral</th><td>Approved investment deferred or avoided through redeployment / utilisation</td><td>Capital efficiency; not automatically P&amp;L savings</td></tr>
              </tbody>
            </table>
          </div>
          <p>For credibility, every benefit should have a baseline, a defined owner, a calculation method and a finance sign-off. Procurement savings should be adjusted for changes in volume, case mix and specification. Inventory release should be net of any increase in stock held elsewhere in the network. Asset productivity should count only incremental activity that can be staffed, clinically delivered and converted into revenue or access improvement.</p>
        </ArticleSection>
        <ArticleSection number="06" id="leadership-scorecard" title="A leadership scorecard: measure cash, availability and productivity together">
          <p>A working-capital programme can fail if it is measured only through inventory days or purchase-price variance. A balanced scorecard must show whether cash is being released without increasing clinical risk, service disruption or hidden cost.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>A balanced working-capital scorecard</caption>
              <thead><tr><th scope="col">Performance domain</th><th scope="col">Core indicators</th><th scope="col">Interpretation</th></tr></thead>
              <tbody>
                <tr><th scope="row">Inventory health</th><td>Inventory days; inventory turns; stock accuracy; excess and non-moving stock</td><td>Is capital tied up in stock that is not supporting care?</td></tr>
                <tr><th scope="row">Clinical availability</th><td>Critical-item stock-out rate; order fill rate; emergency issue frequency</td><td>Is optimisation preserving service continuity?</td></tr>
                <tr><th scope="row">Expiry and quality</th><td>Near-expiry value; expiry write-offs; damaged / rejected stock</td><td>Are losses visible early enough to act?</td></tr>
                <tr><th scope="row">Procurement</th><td>Contract compliance; price variance; off-contract spend; supplier OTIF</td><td>Are enterprise terms being realised reliably?</td></tr>
                <tr><th scope="row">Payables</th><td>DPO by supplier segment; invoice match rate; disputes; discount capture</td><td>Are cash terms sustainable and accurately executed?</td></tr>
                <tr><th scope="row">Asset productivity</th><td>Utilisation; uptime; downtime by cause; cost per procedure</td><td>Are installed assets producing clinical value?</td></tr>
                <tr><th scope="row">Capital discipline</th><td>Capex deferral; asset redeployment; lifecycle cost; replacement pipeline</td><td>Are investment decisions evidence-led?</td></tr>
              </tbody>
            </table>
          </div>
          <p>Targets should be established from each hospital&apos;s baseline, service mix, acuity, geography, supplier lead times and risk appetite. A single benchmark across all hospitals is unlikely to be meaningful. Critical emergency supplies, rare implants and high-cost low-frequency products need different policies from routine consumables. The purpose of benchmarking is to identify unexplained variation and test what is transferable—not to impose an unsafe uniform number.</p>
        </ArticleSection>
        <ArticleSection number="07" id="digital-enablement" title="Digital enablement: from retrospective reports to operational intelligence">
          <p>Digital tools can improve visibility, but technology alone will not resolve fragmented ownership or weak process design. The foundation is a trusted data model: standard item and supplier masters; unique asset identifiers; consistent units of measure; reliable transaction capture; clear location hierarchies; and links between purchase orders, goods receipts, stock issues, procedures and invoices.</p>
          <p>Once the data foundation is in place, a working-capital control tower can combine ERP, hospital information systems, pharmacy systems, procurement platforms, biomedical maintenance systems and finance data. It should provide a practical view of what needs attention today—not simply a large collection of dashboards.</p>
          <ul className="ov-bullets">
            <li>Demand sensing: combine historical consumption, procedure schedules, occupancy, seasonality and known service-line changes.</li>
            <li>Exception alerts: identify stock below critical thresholds, unusual consumption, near-expiry batches, delayed supplier orders and invoice mismatches.</li>
            <li>Network balancing: identify transferable stock across facilities before initiating a new purchase.</li>
            <li>Asset intelligence: show equipment location, operating status, planned maintenance, downtime and utilisation by time band.</li>
            <li>Predictive insights: flag abnormal consumption, likely stock-outs and maintenance risk, with human review for clinical decisions.</li>
          </ul>
          <p>AI and advanced analytics should be introduced selectively. Forecasting can support replenishment, anomaly detection can identify unusual consumption, and optimisation models can help allocate stock across facilities. However, clinical criticality, product substitution, patient safety and regulatory requirements must remain governed decisions. A model should recommend and explain; accountable professionals should approve exceptions.</p>
        </ArticleSection>
        <ArticleSection number="08" id="ninety-day-roadmap" title="The 90-day transformation roadmap">
          <p>A focused 90-day programme can establish the baseline, identify the highest-value opportunities and demonstrate measurable improvement in selected categories or facilities. It should begin with a small number of high-impact categories and assets rather than attempt a hospital-wide redesign on day one.</p>
          <ol className="ov-stages" aria-label="The 90-day transformation roadmap">
            <li>
              <span className="ov-stages__label">Days 1–15</span>
              <h4>Diagnose</h4>
              <p>Map procure-to-pay and inventory flows; validate item and supplier data; baseline inventory, expiry, stock-outs, price variation and asset utilisation; identify critical categories</p>
              <p><strong>Key outputs:</strong> Fact base, working-capital baseline, risk map and opportunity register</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 16–30</span>
              <h4>Design</h4>
              <p>Segment categories using ABC/XYZ/criticality; define replenishment and safety-stock logic; identify procurement consolidation; establish asset utilisation definitions and decision rights</p>
              <p><strong>Key outputs:</strong> Target operating model, category playbooks, KPI definitions and governance</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 31–60</span>
              <h4>Pilot</h4>
              <p>Pilot selected categories and sites; introduce expiry alerts and cycle counts; renegotiate priority categories; improve scheduling and downtime visibility for selected assets</p>
              <p><strong>Key outputs:</strong> Validated pilot results, issue log, adoption evidence and revised policies</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 61–90</span>
              <h4>Scale</h4>
              <p>Extend proven policies; launch control-tower routines; embed finance validation; establish supplier and asset reviews; build next-wave roadmap</p>
              <p><strong>Key outputs:</strong> Scale plan, benefits ledger, accountable owners and 6–12 month roadmap</p>
            </li>
          </ol>
          <p>The pilot should be chosen for both value and learning. A high-spend consumables category may expose price and catalogue fragmentation; a pharmacy category may reveal expiry and demand-planning issues; a high-value imaging asset may demonstrate how scheduling, staffing and maintenance interact. Each pilot should have a clinical sponsor, an operational owner and a finance partner.</p>
        </ArticleSection>
        <ArticleSection number="09" id="taunton-case" title="A practical case: how Taunton and Somerset NHS Foundation Trust released cash and clinical capacity">
          <p>A useful example of the working-capital opportunity comes from Taunton and Somerset NHS Foundation Trust in the United Kingdom. The trust&apos;s experience is particularly relevant because the problem was not an isolated shortage or a single poor purchasing decision. It was a system-wide issue: stock was being managed manually, duplicated across locations and ordered without sufficiently reliable visibility of what was already available.</p>
          <h3 className="ov-subhead">The challenge: stock everywhere, but limited control</h3>
          <p>The trust&apos;s inventory process relied heavily on clinical staff manually ordering and managing products. There was no reliable electronic inventory system, data quality was weak, and stock was duplicated across multiple storage locations. Overstocking created avoidable waste and occupied space. Product identification and traceability were poor, so when a product recall occurred, locating affected stock could take an average of 48 hours. The process also diverted clinical time away from patient care.</p>
          <p>This is an important distinction: the hospital did not simply have a high inventory balance. It had low confidence in the inventory position. When teams cannot see what is held, where it is held, how quickly it is consumed or whether it is traceable, they tend to protect themselves by ordering more. The result is a cycle of excess stock, duplicated buffers, manual effort and continued uncertainty.</p>
          <h3 className="ov-subhead">The intervention: redesign the flow, not just the stock level</h3>
          <p>The trust began an Inventory Management Improvement Programme in 2014. Rather than impose a blanket stock reduction, it introduced a phased approach, starting in 2016 with high-value and clinically significant areas: head and neck theatres, general theatres, central stores, orthopaedic theatres and day surgery. The inventory solution was integrated with the trust&apos;s existing Oracle product catalogue, and clinical teams were equipped with handheld scanners.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>What changed at Taunton and Somerset</caption>
              <thead><tr><th scope="col">What changed</th><th scope="col">How it worked in practice</th><th scope="col">Why it mattered</th></tr></thead>
              <tbody>
                <tr><th scope="row">One trusted product identity</th><td>Products were identified using standardised GTIN barcodes; hospital locations were mapped to unique location identifiers.</td><td>Reduced ambiguity between supplier, distributor and hospital item codes; improved traceability.</td></tr>
                <tr><th scope="row">Point-of-use capture</th><td>Handheld scanners recorded product movement and consumption, linking stock from shelf to patient.</td><td>Created more accurate, timely consumption data and supported patient-level costing.</td></tr>
                <tr><th scope="row">System-led replenishment</th><td>Around 7,000 consumption lines could be automatically ordered via Oracle to pre-approved levels.</td><td>Reduced manual transactions and replenished from actual usage rather than guesswork.</td></tr>
                <tr><th scope="row">Phased deployment</th><td>The programme began in selected high-value theatres, stores and day surgery, then planned expansion to further clinical areas and wards.</td><td>Focused investment and change effort where value and learning potential were highest.</td></tr>
                <tr><th scope="row">Cross-functional ownership</th><td>Procurement, clinical teams and operational stakeholders worked together on the new processes.</td><td>Made inventory control part of clinical operations rather than an administrative task left to nurses.</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="ov-subhead">The results: cash, availability, traceability and time</h3>
          <p>The GS1 Healthcare Reference Book 2019–2020 case study reported that the first implementation phase generated more than £426,000 in one-off savings. Across the live sites, the programme ultimately reported a 34% reduction in stock and total project savings of approximately £1 million. The trust also reported that 99.6% of required products were in stock and available to clinicians.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Reported outcomes</caption>
              <thead><tr><th scope="col">Reported outcome</th><th scope="col">What it tells hospital leaders</th></tr></thead>
              <tbody>
                <tr><th scope="row">34% reduction in stock across live sites; approximately £1m total project saving</th><td>A reduction in inventory can release cash when it is supported by reliable consumption data and replenishment controls.</td></tr>
                <tr><th scope="row">More than £426,000 one-off savings in phase one</th><td>Early value can be generated by focusing on high-value departments and removing duplicated or unnecessary stock.</td></tr>
                <tr><th scope="row">99.6% of required products in stock and available</th><td>The aim was not to cut stock indiscriminately; it was to reduce excess while maintaining product availability.</td></tr>
                <tr><th scope="row">More than 30 hours per week of manual stock-control time released</th><td>The programme returned clinical staff time to patient care and reduced administrative burden.</td></tr>
                <tr><th scope="row">Product location time reduced from an average 48 hours to around 2 minutes; a further 30 minutes to quarantine</th><td>Traceability improved the speed and precision of product recalls, with a direct patient-safety dimension.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The GS1 case study reports that manual stock-control time fell by 90% in head and neck theatres, 81% in orthopaedic theatres, 86% in general theatres and 98% in day surgery. Across the implemented areas, this represented more than 30 hours per week released from manual stock control, with a reported saving of £36,000. Product recall response also improved: staff could locate an affected product within two minutes, followed by a further 30 minutes to quarantine it, compared with an average of 48 hours to locate products under the previous process. These are operational outcomes as well as cost and productivity outcomes.</p>
          <h3 className="ov-subhead">What hospital leaders should take from this case</h3>
          <ul className="ov-bullets">
            <li>Start with visibility before setting reduction targets. The trust first improved the accuracy of product, location and consumption information.</li>
            <li>Make the point of use the point of data capture. The closer consumption is recorded to the clinical event, the more reliable the replenishment and costing information becomes.</li>
            <li>Automate routine replenishment, but retain clinical controls for exceptions and critical products.</li>
            <li>Pilot in high-value, high-consumption areas, demonstrate the operating benefits, then scale in waves.</li>
            <li>Measure availability and staff time alongside inventory value. A lower stock balance is not success if stock-outs or clinical disruption rise.</li>
          </ul>
          <p>The transferable lesson is that technology was an enabler, not the entire solution. The gains came from combining standard product identification, accurate location data, redesigned replenishment, system integration, phased implementation and clinical engagement. The reported outcomes are from the published GS1 case study and should be understood in that context; they are not a guarantee of the same results in another hospital.</p>
        </ArticleSection>
        <ArticleSection number="10" id="theatre-utilisation" title="A complementary example: improving theatre asset utilisation">
          <p>Working capital is also trapped when expensive clinical assets are available but not used productively. A separate example comes from St Vincent&apos;s Hospital Melbourne, documented by the Victorian Auditor-General&apos;s Office in its 2017 review of public hospital operating theatre efficiency. The hospital formalised definitions and measures, improved the quality of theatre data, developed business-intelligence reporting and shared performance information more widely with clinical teams.</p>
          <p>The VAGO report states that, as a pilot, the project team provided the head of the lowest-performing surgical unit with the team&apos;s utilisation result of 59%. Performance then improved to 73% and 76% in the following months. The report attributes the improvement to data visualisation, feedback, ongoing monitoring and system change. This is a reported improvement in one surgical unit—not a whole-hospital result—and the audit does not quantify a financial saving from this specific pilot.</p>
          <p>The lesson is not that every theatre should be driven to maximum utilisation. Emergency demand, case complexity, staffing, maintenance and the need for operational slack all matter. The lesson is that hospitals should distinguish installed capacity from staffed, available and productive capacity—and use reliable data to address late starts, avoidable idle time, scheduling gaps and downtime before approving additional capital expenditure.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Asset utilisation practices</caption>
              <thead><tr><th scope="col">Asset utilisation practice</th><th scope="col">Practical implication</th></tr></thead>
              <tbody>
                <tr><th scope="row">Agree common definitions</th><td>Measure utilisation consistently across specialties and sites; distinguish staffed hours from theoretical opening hours.</td></tr>
                <tr><th scope="row">Make performance visible</th><td>Provide regular reports to clinical and operational leaders, not just retrospective finance packs.</td></tr>
                <tr><th scope="row">Identify causes, not just percentages</th><td>Analyse late starts, early finishes, turnaround, staffing, patient readiness and maintenance downtime.</td></tr>
                <tr><th scope="row">Create a review rhythm</th><td>Use daily exception review and monthly clinical-operational governance to sustain gains.</td></tr>
                <tr><th scope="row">Link utilisation to capital planning</th><td>Test whether existing assets can meet demand through better scheduling, maintenance and deployment before buying additional capacity.</td></tr>
              </tbody>
            </table>
          </div>
          <p>Together, the two examples illustrate the broader working-capital argument: inventory optimisation releases cash tied up in consumables, while asset utilisation improves the return from capital already invested. Both depend on trusted operational data, clear ownership and routines that connect clinical and financial performance.</p>
        </ArticleSection>
        <ArticleSection number="11" id="action-plan" title="Translating the case evidence into a hospital action plan">
          <p>The two examples should be read as complementary illustrations, not as one combined programme. Taunton and Somerset demonstrates how inventory data, product identification and automated replenishment can reduce stock while maintaining availability. St Vincent&apos;s demonstrates how better theatre data, shared performance information and management follow-through can improve utilisation. The published sources do not establish that St Vincent&apos;s achieved working-capital savings, nor that Taunton&apos;s inventory programme produced the same theatre-utilisation effects.</p>
          <p>A hospital seeking to apply these lessons could sequence the work as follows:</p>
          <ol className="ov-priorities">
            <li>Select one high-value inventory area, such as operating theatres, orthopaedics or pharmacy, and establish a verified baseline for stock value, stock accuracy, availability, expiry, emergency purchases and manual effort.</li>
            <li>Standardise product and location identifiers, then capture consumption at the point of use using barcode scanning or another fit-for-purpose method.</li>
            <li>Connect consumption data to replenishment rules and approved catalogues; retain clinical review for critical products, substitutions and exceptions.</li>
            <li>For one high-value asset group, such as operating theatres or imaging, agree a consistent utilisation definition and separate staffed capacity, available capacity, downtime and productive use.</li>
            <li>Create a regular cross-functional review involving clinical leaders, procurement, stores/pharmacy, biomedical engineering, operations and finance; track cash release separately from recurring savings and productivity gains.</li>
          </ol>
          <p>The reported results from the two organisations should be treated as reference points, not targets to copy. A hospital in India should build its own baseline and business case, taking account of its service mix, clinical risk, supplier lead times, regulatory requirements, technology maturity and workforce model.</p>
        </ArticleSection>
        <ArticleSection number="12" id="illustrative-case" title="Illustrative opportunity case: how value can accumulate">
          <p>Consider a multi-specialty hospital group with several facilities. Its working-capital review identifies duplicated catalogue items, uneven stock policies, near-expiry products, emergency purchases and underused equipment capacity. Rather than applying a blanket percentage reduction, the group builds a category-level opportunity case.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Illustrative opportunity areas</caption>
              <thead><tr><th scope="col">Opportunity area</th><th scope="col">Illustrative intervention</th><th scope="col">Value mechanism</th></tr></thead>
              <tbody>
                <tr><th scope="row">Procurement fragmentation</th><td>Consolidate comparable demand and negotiate a common rate card</td><td>Lower unit-price dispersion and stronger contract compliance</td></tr>
                <tr><th scope="row">Inventory imbalance</th><td>Create network visibility and transfer stock between sites</td><td>Avoid duplicate purchases and reduce excess stock</td></tr>
                <tr><th scope="row">Expiry exposure</th><td>Introduce batch-level alerts, FEFO and redistribution</td><td>Reduce write-offs and prevent avoidable replenishment</td></tr>
                <tr><th scope="row">Emergency buying</th><td>Improve forecast, reorder parameters and supplier service levels</td><td>Reduce premium freight and urgent purchase price premiums</td></tr>
                <tr><th scope="row">Equipment utilisation</th><td>Align operating hours, staffing, scheduling and maintenance</td><td>Increase throughput or defer incremental capital expenditure</td></tr>
              </tbody>
            </table>
          </div>
          <p>The case should quantify cash release separately from recurring savings and incremental contribution. It should also include a resilience test: what happens if demand rises sharply, a supplier fails, a critical device is unavailable or lead times lengthen? A working-capital improvement that cannot withstand plausible disruption is not an improvement; it is simply risk transferred into the clinical system.</p>
        </ArticleSection>
        <ArticleSection number="13" id="failure-modes" title="Common failure modes—and how leaders can avoid them">
          <ol className="ov-priorities">
            <li>Treating inventory reduction as the objective. Replace blunt reduction targets with differentiated service levels based on value, variability and clinical criticality.</li>
            <li>Centralising procurement without clinical partnership. Involve clinicians, pharmacists, infection prevention, biomedical engineering and service-line owners in product and specification decisions.</li>
            <li>Launching dashboards before fixing master data. Standardise item, supplier, location and asset records before relying on analytics.</li>
            <li>Measuring asset utilisation without defining capacity. Separate installed, staffed, technically available and productive hours.</li>
            <li>Ignoring stock held outside central stores. Include satellite stores, theatres, wards, consignment inventory and department-held supplies in the visibility model.</li>
            <li>Counting negotiated savings that do not reach invoices. Track contract compliance, purchase-order pricing, invoice match and realised spend.</li>
            <li>Optimising payables at the expense of supplier resilience. Segment suppliers by criticality and ensure terms support continuity and quality.</li>
            <li>Failing to sustain new routines. Embed daily exception management, weekly operational reviews and monthly executive governance.</li>
          </ol>
        </ArticleSection>
        <ArticleSection number="14" id="leadership-agenda" title="The leadership agenda: five questions that matter">
          <ol className="ov-priorities">
            <li>Do we know where our working capital is trapped—by category, facility, department, supplier and asset?</li>
            <li>Can clinical teams see what is available across the network, and can the organisation act before a stock-out or expiry event occurs?</li>
            <li>Are procurement decisions driven by enterprise category strategy and total cost, while preserving clinical authority over safety and suitability?</li>
            <li>Are our high-value assets producing the clinical capacity and economic contribution expected from the capital invested?</li>
            <li>Do the COO, CFO, clinical leadership and supply-chain leadership jointly own the outcome, with one validated benefits ledger?</li>
          </ol>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">CONCLUSION</p>
          <h2>Working capital is <span>a care-delivery capability</span></h2>
          <p className="ov-conclusion-tail">Healthcare working capital is often approached as a financial clean-up exercise: reduce stock, renegotiate suppliers, delay purchases and tighten approvals. That approach may release cash in the short term, but it rarely addresses the operating conditions that created the problem. It can also create new risks if buffers are cut without understanding clinical criticality, demand variability and supplier reliability.</p>
          <p className="ov-conclusion-tail">The more durable opportunity is to redesign the system through which hospitals anticipate demand, source products, manage inventory, deploy assets and govern cash. Procurement becomes a strategic category capability. Inventory becomes visible, differentiated and clinically risk-based. Expiry becomes a forward-looking exception rather than a retrospective write-off. Equipment becomes a managed lifecycle investment rather than a static asset register. Finance becomes an active partner in operational decisions.</p>
          <p className="ov-conclusion-tail">For hospital groups, this is a significant but often underexploited value pool. It can release cash for growth, improve margins, reduce avoidable waste and strengthen resilience. Most importantly, it can improve the availability of the medicines, materials and equipment that clinical teams depend on. The ultimate test is not how much stock has been removed or how much purchasing cost has been negotiated. It is whether the hospital can deliver reliable care with less trapped capital and better use of the resources it already has.</p>
          <blockquote className="ov-conclusion-quote"><p><strong>The executive takeaway.</strong> The best working-capital programme does not ask the hospital to hold less at any cost. It helps the hospital know what it needs, where it needs it, when it needs it—and how to use every rupee of inventory and every clinical asset more productively.</p></blockquote>
        </section>

        <section className="ov-help" aria-label="Arête Partners">
          <p className="ov-signoff"><strong>Arête Partners</strong></p>
          <p className="ov-tagline">Strategy • Execution • Results</p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>

        <section className="ov-references" aria-labelledby="references">
          <h2 id="references">References and further reading</h2>
          <ol>
            <li>GS1 Healthcare (2019–2020). GS1 Healthcare Reference Book, &quot;Realising more than £1m of savings through an effective inventory management improvement programme,&quot; Taunton and Somerset NHS Foundation Trust, pp. 61–63. <a href="https://www.gs1.at/sites/default/files/2020-05/Broschuere-GS1-Healthcare-Reference-Book-2019-2020.pdf" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Victorian Auditor-General&apos;s Office (2017). Victorian Public Hospital Operating Theatre Efficiency — including the St Vincent&apos;s Hospital Melbourne theatre utilisation improvement example. <a href="https://www.audit.vic.gov.au/report/victorian-public-hospital-operating-theatre-efficiency" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>World Health Organization (2025). Inventory and maintenance management information system for medical devices. WHO. <a href="https://www.who.int/publications/i/item/9789240111257" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>World Health Organization (2011). Introduction to medical equipment inventory management. WHO Medical Device Technical Series. <a href="https://www.who.int/publications-detail-redirect/9789241501392" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>International Telecommunication Union (2025). Recommendation ITU-T F.780.7: Technical requirements of medical equipment management platforms for digital hospitals. <a href="https://www.itu.int/epublications/en/publication/itu-t-f-780-7-2025-08-technical-requirements-of-medical-equipment-management-platforms-for-digital-hospitals/en" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Assessment of IT-enabled Supply Chain Management of Medicines (2025). National Health Systems Resource Centre, India. <a href="https://www.nhsrcindia.org/sites/default/files/2025-08/Assessment%20of%20IT-enabled%20Supply%20Chain%20Management%20of%20Medicines.pdf" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Lessons learned from redesigning public health medicines supply chain model in Uttar Pradesh, India (2025). Frontiers in Public Health. <a href="https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2025.1588227/full" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Key performance indicators of hospital supply chain: a systematic review (2024). PubMed Central. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11654143/" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Indraprastha Medical Corporation Limited. Annual Report 2024–25. Illustrative public disclosure of hospital operating and financial ratios. <a href="https://www.apollohospitals.com/sites/default/files/2025-09/imcl-annual-report-2024-25.pdf" target="_blank" rel="noreferrer">View source</a>.</li>
          </ol>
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

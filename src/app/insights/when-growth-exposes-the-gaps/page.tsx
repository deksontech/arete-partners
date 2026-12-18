import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "When Growth Exposes the Gaps",
  description: "The Organisational Coherence Gap: why complexity can outpace capability\u2014and how leaders can build organisations that scale with confidence.",
  alternates: { canonical: "/insights/when-growth-exposes-the-gaps" },
};

const sections = [
  ["01", "Executive summary", "executive-summary"],
  ["02", "The growth paradox: when success makes the business harder to run", "the-growth-paradox-when-success-makes-the-busine"],
  ["03", "The founder&apos;s moment: when everything appears to be broken", "the-founder-s-moment-when-everything-appears-to"],
  ["04", "Defining the Organisational Coherence Gap", "defining-the-organisational-coherence-gap"],
  ["05", "Why weaknesses remain invisible: the organisation compensates", "why-weaknesses-remain-invisible-the-organisation"],
  ["06", "The hidden cost of growth: the complexity tax", "the-hidden-cost-of-growth-the-complexity-tax"],
  ["07", "The real problem: broken connections, not just broken processes", "the-real-problem-broken-connections-not-just-bro"],
  ["08", "The Enterprise Coherence Architecture", "the-enterprise-coherence-architecture"],
  ["09", "The behavioural operating system: Think, Feel, Act", "the-behavioural-operating-system-think-feel-act"],
  ["10", "The maturity question: are we ready for the next level of complexity?", "the-maturity-question-are-we-ready-for-the-next"],
  ["11", "From assessment to transformation: a sequenced operating model", "from-assessment-to-transformation-a-sequenced-op"],
  ["12", "What leaders should measure: from functional KPIs to coherence outcomes", "what-leaders-should-measure-from-functional-kpis"],
  ["13", "Leadership implications: the work changes as the organisation grows", "leadership-implications-the-work-changes-as-the"],
  ["14", "From management concept to research agenda", "from-management-concept-to-research-agenda"],
  ["A", "The Organisational Coherence Check", "the-organisational-coherence-check"],
] as const;

export default function WhenGrowthExposesTheGapsArticle() {
  return <div className="article-page arete-article ap-article ov-article">
    <section className="article-hero">
      <Image src="/assets/insights-growth-gaps-hero.jpg" alt="A glowing bridge spanning a gap between two cliffs at sunrise, linking rising stone columns to a modern office building" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">CROSS-SECTOR STRATEGY</p>
        <h1>When Growth <span>Exposes the Gaps</span></h1>
        <div className="article-byline"><span><b>Arête Partners</b> | Executive Thought Leadership | 2026</span><i/><span><Clock3/> 27 minute read</span></div>
      </div>
    </section>

    <div className="article-shell">
      <aside className="article-toc">
        <p>IN THIS ARTICLE</p>
        <nav>{sections.map(([number,title,id])=><a key={id} href={`#${id}`}><i>{number}</i><span>{title}</span></a>)}</nav>
      </aside>

      <article className="article-content">
        <section className="article-summary ov-intro" aria-label="Introduction">
          <p className="ov-standfirst"><strong>The Organisational Coherence Gap</strong></p>
          <p className="ov-subtitle"><em>Why complexity can outpace capability—and how leaders can build organisations that scale with confidence.</em></p>
          <aside className="ov-question"><strong>The central thesis</strong><p>Growth does not automatically create organisational instability. It reveals whether the organisation has developed the capabilities and connections required to absorb the next level of complexity. When complexity grows faster than the system&apos;s ability to align, coordinate, respond and learn, growth begins to expose weaknesses that were previously hidden by proximity, experience and individual heroics.</p></aside>
        </section>

        <ArticleSection number="01" id="executive-summary" title="Executive summary">
          <p>Growth is usually celebrated as proof that an organisation is becoming stronger. Revenue rises, new customers arrive, products multiply, teams expand, suppliers are added and new markets open. Yet the operating system that made the business successful at one scale may not be capable of coordinating it at the next.</p>
          <p>More customers create more demand variation. More products create more interfaces. More suppliers create more dependencies. More people create more coordination. More technology creates more information to interpret. The result is not simply a larger organisation. It is a more complex system—and complexity changes the work of management.</p>
          <p>This article develops the Organisational Coherence Gap as a practical management lens for understanding what happens when the complexity a business must coordinate grows faster than its readiness to do so. The symptoms often appear in separate functions: sales struggles to translate customer requirements; planning constantly revises schedules; procurement faces supplier variability; operations experiences stoppages; quality sees rework and escapes; finance sees revenue growing faster than margin; HR sees dependence on a few experienced people; and technology teams see more data but little improvement in decision speed.</p>
          <p>The deeper problem may not be that every function is broken. It may be that the connections between functions are no longer strong enough to carry the growing volume, variety, velocity and interdependence of work. Local teams compensate through manual workarounds, overtime, escalation and personal intervention. These acts of recovery preserve output in the short term but conceal the cost of a system that is becoming increasingly dependent on heroics.</p>
          <p>The proposed response is an Enterprise Coherence Architecture built around five mutually reinforcing capabilities: Sense, Align, Flow, Respond and Learn. A behavioural operating system—Think, Feel, Act—makes the architecture real in daily work. The Lean Maturity Model then provides a way to diagnose and sequence capability development, rather than becoming another checklist or standalone assessment.</p>
          <p>The article strengthens the original working paper with an evidence base, an economic model of the growth-related complexity tax, original diagnostic exhibits, a cross-functional coherence map, a leadership scorecard and a sequenced transformation agenda. The proposed Organisational Coherence Gap and Enterprise Coherence Architecture are explicitly identified as original management constructs requiring further empirical validation—not as established academic theories.</p>
          <aside className="ov-question"><strong>The question for leadership</strong><p>The question is not whether the organisation can grow. It is whether it can absorb the complexity that growth creates without losing flow, trust and economic value.</p></aside>
        </ArticleSection>
        <ArticleSection number="02" id="the-growth-paradox-when-success-makes-the-busine" title="The growth paradox: when success makes the business harder to run">
          <p>In the early stages of a business, informal coordination is often a source of speed. Founders know customers personally. A production manager can walk across the shop floor and resolve a problem. A planner can call a supplier directly. Experienced employees carry process knowledge in their heads. Decisions are made quickly because the number of people, products, hand-offs and exceptions is limited.</p>
          <p>As the business expands, those same mechanisms become bottlenecks. The founder can no longer know every customer. The production manager cannot personally coordinate every constraint. The planner is managing too many dependencies. New managers bring different routines and interpretations. More formal systems are introduced, but the information they produce may not be connected to the decisions that matter.</p>
          <p>The organisation often responds by adding capacity, controls, reporting and meetings. These may be necessary, but they do not automatically solve the underlying coordination problem. If interfaces remain unclear, more structure can create more hand-offs; if decision rights remain ambiguous, more reporting can slow decisions; if measures are disconnected, local targets can pull functions in different directions.</p>
          <p>Research on organisational design has long argued that the appropriate structure depends on the complexity and turbulence of the environment. Siggelkow and Rivkin&apos;s work, for example, explores how organisational designs face different demands in turbulent and complex environments, including the need to balance speed and search [1]. The practical implication is that a structure that works at one stage of growth may become misaligned as the task environment changes.</p>
          <p><strong>Exhibit 1. The growth transition</strong></p>
          <p><em>An original synthesis of the operating shifts described in the working paper.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The growth paradox: when success makes the business harder to run</caption>
              <thead><tr><th scope="col">Stage</th><th scope="col">What changes</th><th scope="col">Typical response</th><th scope="col">Emerging risk</th></tr></thead>
              <tbody>
                <tr><th scope="row">1. Founder-led growth</th><td>Low volume; high tacit knowledge; informal coordination</td><td>Personal intervention</td><td>Knowledge and decisions concentrated in a few people</td></tr>
                <tr><th scope="row">2. Expansion</th><td>More customers, products, people and suppliers</td><td>Add capacity and systems</td><td>Interfaces multiply faster than standards</td></tr>
                <tr><th scope="row">3. Strain</th><td>Exceptions and dependencies increase</td><td>Escalation and firefighting</td><td>Management attention becomes a scarce resource</td></tr>
                <tr><th scope="row">4. Fragmentation</th><td>Functions optimise locally; end-to-end flow deteriorates</td><td>More controls, meetings and KPIs</td><td>Local performance masks system performance</td></tr>
                <tr><th scope="row">5. Coherence challenge</th><td>The system cannot absorb complexity consistently</td><td>Redesign capabilities and connections</td><td>Growth consumes more effort than it creates leverage</td></tr>
              </tbody>
            </table>
          </div>
          <p>The distinctive leadership question is therefore not simply, &quot;How do we grow?&quot; It is: &quot;What must become different in the organisation for the next level of growth to remain economically and operationally healthy?&quot;</p>
        </ArticleSection>
        <ArticleSection number="03" id="the-founder-s-moment-when-everything-appears-to" title="The founder&apos;s moment: when everything appears to be broken">
          <p>Consider a mid-sized manufacturer that has doubled its order book over three years. It has added production lines, expanded its supplier base, hired new managers and invested in enterprise systems. On paper, the business is stronger. Yet the founder hears a different story from every function.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The founder&apos;s moment: when everything appears to be broken</caption>
              <thead><tr><th scope="col">Function</th><th scope="col">What the leader hears</th><th scope="col">What may be happening at the interface</th></tr></thead>
              <tbody>
                <tr><th scope="row">Sales</th><td>Operations cannot respond to changing customer requirements.</td><td>Customer signals are not translated into executable product, capacity and service decisions.</td></tr>
                <tr><th scope="row">Planning</th><td>Demand is unstable and priorities keep changing.</td><td>Forecast, order, capacity and supplier assumptions are not reconciled through a shared planning rhythm.</td></tr>
                <tr><th scope="row">Procurement</th><td>Suppliers are struggling to meet new requirements.</td><td>Supplier capability and risk are not connected early enough to engineering and production changes.</td></tr>
                <tr><th scope="row">Production</th><td>Material availability and schedule changes are driving stoppages.</td><td>Upstream decisions create downstream variation that the plant must absorb.</td></tr>
                <tr><th scope="row">Quality</th><td>Defects and rework are increasing.</td><td>Process changes, incoming variation and feedback are not being managed as one closed loop.</td></tr>
                <tr><th scope="row">Finance</th><td>Revenue is rising faster than profit.</td><td>The cost of exceptions, expediting, inventory, rework and coordination is not visible in the growth story.</td></tr>
                <tr><th scope="row">People</th><td>The organisation depends on a few experienced employees.</td><td>Critical knowledge, judgement and recovery capability have not been institutionalised.</td></tr>
                <tr><th scope="row">Technology</th><td>The business has more data, but decisions remain slow.</td><td>Information is fragmented, poorly owned or disconnected from decision rights.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The founder sees eight broken processes. A systems view suggests a different possibility: the processes may each be functioning locally, while the connections between them have deteriorated. Customer requirements are not reaching design and operations in a usable form; planning changes are not being translated into supplier commitments; supplier variation is reaching production late; quality learning is not changing standards; and operational signals are not influencing commercial or investment decisions.</p>
          <aside className="ov-question"><strong>The diagnostic distinction</strong><p>If the diagnosis is eight broken functions, the response will be eight improvement programmes. If the diagnosis is one disconnected system, the response is to repair the mechanisms through which signals, decisions, work and learning move across the value chain.</p></aside>
          <p>The example is an illustrative composite, not a reported company case. Its purpose is to show how apparently unrelated symptoms can be generated by a common pattern of weak interfaces.</p>
        </ArticleSection>
        <ArticleSection number="04" id="defining-the-organisational-coherence-gap" title="Defining the Organisational Coherence Gap">
          <p>We propose the Organisational Coherence Gap as the distance between the complexity a business must coordinate and its ability to coordinate that complexity consistently. It is not a measure of organisational size. Nor is it a synonym for bureaucracy, culture or process maturity. It is a way to examine whether the organisation&apos;s capabilities and connections are developing at the pace required by its changing operating environment.</p>
          <p>The business creates a complexity load through volume, variety, velocity and interdependence. To absorb that load, it needs organisational readiness: capability, connectivity, discipline and learning. The gap widens when complexity increases but the mechanisms for coordination do not keep pace.</p>
          <p><strong>Exhibit 2. Complexity load versus organisational readiness</strong></p>
          <p><em>Conceptual diagnostic model. The dimensions are proposed for assessment; they are not a validated mathematical scale.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Defining the Organisational Coherence Gap</caption>
              <thead><tr><th scope="col">Complexity load created by growth</th><th scope="col">Organisational readiness required</th></tr></thead>
              <tbody>
                <tr><th scope="row">VOLUME — more orders, transactions, assets, locations and people</th><td>CAPABILITY — skills, process standards, capacity planning and problem-solving</td></tr>
                <tr><th scope="row">VARIETY — more products, customers, channels, variants and exceptions</th><td>CONNECTIVITY — usable information, common definitions and cross-functional integration</td></tr>
                <tr><th scope="row">VELOCITY — faster demand shifts, shorter response windows and more frequent change</th><td>DISCIPLINE — management routines, governance, escalation and decision rights</td></tr>
                <tr><th scope="row">INTERDEPENDENCE — more suppliers, functions, technologies, hand-offs and dependencies</th><td>LEARNING — feedback, knowledge reuse, adaptation and prevention of recurrence</td></tr>
              </tbody>
            </table>
          </div>
          <aside className="ov-question"><strong>The conceptual proposition</strong><p>When Complexity Load grows faster than Organisational Readiness, growth is more likely to generate instability, coordination cost and value leakage. This is a diagnostic proposition—not a mathematical law or an empirically validated threshold.</p></aside>
          <p>The model directs attention away from size alone. Two organisations with similar revenue, headcount or product breadth may experience very different levels of strain because their coordination capabilities, decision rights, management routines and learning systems differ.</p>
          <p>The research evidence supports the importance of management quality and coherent practice, while not directly validating this proposed construct. Bloom and colleagues analysed structured management practices across approximately 35,000 US manufacturing plants and reported wide variation in management practices, including substantial variation within firms. Their analysis found that management practices accounted for more than one-fifth of measured productivity variation in their sample [2]. This is evidence that management practices matter; it is not proof of the Organisational Coherence Gap as defined here.</p>
          <p>Similarly, Shah and Ward found that interrelated bundles of lean practices—covering just-in-time, quality management, preventive maintenance and human resource management—were associated with operational performance in their manufacturing sample [3]. The implication is not that a specific bundle guarantees a result in every setting, but that practices can reinforce one another when designed as a system.</p>
        </ArticleSection>
        <ArticleSection number="05" id="why-weaknesses-remain-invisible-the-organisation" title="Why weaknesses remain invisible: the organisation compensates">
          <p>The most consequential weaknesses are often not dramatic. They are compensated for. A skilled planner manually reconciles conflicting schedules. A senior engineer knows which supplier to call when a specification changes. An operator recognises a machine abnormality before it becomes a breakdown. A quality manager personally follows an issue to closure. A founder intervenes when a customer escalates.</p>
          <p>These actions are valuable. They reflect experience, commitment and practical judgement. But when the organisation relies on them as its primary coordination mechanism, individual competence can conceal structural fragility. The work gets done, but only because people repeatedly bridge gaps that the system has not closed.</p>
          <p><strong>Exhibit 3. From hidden weakness to systemic instability</strong></p>
          <p><em>How local recovery can become enterprise-wide performance leakage.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Why weaknesses remain invisible: the organisation compensates</caption>
              <thead><tr><th scope="col">Level</th><th scope="col">What happens</th><th scope="col">Typical compensation</th><th scope="col">What changes as complexity rises</th></tr></thead>
              <tbody>
                <tr><th scope="row">Local weakness</th><td>One machine, order or supplier issue occurs.</td><td>An experienced employee recovers it.</td><td>The workaround is not documented or prevented.</td></tr>
                <tr><th scope="row">More scale</th><td>Several lines, products or customers depend on the same flow.</td><td>Managers coordinate through calls and personal networks.</td><td>More people must be involved in each exception.</td></tr>
                <tr><th scope="row">More interdependence</th><td>A disruption affects materials, schedules, quality and downstream work.</td><td>Expediting, overtime and manual reconciliation increase.</td><td>The original issue propagates across functions.</td></tr>
                <tr><th scope="row">Systemic overload</th><td>Exceptions become recurring and cross-functional.</td><td>Senior leaders intervene; teams work around unstable processes.</td><td>Management attention is diverted from growth and improvement.</td></tr>
                <tr><th scope="row">Economic effect</th><td>Recovery becomes part of normal operations.</td><td>Higher buffers, rework, premium freight and excess effort.</td><td>Cost-to-serve rises; margin and trust are pressured.</td></tr>
              </tbody>
            </table>
          </div>
          <p>A practical warning sign is not simply that people are busy. It is that experienced people are repeatedly required to perform the same acts of recovery. When the same supplier issue, schedule conflict, quality escape or customer escalation returns, the organisation may be resolving the event without changing the conditions that produce it.</p>
          <p>Amy Edmondson&apos;s study of 51 work teams in a manufacturing company found that team psychological safety was associated with learning behaviour, and that learning behaviour mediated the relationship with team performance [4]. This provides a useful evidence base for the behavioural dimension: people must be able to surface problems and learn from them. It does not mean that psychological safety alone creates coherence; it must sit alongside standards, capability, accountability and management routines.</p>
        </ArticleSection>
        <ArticleSection number="06" id="the-hidden-cost-of-growth-the-complexity-tax" title="The hidden cost of growth: the complexity tax">
          <p>A business can report higher revenue while simultaneously accumulating what this article calls a complexity tax: the additional economic burden created when growth generates more coordination, variation, waiting, rework, expediting and recovery than the operating system can absorb.</p>
          <p>The tax is rarely captured in one line of the P&amp;L. It is distributed across overtime, premium freight, excess inventory, work in progress, scrap, rework, lost capacity, delayed launches, customer concessions, management time and working-capital requirements. Some costs appear as direct expense; others appear as lost throughput, delayed cash conversion or foregone growth.</p>
          <p><strong>Exhibit 4. The profit leakage chain</strong></p>
          <p><em>Original causal exhibit linking growth, complexity and economic outcomes.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The hidden cost of growth: the complexity tax</caption>
              <thead><tr><th scope="col">Causal step</th><th scope="col">Mechanism</th><th scope="col">Potential observable evidence</th></tr></thead>
              <tbody>
                <tr><th scope="row">Growth</th><td>More orders, products, customers, sites and capacity.</td><td>Revenue growth; new SKUs; additional suppliers and locations.</td></tr>
                <tr><th scope="row">Complexity</th><td>More hand-offs, variation, dependencies and decisions.</td><td>More schedule changes; more interfaces; longer approval paths.</td></tr>
                <tr><th scope="row">Friction</th><td>Waiting, rework, expediting, reconciliation and exceptions.</td><td>Manual workarounds; escalation volume; queue time; repeated meetings.</td></tr>
                <tr><th scope="row">Operational loss</th><td>Downtime, WIP, overtime, scrap, inventory and under-utilisation.</td><td>Higher conversion cost; lower throughput; unstable lead times.</td></tr>
                <tr><th scope="row">Customer impact</th><td>Late delivery, inconsistent quality and slower response.</td><td>Complaints; concessions; reduced repeat business; lost orders.</td></tr>
                <tr><th scope="row">Economic impact</th><td>Higher cost-to-serve, price pressure and margin leakage.</td><td>Gross margin dilution; cash tied up; weaker returns on growth investment.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The relevant financial question is not merely whether revenue has grown. It is whether the economics of the next unit of growth are improving or deteriorating. A coherent organisation should be able to convert additional volume and variety into leverage. A fragmented organisation may find that each additional unit of business requires disproportionate coordination and recovery effort.</p>
          <h3 className="ov-subhead"><span>5.1</span>Make the complexity tax visible</h3>
          <p>A practical analysis begins by selecting one product family, customer segment, geography or value stream and tracing the cost of exceptions from trigger to financial consequence. The purpose is not to assign every inefficiency to complexity. It is to identify where coordination failures are creating avoidable cost.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Make the complexity tax visible</caption>
              <thead><tr><th scope="col">Economic pool</th><th scope="col">Signals to examine</th><th scope="col">Potential financial translation</th></tr></thead>
              <tbody>
                <tr><th scope="row">Service and delivery</th><td>Late orders, schedule changes, premium freight, customer concessions</td><td>Cost-to-serve; revenue at risk; customer retention</td></tr>
                <tr><th scope="row">Quality</th><td>Scrap, rework, repeat defects, containment and warranty</td><td>Cost of poor quality; margin loss; warranty provision</td></tr>
                <tr><th scope="row">Flow and capacity</th><td>Waiting, WIP, bottlenecks, changeovers and unplanned downtime</td><td>Throughput; inventory carrying cost; capacity utilisation</td></tr>
                <tr><th scope="row">Supply and procurement</th><td>Supplier expedites, shortages, excess buffers and obsolescence</td><td>Purchase-price variance plus total landed cost; working capital</td></tr>
                <tr><th scope="row">People and management time</th><td>Overtime, escalation hours, manual reconciliation and key-person dependency</td><td>Labour cost; management capacity; delayed strategic work</td></tr>
                <tr><th scope="row">Technology and information</th><td>Duplicate entry, reconciliation, unused systems and decision latency</td><td>IT run cost; productivity; delayed or poor decisions</td></tr>
              </tbody>
            </table>
          </div>
          <p>Finance should validate the financial bridge. Operational teams identify the mechanism; finance confirms the baseline, attribution, cash or P&amp;L impact and sustainability. This prevents a coherence assessment from becoming a catalogue of unverified savings claims.</p>
        </ArticleSection>
        <ArticleSection number="07" id="the-real-problem-broken-connections-not-just-bro" title="The real problem: broken connections, not just broken processes">
          <p>Organisations often respond to instability by strengthening functions independently. Operations launches a productivity programme. Quality increases inspection. Procurement tightens supplier audits. IT implements a dashboard. HR increases training. Finance adds controls. Each intervention may be sensible, but the enterprise can remain unstable if the interfaces between functions are not deliberately designed.</p>
          <p><strong>Exhibit 5. The cross-functional coherence map</strong></p>
          <p><em>An original interface map showing where value-chain connections must work.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The real problem: broken connections, not just broken processes</caption>
              <thead><tr><th scope="col">Critical interface</th><th scope="col">What coherence requires</th><th scope="col">Typical failure signal</th><th scope="col">Shared outcome</th></tr></thead>
              <tbody>
                <tr><th scope="row">Customer ↔︎ Design</th><td>Customer needs become clear, prioritised and testable requirements.</td><td>Late changes; unclear specifications; repeated clarification.</td><td>Right-first-time product and service definition.</td></tr>
                <tr><th scope="row">Design ↔︎ Operations</th><td>Design decisions reflect manufacturability, serviceability, quality and flow.</td><td>Engineering changes after release; difficult ramp-up.</td><td>Faster, more reliable launch and scale-up.</td></tr>
                <tr><th scope="row">Operations ↔︎ Suppliers</th><td>Supplier capability, demand, quality and risk connect to production realities.</td><td>Shortages; unstable schedules; premium freight.</td><td>Reliable supply and production continuity.</td></tr>
                <tr><th scope="row">Operations ↔︎ Quality</th><td>Quality is built into process design, control and problem-solving.</td><td>End-of-line detection; recurring rework; delayed containment.</td><td>First-time-right performance.</td></tr>
                <tr><th scope="row">People ↔︎ Systems</th><td>Technology is supported by skills, roles, behaviours and decision rights.</td><td>Low adoption; shadow spreadsheets; manual workarounds.</td><td>Useful information translated into action.</td></tr>
                <tr><th scope="row">Performance ↔︎ Strategy</th><td>Operational and customer signals change priorities and resource allocation.</td><td>KPI improvement without margin, service or growth impact.</td><td>Enterprise value creation.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The key shift is from functional excellence to system coherence. A function can achieve its target while making the enterprise worse. Procurement may reduce unit price but increase supplier risk or inventory. Production may maximise utilisation but create excess WIP. Sales may increase bookings without considering product complexity or capacity. Finance may tighten working capital without accounting for service risk. Coherence requires trade-offs to be made against shared enterprise outcomes.</p>
        </ArticleSection>
        <ArticleSection number="08" id="the-enterprise-coherence-architecture" title="The Enterprise Coherence Architecture">
          <p>If the problem is disconnection, the solution cannot be a larger collection of disconnected initiatives. We propose an Enterprise Coherence Architecture with five mutually reinforcing capabilities. Together, they create a closed learning loop that connects the customer and market, strategy, operations, suppliers, systems and people.</p>
          <p><strong>Exhibit 6. The Enterprise Coherence Architecture</strong></p>
          <p><em>Original proposed framework. The five capabilities form a continuous loop, not a one-way project sequence.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The Enterprise Coherence Architecture</caption>
              <thead><tr><th scope="col">Capability</th><th scope="col">Purpose</th><th scope="col">Leadership question</th><th scope="col">Illustrative management mechanisms</th></tr></thead>
              <tbody>
                <tr><th scope="row">SENSE</th><td>Capture signals from customers, markets, suppliers, employees and operations.</td><td>What is changing?</td><td>Customer listening; demand sensing; operational visibility; supplier risk signals; frontline abnormality reporting.</td></tr>
                <tr><th scope="row">ALIGN</th><td>Translate signals into priorities, trade-offs and coordinated intent.</td><td>What does it mean for us?</td><td>Strategy deployment; integrated planning; common priorities; decision rights; cross-functional reviews.</td></tr>
                <tr><th scope="row">FLOW</th><td>Design end-to-end work so value moves with less friction.</td><td>Can value move reliably?</td><td>Value-stream ownership; standard work; constraint management; quality at source; end-to-end process design.</td></tr>
                <tr><th scope="row">RESPOND</th><td>Enable people, processes, technology and governance to act at the right level.</td><td>Can we respond when reality changes?</td><td>Escalation paths; short-interval control; problem-solving; delegated authority; contingency playbooks.</td></tr>
                <tr><th scope="row">LEARN</th><td>Convert outcomes and abnormalities into knowledge, standards and capability.</td><td>Are we stronger because of what happened?</td><td>Root-cause elimination; lessons across sites; standard updates; capability development; benefits reviews.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The architecture is deliberately circular: Sense → Align → Flow → Respond → Learn → Sense. Customer signals should influence priorities. Priorities should shape how work flows. Flow generates operational signals. Responses create outcomes. Outcomes create learning. Learning changes the next cycle of sensing and decision-making.</p>
          <p>This architecture is a proposed synthesis, not a published or validated academic model. Its purpose is to give leaders a practical way to design and assess the connections that make an organisation coherent.</p>
        </ArticleSection>
        <ArticleSection number="09" id="the-behavioural-operating-system-think-feel-act" title="The behavioural operating system: Think, Feel, Act">
          <p>No architecture becomes real through process maps alone. The organisation must change how people interpret and respond to reality. We therefore propose a behavioural layer beneath the Enterprise Coherence Architecture: Think, Feel, Act.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The behavioural operating system: Think, Feel, Act</caption>
              <thead><tr><th scope="col">Behavioural layer</th><th scope="col">Required shift</th><th scope="col">What leaders make possible</th><th scope="col">Observable evidence</th></tr></thead>
              <tbody>
                <tr><th scope="row">THINK</th><td>From symptoms to systems.</td><td>People see value, waste, variation, flow, root causes and interdependencies.</td><td>Problems are framed across process boundaries; teams use facts and test causes.</td></tr>
                <tr><th scope="row">FEEL</th><td>From blame to ownership and learning.</td><td>People experience purpose, respect, psychological safety and accountability.</td><td>Bad news travels early; employees raise concerns; functions solve shared problems.</td></tr>
                <tr><th scope="row">ACT</th><td>From firefighting to disciplined response.</td><td>People surface abnormalities, solve problems, escalate early and standardise learning.</td><td>Response routines work; owners close actions; recurrence declines.</td></tr>
              </tbody>
            </table>
          </div>
          <p>This is not a culture campaign. It is a set of management conditions. People need clear standards, meaningful measures, coaching, problem-solving routines, decision rights and the confidence that surfacing a problem will lead to action rather than blame.</p>
          <p>The distinction matters. Psychological safety is not the absence of performance expectations. It is the condition in which people can take interpersonal risks—such as asking for help, acknowledging an error or challenging a process—while remaining accountable for learning and results. Edmondson&apos;s field study provides empirical support for the association between psychological safety and team learning behaviour [4].</p>
          <aside className="ov-question"><strong>A practical test</strong><p>If employees are expected to identify abnormalities but are punished for exposing them, the organisation is asking for learning while reinforcing concealment.</p></aside>
        </ArticleSection>
        <ArticleSection number="10" id="the-maturity-question-are-we-ready-for-the-next" title="The maturity question: are we ready for the next level of complexity?">
          <p>The Enterprise Coherence Architecture describes what must work together. The next question is diagnostic: where is the organisation most vulnerable, and what should it strengthen first? This is where the Lean Maturity Model becomes useful—not as a checklist, but as a diagnostic and sequencing mechanism.</p>
          <p>The Lean Maturity Model described in the author&apos;s work progresses through five levels: Reactive, Structured, Integrated, Optimized and World Class. Maturity is not simply the presence of individual tools or elements. It emerges when capabilities connect and respond as a system. The 10 groups and 65 elements provide a structured lens for examining organisational capability across the value chain; the coherence question asks whether those capabilities work together.</p>
          <p><strong>Exhibit 7. Scale-readiness diagnostic</strong></p>
          <p><em>Use this as a leadership conversation, not as a statistically validated score. Rate each statement Yes / Partly / No and ask for evidence.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The maturity question: are we ready for the next level of complexity?</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Scale-readiness question</th><th scope="col">Evidence leaders should request</th></tr></thead>
              <tbody>
                <tr><th scope="row">Customer signal</th><td>Do customer requirements reach the functions that must act on them?</td><td>Change lead time; requirement clarification; complaint-to-action closure.</td></tr>
                <tr><th scope="row">End-to-end flow</th><td>Can volume and variety increase without proportional increases in waste and firefighting?</td><td>Lead time; WIP; schedule adherence; exception workload.</td></tr>
                <tr><th scope="row">Supplier ecosystem</th><td>Can suppliers meet the quality, flexibility and resilience requirements of the next stage?</td><td>Supplier OTIF; incoming quality; recovery time; critical-source exposure.</td></tr>
                <tr><th scope="row">People capability</th><td>Do people have the skills, ownership and decision rights required for greater complexity?</td><td>Skills coverage; key-person dependency; escalation and delegation patterns.</td></tr>
                <tr><th scope="row">Management system</th><td>Do performance signals trigger coordinated action rather than reporting alone?</td><td>Review-to-decision time; action closure; cross-functional ownership.</td></tr>
                <tr><th scope="row">Learning</th><td>Does each recurring problem reduce the probability of recurrence?</td><td>Repeat issue rate; standard updates; cross-site learning adoption.</td></tr>
                <tr><th scope="row">Technology</th><td>Do systems amplify disciplined processes and useful decisions?</td><td>Data quality; adoption; manual workarounds; decision latency.</td></tr>
                <tr><th scope="row">Economics</th><td>Are operational improvements linked to customer and financial outcomes?</td><td>Cost-to-serve; margin; working capital; customer retention.</td></tr>
                <tr><th scope="row">Leadership</th><td>Is leadership building a system that performs without constant intervention?</td><td>Founder/leader escalations; management span; decisions delegated with control.</td></tr>
              </tbody>
            </table>
          </div>
          <p>A maturity assessment should not encourage the organisation to improve every dimension at once. The author&apos;s LMM approach emphasises prioritisation: identify the two or three capability connections where improvement is likely to create the greatest systemic effect, then strengthen them through sequenced waves.</p>
        </ArticleSection>
        <ArticleSection number="11" id="from-assessment-to-transformation-a-sequenced-op" title="From assessment to transformation: a sequenced operating model">
          <p>A world-class response should not create another transformation programme that competes with the business. It should create a repeatable operating rhythm through which the organisation strengthens itself. The sequence matters: stabilise before scaling complexity; connect interfaces before adding technology; and institutionalise learning before declaring success.</p>
          <p><strong>Exhibit 8. The six-wave coherence transformation cycle</strong></p>
          <p><em>Original transformation sequence aligned to the source working paper and the Lean Maturity Model logic.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>From assessment to transformation: a sequenced operating model</caption>
              <thead><tr><th scope="col">Wave</th><th scope="col">Leadership action</th><th scope="col">Core work</th><th scope="col">Expected effect</th></tr></thead>
              <tbody>
                <tr><th scope="row">1. SEE</th><td>Diagnose the system using customer, operational, financial and people evidence.</td><td>Map value streams; trace exceptions; identify hidden workarounds; establish baselines.</td><td>Shared reality</td></tr>
                <tr><th scope="row">2. FOCUS</th><td>Select the few capability gaps with the highest systemic leverage.</td><td>Prioritise two or three interfaces; define owners and outcome measures.</td><td>Priority</td></tr>
                <tr><th scope="row">3. STABILISE</th><td>Remove chronic instability before adding complexity or automation.</td><td>Restore standards; eliminate recurring losses; strengthen quality and reliability basics.</td><td>Control</td></tr>
                <tr><th scope="row">4. CONNECT</th><td>Strengthen cross-functional interfaces and decision loops.</td><td>Clarify hand-offs; integrate planning; align decision rights and escalation.</td><td>Flow</td></tr>
                <tr><th scope="row">5. SCALE</th><td>Replicate what works across processes, sites and teams.</td><td>Codify standards; build capability; adapt the solution to local context.</td><td>Capability</td></tr>
                <tr><th scope="row">6. LEARN</th><td>Review outcomes, codify learning and reset the next improvement wave.</td><td>Validate benefits; review recurrence; update maturity priorities.</td><td>Compounding</td></tr>
              </tbody>
            </table>
          </div>
          <p>The sequence is not rigidly linear. A business may need to stabilise one value stream while improving sensing in another. But the principle remains: do not scale a fragile process simply because technology makes it faster. Technology should amplify disciplined response, not automate instability.</p>
          <h3 className="ov-subhead"><span>10.1</span>A practical 90-day starting agenda</h3>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>A practical 90-day starting agenda</caption>
              <thead><tr><th scope="col">Period</th><th scope="col">Focus</th><th scope="col">Key actions</th><th scope="col">Deliverables</th></tr></thead>
              <tbody>
                <tr><th scope="row">Days 1–30: SEE</th><td>Build a fact base.</td><td>Select one critical value stream; map customer-to-cash or order-to-delivery; quantify recurring exceptions; interview frontline teams; connect operational losses to financial outcomes.</td><td>Coherence heat map; complexity-load profile; top interface failures; baseline scorecard.</td></tr>
                <tr><th scope="row">Days 31–60: FOCUS + STABILISE</th><td>Address the highest-leverage constraints.</td><td>Choose two or three systemic issues; assign cross-functional owners; restore standards; establish short-interval review and escalation; validate root causes.</td><td>Improvement charters; stabilisation actions; decision-rights map; first measurable outcomes.</td></tr>
                <tr><th scope="row">Days 61–90: CONNECT + LEARN</th><td>Embed the operating rhythm.</td><td>Redesign key hand-offs; link operational signals to management decisions; update standards; capture learning; agree next maturity wave.</td><td>Enterprise coherence roadmap; benefits validation; governance cadence; capability plan.</td></tr>
              </tbody>
            </table>
          </div>
          <p>The first 90 days should create evidence and operating momentum, not claim that the organisation has become coherent. The deeper work is sustained through repeated cycles of diagnosis, prioritisation, stabilisation, connection and learning.</p>
        </ArticleSection>
        <ArticleSection number="12" id="what-leaders-should-measure-from-functional-kpis" title="What leaders should measure: from functional KPIs to coherence outcomes">
          <p>A coherence-oriented management system requires measures that connect operational reality to enterprise outcomes. A dashboard with more metrics is not necessarily a better management system. The question is whether measures reveal relationships, help leaders make trade-offs and trigger useful decisions.</p>
          <p><strong>Exhibit 9. A connected performance architecture</strong></p>
          <p><em>Illustrative measures to be tailored to the business model, sector and value stream.</em></p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>What leaders should measure: from functional KPIs to coherence outcomes</caption>
              <thead><tr><th scope="col">System dimension</th><th scope="col">Leading indicators</th><th scope="col">Lagging / outcome indicators</th><th scope="col">Connection to examine</th></tr></thead>
              <tbody>
                <tr><th scope="row">Customer</th><td>Requirement-change response; complaint closure; promise reliability.</td><td>On-time delivery; repeat business; customer trust.</td><td>Do customer signals influence priorities and operating plans?</td></tr>
                <tr><th scope="row">Flow</th><td>Schedule stability; queue time; constraint visibility; action closure.</td><td>Lead time; throughput; WIP; schedule adherence.</td><td>Does improved local productivity improve end-to-end flow?</td></tr>
                <tr><th scope="row">Quality</th><td>Process capability; abnormality response; corrective-action effectiveness.</td><td>First-pass yield; defects; escapes; cost of poor quality.</td><td>Do defects change process standards and supplier controls?</td></tr>
                <tr><th scope="row">Supply</th><td>Supplier risk signals; forecast sharing; recovery readiness.</td><td>Supplier reliability; incoming defects; shortages; recovery time.</td><td>Are supply decisions linked to production and customer priorities?</td></tr>
                <tr><th scope="row">People</th><td>Skills coverage; problem-solving participation; escalation quality.</td><td>Safety; attrition; overtime; key-person dependency.</td><td>Can people see and act on abnormalities at the right level?</td></tr>
                <tr><th scope="row">Economics</th><td>Cost-driver visibility; exception cost; benefits validation.</td><td>Cost-to-serve; gross margin; working capital; productivity.</td><td>Do operational improvements translate into economic value?</td></tr>
                <tr><th scope="row">Learning</th><td>Time to root cause; knowledge reuse; standard update rate.</td><td>Problem recurrence; improvement adoption; capability maturity.</td><td>Does each cycle leave the system stronger?</td></tr>
              </tbody>
            </table>
          </div>
          <p>Measures must be interpreted together. A reduction in inventory should be examined alongside supplier reliability and customer service. Higher throughput should be assessed alongside quality, overtime and schedule stability. Improved OEE should be connected to delivery reliability, cost-to-serve and margin rather than celebrated as an isolated plant result.</p>
          <p>The systematic review by Bellisario and Pavlov examined 80 sources on performance management in lean manufacturing organisations. It found that much of the documented practice focused on frontline and operational realities, while the literature was comparatively less developed in explaining how performance management connects operational and strategic levels [5]. This is an important research gap—and it reinforces the need for measures that connect local activity to enterprise outcomes.</p>
        </ArticleSection>
        <ArticleSection number="13" id="leadership-implications-the-work-changes-as-the" title="Leadership implications: the work changes as the organisation grows">
          <p>At an early stage, leadership effectiveness may depend on personal knowledge, speed and direct intervention. At greater scale, those same behaviours can become constraints if every exception still travels to the top. The leadership task shifts from solving more problems personally to designing the system through which problems are seen, owned, resolved and prevented.</p>
          <ul className="ov-bullets">
            <li>Treat growth as a capability test, not only a commercial achievement.</li>
            <li>Diagnose cross-functional connections, not just functional performance.</li>
            <li>Look for hidden compensation: overtime, heroics, manual workarounds and founder intervention.</li>
            <li>Link operational measures to customer and economic outcomes.</li>
            <li>Strengthen foundational capabilities before adding more complexity, technology or geography.</li>
            <li>Make problem visibility and psychological safety operating requirements, supported by accountability.</li>
            <li>Use technology to amplify disciplined response rather than automate instability.</li>
            <li>Sequence transformation around the few capability connections with the highest systemic leverage.</li>
            <li>Make learning part of the operating rhythm so recurring problems change standards, behaviours and capability.</li>
          </ul>
          <p>The leader&apos;s role is not to eliminate every exception. It is to ensure the organisation becomes progressively better at sensing exceptions, responding proportionately and preventing recurrence. The goal is not a business that never needs intervention; it is a business that does not depend on constant intervention to perform.</p>
        </ArticleSection>
        <ArticleSection number="14" id="from-management-concept-to-research-agenda" title="From management concept to research agenda">
          <p>For the Organisational Coherence Gap to become more than a useful managerial metaphor, it should be tested. The proposed construct should remain open to refinement through empirical work. Its value will depend on whether it can be measured consistently, distinguish organisations with different scaling outcomes and help identify interventions that improve performance.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>From management concept to research agenda</caption>
              <thead><tr><th scope="col">Research stream</th><th scope="col">What should be studied</th><th scope="col">Research question / test</th></tr></thead>
              <tbody>
                <tr><th scope="row">Measure complexity load</th><td>Operationalise volume, variety, velocity and interdependence at firm, site or value-stream level.</td><td>Can complexity load be measured consistently across different sectors and business models?</td></tr>
                <tr><th scope="row">Measure organisational readiness</th><td>Assess capability, connectivity, discipline and learning across functions and interfaces.</td><td>Does organisational readiness predict the ability to scale without disproportionate instability?</td></tr>
                <tr><th scope="row">Test the relationship</th><td>Compare growth, profitability, service, resilience and employee outcomes across organisations with different coherence profiles.</td><td>Does a larger coherence gap predict disproportionate deterioration in performance as complexity rises?</td></tr>
                <tr><th scope="row">Test mechanisms</th><td>Study how hand-offs, decision rights, information flows, psychological safety and management routines mediate outcomes.</td><td>Which mechanisms explain how coherence affects operating and financial performance?</td></tr>
                <tr><th scope="row">Test interventions</th><td>Study organisations before and after sequenced capability-building waves.</td><td>Which interventions close the gap fastest and most sustainably?</td></tr>
              </tbody>
            </table>
          </div>
          <p>A possible empirical design would combine longitudinal operational data with structured assessments of complexity and readiness. Researchers could examine whether changes in complexity precede changes in exception rates, lead time, cost-to-serve or margin; whether readiness moderates those relationships; and whether targeted improvements in interfaces reduce the performance penalty associated with growth.</p>
          <p>This agenda is deliberately open. The architecture should be refined through evidence rather than protected as a finished model. That is the standard required if a practitioner framework is to develop into a credible body of management knowledge.</p>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">CONCLUSION</p>
          <h2>From growth to <span>organisational strength</span></h2>
          <p className="ov-conclusion-tail">The most dangerous stage of growth may not be when an organisation is struggling. It may be when the organisation is succeeding while its operating system is quietly becoming less coherent. More customers, products, people, suppliers, systems and decisions create value only when the organisation can connect them. When they cannot, hidden weaknesses propagate across the value chain and the cost of coordination begins to consume the returns from growth.</p>
          <p className="ov-conclusion-tail">The response is not simply more effort, more meetings or more initiatives. It is the deliberate development of an organisation that can sense what is changing, align around what matters, move value through the system, respond at the right level and learn from what happens. Think, Feel, Act provides the behavioural conditions. The Lean Maturity Model provides a way to diagnose and sequence capability development. The Enterprise Coherence Architecture connects the work into one operating system.</p>
          <p className="ov-conclusion-tail">Growth should increase the organisation&apos;s capacity—not simply its workload. That is the deeper purpose of maturity: not to make every part of an organisation perfect, but to make the organisation increasingly capable of working as one.</p>
          <blockquote className="ov-conclusion-quote"><p><strong>The defining leadership test.</strong> Before adding another customer, product, plant, technology platform or geography, ask: what must become stronger in the organisation so that this next layer of complexity creates leverage rather than friction?</p></blockquote>
        </section>
        <ArticleSection number="A" id="the-organisational-coherence-check" title="The Organisational Coherence Check">
          <p>Use the following ten statements as a first-pass leadership conversation. For each, record Yes, Partly or No, then identify the evidence and the consequence if the gap remains. This is a practical screening tool, not a psychometrically validated assessment.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The Organisational Coherence Check</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Diagnostic statement</th><th scope="col">Rating</th><th scope="col">Evidence / example</th></tr></thead>
              <tbody>
                <tr><th scope="row">1. Customer signal</th><td>Customer requirements reach the functions that must act on them.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">2. End-to-end flow</th><td>The organisation manages value streams rather than only functional queues.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">3. Supplier connection</th><td>Supplier capability and risk are connected to operational demand.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">4. Decision speed</th><td>Decisions are made at the level where information is most useful.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">5. Problem visibility</th><td>Abnormalities are surfaced early without blame.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">6. Capability</th><td>People have the skills and decision rights required for the next stage of growth.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">7. Technology</th><td>Systems amplify disciplined processes and useful decisions.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">8. Learning</th><td>Recurring problems lead to changed standards, behaviour or capability.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">9. Economics</th><td>Operational improvements are linked to customer and financial outcomes.</td><td>Yes / Partly / No</td><td></td></tr>
                <tr><th scope="row">10. Leadership</th><td>Leadership is building a system that can perform without constant intervention.</td><td>Yes / Partly / No</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="ov-subhead"><span>Appendix B</span>How to interpret the diagnostic</h3>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>How to interpret the diagnostic</caption>
              <thead><tr><th scope="col">Pattern in responses</th><th scope="col">Likely interpretation</th><th scope="col">Recommended management response</th></tr></thead>
              <tbody>
                <tr><th scope="row">Several “No” ratings at customer, supplier and flow interfaces</th><td>Signals are not reliably translated across the value chain.</td><td>Map the end-to-end value stream and repair the highest-impact hand-offs.</td></tr>
                <tr><th scope="row">“Partly” on decision speed and management system</th><td>Information may exist, but authority, escalation or review cadence is unclear.</td><td>Clarify decision rights, thresholds and short-interval management routines.</td></tr>
                <tr><th scope="row">“No” on problem visibility and learning</th><td>The organisation may be compensating rather than eliminating recurring causes.</td><td>Strengthen psychological safety, root-cause practice and standard updates.</td></tr>
                <tr><th scope="row">“No” on economics</th><td>Operational activity may not be connected to financial outcomes.</td><td>Build a finance-validated cost-of-exceptions and benefits bridge.</td></tr>
                <tr><th scope="row">“No” on technology and capability</th><td>Digital investment may be ahead of process and people readiness.</td><td>Stabilise the process, define roles and build capability before scaling tools.</td></tr>
              </tbody>
            </table>
          </div>
        </ArticleSection>

        <section className="ov-help" aria-label="Arête Partners">
          <p className="ov-signoff"><strong>Arête Partners</strong></p>
          <p className="ov-tagline">Strategy • Execution • Results</p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>

        <section className="ov-references" aria-labelledby="references">
          <h2 id="references">Selected references and evidence base</h2>
          <p>The sources below support the established research context. They do not empirically validate the Organisational Coherence Gap or the Enterprise Coherence Architecture; those are proposed constructs developed in this article.</p>
          <ol>
            <li><strong>Siggelkow, N., &amp; Rivkin, J. W. (2005). &quot;Speed and Search: Designing Organizations for Turbulence and Complexity.&quot; Organization Science, 16(2), 101–122.</strong> Organisational design under complexity and turbulence; a conceptual and simulation-based contribution. <a href="https://doi.org/10.1287/orsc.1050.0116" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Bloom, N., Brynjolfsson, E., Foster, L., Jarmin, R., Patnaik, M., Saporta-Eksten, I., &amp; Van Reenen, J. (2019). &quot;What Drives Differences in Management Practices?&quot; American Economic Review, 109(5), 1648–1683.</strong> Large-scale evidence from US manufacturing plants on variation in structured management practices and their relationship with productivity. <a href="https://doi.org/10.1257/aer.20170491" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Shah, R., &amp; Ward, P. T. (2003). &quot;Lean Manufacturing: Context, Practice Bundles, and Performance.&quot; Journal of Operations Management, 21(2), 129–149.</strong> Empirical analysis of interrelated lean practice bundles and operational performance. <a href="https://doi.org/10.1016/S0272-6963(02)00108-0" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Edmondson, A. (1999). &quot;Psychological Safety and Learning Behavior in Work Teams.&quot; Administrative Science Quarterly, 44(2), 350–383.</strong> Field study of team psychological safety, learning behaviour and team performance in a manufacturing company. <a href="https://doi.org/10.2307/2666999" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Bellisario, A., &amp; Pavlov, A. (2018). &quot;Performance Management Practices in Lean Manufacturing Organizations: A Systematic Review of Research Evidence.&quot; Production Planning &amp; Control, 29(5), 367–385.</strong> Systematic review of 80 sources examining performance management in lean manufacturing organisations and the gap between operational and strategic levels. <a href="https://doi.org/10.1080/09537287.2018.1432909" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Burton, R. M., &amp; Obel, B. (2018). &quot;The Science of Organizational Design: Fit Between Structure and Coordination.&quot; Journal of Organization Design, 7, Article 5.</strong> Research perspective on organisational design, coordination and fit. <a href="https://doi.org/10.1186/s41469-018-0029-2" target="_blank" rel="noreferrer">View source</a>.</li>
            <li><strong>Zhou, Y. M. (2013). &quot;Designing for Complexity: Using Divisions and Hierarchy to Manage Complex Tasks.&quot; Organization Science, 24(2), 339–355.</strong> Organisational design and the coordination of complex tasks.</li>
            <li><strong>Zook, C., &amp; Allen, J. (2016). &quot;The 3 Things That Keep Companies Growing.&quot; Harvard Business Review.</strong> Management perspective on sustaining growth; use as practitioner context rather than causal empirical evidence.</li>
            <li><strong>McGrath, R. G. (2016). &quot;To Reduce Complexity in Your Company, Start with Pen and Paper.&quot; Harvard Business Review.</strong> Practitioner perspective on identifying and reducing organisational complexity.</li>
            <li><strong>Koul, R. (2026). The Lean Nervous System: LMM Simplified. Author manuscript / published book.</strong> Internal source for the Lean Maturity Model, 10 groups and 65 elements, maturity progression and connected-system logic. Used to preserve the author&apos;s terminology and architecture.</li>
          </ol>
          <p><strong>Evidence and attribution note.</strong> Quantitative findings are reported with their original sample and scope wherever available. Bloom et al.&apos;s results concern US manufacturing plants and should not be treated as a universal estimate for every sector. Edmondson&apos;s study concerns 51 teams in one manufacturing company. Shah and Ward&apos;s findings concern the sample and operational performance measures used in their study. Bellisario and Pavlov review the research literature available for their study period. These findings support the relevance of management practices, coordination, learning and integrated operating systems; they do not prove the new Organisational Coherence Gap construct. The founder/manufacturer narrative is illustrative and composite. No company-specific performance improvement, financial saving or case outcome is claimed. The Organisational Coherence Gap, Enterprise Coherence Architecture, Think–Feel–Act behavioural layer, diagnostic exhibits and transformation sequence are original management constructs proposed for discussion and future testing.</p>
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


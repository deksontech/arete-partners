import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "From Make-or-Buy to Value Orchestration",
  description:
    "Why manufacturing leaders must move beyond cost-led sourcing decisions to build competitive, resilient and future-ready operating models.",
  alternates: { canonical: "/insights/from-make-or-buy-to-value-orchestration" },
};

const sections = [
  ["01", "The underlying challenge: Efficiency without strategic clarity", "challenge"],
  ["02", "Moving towards a Value Orchestration Mindset", "mindset"],
  ["03", "The Value Orchestration Framework", "framework"],
  ["04", "What changes when organisations adopt Value Orchestration?", "what-changes"],
  ["05", "Translating Value Orchestration into an actionable roadmap", "roadmap"],
  ["06", "The road ahead: Manufacturing as an orchestrated ecosystem", "road-ahead"],
] as const;

export default function MakeOrBuyToValueOrchestrationArticle() {
  return <div className="article-page arete-article ap-article ov-article">
    <section className="article-hero">
      <Image src="/assets/insights-value-orchestration-hero.jpg" alt="Gold and silver chess pieces on a board in front of a robotic manufacturing line" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">MANUFACTURING STRATEGY · OPERATING MODELS · VALUE CREATION</p>
        <h1>From Make-or-Buy to <span>Value Orchestration</span></h1>
        <p className="article-deck">Rethinking how manufacturing creates value</p>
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
          <p className="ov-standfirst"><em>Why manufacturing leaders must move beyond cost-led sourcing decisions to build competitive, resilient and future-ready operating models.</em></p>
          <p>For decades, one of the most fundamental questions shaping manufacturing strategy has been deceptively simple: <em>Should we make it or buy it?</em> The question has influenced decisions around production capacity, sourcing, supplier relationships, capital investments and organisational boundaries. It provided a logical basis for determining which activities should remain within the enterprise and which could be performed more efficiently by external partners. For a long time, this approach served manufacturing organisations well because competitive advantage was largely associated with economies of scale, production efficiency, labour arbitrage and the ability to optimise operating costs. However, the manufacturing landscape has evolved considerably, and the assumptions underpinning many traditional make-or-buy decisions are increasingly being challenged.</p>
          <p>Today, manufacturing organisations operate in an environment characterised by interconnected supply chains, rapidly changing customer expectations, technological convergence, sustainability commitments and increasing competitive pressures. Disruptions in one part of the supply network can have consequences across multiple geographies, while advances in automation, artificial intelligence, analytics and connected manufacturing are fundamentally changing how products are designed, manufactured and delivered. At the same time, organisations are expected to improve productivity, protect margins, accelerate innovation and build greater resilience without compromising quality or customer experience. In such an environment, decisions based primarily on immediate cost advantages or available production capacity may no longer be sufficient to secure long-term competitiveness.</p>
          <p>The challenge, therefore, is not simply about determining whether an activity should be performed internally or outsourced. It is about understanding where capabilities should reside, how different participants across the value chain should work together and how the organisation can create, capture and sustain value more effectively. Manufacturing leaders need to move beyond the traditional make-or-buy question and consider a broader strategic proposition: <strong>Where is value best created, captured and sustained across the entire manufacturing ecosystem?</strong></p>
          <p>This represents a shift towards what can be described as the <strong>Value Orchestration Mindset</strong>. Rather than viewing manufacturing as a collection of individual production, sourcing and operational decisions, this approach considers the enterprise as an interconnected system of capabilities, resources, technology and partnerships. The emphasis moves from optimising individual activities to designing an operating model in which each capability contributes to the overall competitiveness and performance of the organisation. At Arête Partners, we believe this distinction will increasingly influence how manufacturing organisations approach operating model design, strategic sourcing, supplier relationships and technology investments.</p>
        </section>

        <ArticleSection number="01" id="challenge" title="The underlying challenge: Efficiency without strategic clarity">
          <p>Manufacturing organisations have invested significantly in operational efficiency over the years, introducing lean practices, automation, standardisation, centralised procurement and continuous improvement programmes to improve productivity and reduce costs. These initiatives remain essential, but there is an important distinction between making existing operations more efficient and designing an organisation that is capable of creating greater value in a changing business environment. An organisation may have highly efficient production facilities, competitive sourcing arrangements and disciplined cost structures, yet remain vulnerable because it lacks critical capabilities, depends excessively on a limited number of suppliers or has not developed the flexibility required to respond to market changes.</p>
          <p>This challenge is often reinforced by the way decisions are made within large manufacturing organisations. Procurement teams may focus on sourcing savings, production teams may prioritise capacity utilisation, technology teams may pursue automation opportunities and business leaders may focus on revenue growth and profitability. While each function may be delivering against its respective objectives, the absence of an integrated decision-making framework can result in choices that optimise one part of the enterprise at the expense of another. A sourcing decision that reduces immediate procurement costs, for example, may increase supply chain dependency, restrict access to innovation or create additional complexity in quality management and technology integration.</p>
          <p>Another important concern is the limited understanding many organisations have of their own strategic capabilities. Activities that were historically considered support functions may become important sources of differentiation as technology and customer expectations evolve. Similarly, activities that once required significant internal resources may become standardised, automated or more effectively delivered through specialised external partners. Without periodically reassessing where competitive advantage is actually created, organisations risk retaining activities that no longer justify internal investment while outsourcing capabilities that may become strategically important in the future.</p>
          <p>Supplier relationships present a further opportunity. In many manufacturing environments, suppliers continue to be managed primarily through commercial negotiations, price benchmarking, contractual commitments and service-level agreements. Although these mechanisms are necessary, they often fail to capture the wider value that suppliers and technology partners can contribute through product innovation, process improvement, engineering expertise, digital integration and supply chain resilience. The opportunity is to move from managing suppliers as transactional vendors to developing them as contributors to a broader value-creation ecosystem.</p>
          <PullQuote>The underlying issue is therefore not a lack of efficiency initiatives. It is the absence of a sufficiently integrated view of how capabilities, partnerships, technology and operational decisions collectively influence enterprise value. <strong>Efficiency without strategic clarity can create an organisation that performs well today but is not necessarily prepared to compete tomorrow.</strong></PullQuote>
        </ArticleSection>
        <ArticleSection number="02" id="mindset" title="Moving towards a Value Orchestration Mindset">
          <p>Value Orchestration requires manufacturing leaders to rethink the relationship between the organisation and the wider ecosystem in which it operates. Instead of defining organisational boundaries primarily around activities that can be performed internally or externally, leaders need to evaluate the strategic contribution of each capability and determine how it can be delivered in the most effective manner. This may involve retaining certain capabilities internally, developing new capabilities through investment, collaborating with specialist partners or redesigning activities through automation and technology integration.</p>
          <p>The distinction is important because the objective is not to outsource more activities or reduce the internal footprint of the organisation. Equally, it is not about bringing everything in-house to protect control. The objective is to make deliberate choices about where the organisation should build depth, where it should collaborate and where it should leverage external expertise to accelerate performance. Such decisions need to reflect the organisation&apos;s competitive positioning, customer expectations, risk appetite, technology roadmap and long-term growth ambitions.</p>
          <p>The Value Orchestration Mindset can be translated into three interconnected dimensions that provide a practical foundation for redesigning manufacturing operating models.</p>
        </ArticleSection>
        <ArticleSection number="03" id="framework" title="The Value Orchestration Framework">
          <div className="ov-pillar-head">
            <span>Pillar 1</span>
            <h3>Capability-Based Sourcing</h3>
            <p>Understanding What Truly Differentiates the Organisation</p>
          </div>
          <p>The starting point for any meaningful make-or-buy decision should be a clear understanding of the capabilities that create competitive advantage. Organisations frequently make sourcing decisions at the activity or process level without sufficiently examining the strategic importance of the underlying capability. A more effective approach is to assess how each capability contributes to product differentiation, customer value, intellectual property, operational performance and the organisation&apos;s ability to compete.</p>
          <p>A capability-based assessment enables manufacturing organisations to distinguish between activities that are strategically important, those that are necessary to operate the business and those that can be delivered through standardised external solutions or automation. This distinction provides a more informed basis for deciding where to invest, what to retain, which partnerships to develop and which activities can be redesigned. It also ensures that outsourcing decisions are not driven solely by immediate cost considerations but are evaluated in the context of the organisation&apos;s future competitive requirements.</p>
          <div className="ov-table-wrap ov-table-wrap--tiers">
            <table className="ov-table">
              <caption>A practical capability classification</caption>
              <thead><tr><th scope="col">Capability category</th><th scope="col">Characteristics</th><th scope="col">Strategic response</th></tr></thead>
              <tbody>
                <tr><th scope="row">Core</th><td>Directly influences differentiation, intellectual property or customer value</td><td>Retain, strengthen and invest</td></tr>
                <tr><th scope="row">Context</th><td>Essential to business operations but not a primary differentiator</td><td>Optimise, standardise or selectively partner</td></tr>
                <tr><th scope="row">Commodity</th><td>Repeatable, standardised and widely available externally</td><td>Automate, outsource or consolidate</td></tr>
              </tbody>
            </table>
          </div>
          <p>Consider a manufacturing organisation that has historically outsourced a significant part of its engineering and software development activities to external partners. As its products become increasingly connected and software-driven, certain engineering capabilities may begin to influence product performance, customer experience and competitive differentiation. The organisation may therefore need to reassess which capabilities should remain externally supported and which should be developed internally. The right decision is not necessarily to reverse the entire outsourcing arrangement, but to identify the capabilities that are strategically important and establish an operating model that protects those capabilities while continuing to leverage external expertise where appropriate.</p>
          <p>The broader implication is that sourcing strategy should evolve with the organisation&apos;s competitive priorities. Capabilities that are non-differentiating today may become important tomorrow, particularly as manufacturing technologies and customer requirements change. Periodic capability assessments should therefore become an integral part of strategic planning rather than an exercise undertaken only when cost pressures emerge.</p>
          <LeadershipQuestion>Are we allocating our resources to the capabilities that will differentiate our organisation in the future, or simply preserving the operating model we inherited?</LeadershipQuestion>
          <div className="ov-pillar-head">
            <span>Pillar 2</span>
            <h3>The Ecosystem Playbook</h3>
            <p>Moving Beyond Traditional Supplier Relationships</p>
          </div>
          <p>The second dimension of Value Orchestration recognises that manufacturing competitiveness increasingly depends on the ability to work effectively beyond organisational boundaries. No manufacturing enterprise possesses every capability, technology or resource required to remain competitive across its entire value chain. Specialist suppliers, technology providers, engineering partners, research institutions and emerging startups can contribute expertise and innovation that would be difficult or uneconomical to develop independently.</p>
          <p>However, the presence of an extensive supplier network does not automatically create a strong ecosystem. The real opportunity lies in establishing a structured approach to identifying partners, aligning incentives, sharing information and creating mechanisms for collaboration. This requires organisations to move beyond traditional procurement-led relationships and develop partnerships that contribute to broader business objectives.</p>
          <p>For example, a manufacturer facing recurring quality issues may traditionally respond by increasing supplier inspections, tightening contractual requirements or negotiating corrective actions. While these interventions may address immediate problems, a more collaborative approach could involve working with the supplier and a technology partner to improve process visibility, introduce predictive quality analytics and identify the underlying sources of variation. Such collaboration can address the problem at its origin rather than repeatedly managing its consequences. Similarly, partnerships with technology companies and research institutions can accelerate the adoption of advanced manufacturing solutions without requiring the organisation to independently develop every component of the technology.</p>
          <p>The important consideration is that ecosystem relationships must be aligned with the organisation&apos;s strategic priorities. Partnerships should be evaluated not only on their commercial terms but also on their contribution to innovation, resilience, productivity, technology access and long-term capability development.</p>
          <p className="ov-label"><strong>The Ecosystem Playbook should address three priorities:</strong></p>
          <ol className="ov-priorities">
            <li><strong>Strategic partner identification:</strong> Identify external organisations that bring complementary capabilities, specialist expertise, technology or access to new markets.</li>
            <li><strong>Collaborative innovation:</strong> Establish structured mechanisms for suppliers, technology partners and internal teams to jointly improve products, processes, quality and productivity.</li>
            <li><strong>Connected supply networks:</strong> Improve information exchange, digital integration, traceability and coordination across the supply chain.</li>
          </ol>
          <p>The outcome should be an ecosystem in which partners are not simply fulfilling contractual obligations but contributing to the organisation&apos;s wider value-creation agenda.</p>
          <LeadershipQuestion>Are our supplier relationships helping us build competitive advantage, or are we primarily managing them through price negotiations and contractual performance?</LeadershipQuestion>
          <div className="ov-pillar-head">
            <span>Pillar 3</span>
            <h3>The Total Value Decision Model</h3>
            <p>Evaluating Beyond Immediate Cost</p>
          </div>
          <p>The third dimension of Value Orchestration focuses on the way manufacturing decisions are evaluated. Traditional make-or-buy assessments often give significant weight to direct cost, labour availability, capacity utilisation and capital expenditure. These factors remain important, but they do not necessarily capture the complete economic and strategic implications of a decision. An outsourcing arrangement that appears attractive on a unit-cost basis may introduce additional logistics costs, quality risks, longer lead times, dependency on external suppliers or limitations in technology integration. Conversely, retaining an activity internally may involve higher direct costs but provide greater control over intellectual property, product innovation, customer responsiveness or operational resilience.</p>
          <p>A total value approach therefore requires leaders to consider the wider implications of each strategic option. Rather than relying on a single financial metric, organisations should evaluate alternative operating models across multiple dimensions, quantify the trade-offs wherever possible and understand how each option supports their longer-term business objectives.</p>
          <div className="ov-table-wrap">
            <table className="ov-table">
              <caption>The Total Value Decision Model should consider five dimensions</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Key considerations</th><th scope="col">Business value</th></tr></thead>
              <tbody>
                <tr><th scope="row">Cost efficiency</th><td>Total cost of ownership, direct and indirect costs, capital requirements</td><td>Profitability and cost competitiveness</td></tr>
                <tr><th scope="row">Agility and resilience</th><td>Supply flexibility, capacity responsiveness, disruption exposure</td><td>Business continuity and adaptability</td></tr>
                <tr><th scope="row">Innovation potential</th><td>Product development, process innovation, intellectual property</td><td>Differentiation and future growth</td></tr>
                <tr><th scope="row">ESG and sustainability</th><td>Resource efficiency, emissions, responsible sourcing and compliance</td><td>Sustainable competitiveness</td></tr>
                <tr><th scope="row">Digital maturity</th><td>Automation, data visibility, analytics and technology integration</td><td>Productivity and intelligent operations</td></tr>
              </tbody>
            </table>
          </div>
          <p>The relative importance of these dimensions will differ across industries, products and business priorities. A manufacturer operating in a highly regulated industry, for example, may place greater emphasis on control, traceability and compliance, while a business competing in rapidly evolving technology markets may give greater weight to innovation, engineering capabilities and speed to market. The model should therefore be used as a structured decision-making mechanism rather than a universal scoring exercise.</p>
          <LeadershipQuestion>Are we choosing the option with the lowest immediate cost, or the option that creates the greatest sustainable value for the enterprise?</LeadershipQuestion>
        </ArticleSection>
        <ArticleSection number="04" id="what-changes" title="What changes when organisations adopt Value Orchestration?">
          <p>The real significance of Value Orchestration lies in how it changes the quality of decisions across the manufacturing enterprise. It brings greater strategic clarity to sourcing, encourages more collaborative supplier relationships and enables leaders to evaluate operating model alternatives through a broader business lens. More importantly, it creates a stronger connection between strategic priorities and operational decisions, ensuring that choices made by individual functions contribute to the organisation&apos;s overall competitiveness.</p>
          <p>The difference between traditional thinking and Value Orchestration can be understood through the following comparison.</p>
          <div className="ov-compare" role="table" aria-label="Traditional manufacturing approach compared with the Value Orchestration approach">
            <div className="ov-compare__head" role="row"><span role="columnheader">Traditional manufacturing approach</span><span role="columnheader">Value Orchestration approach</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Make versus buy</span><span role="cell">Determine where each capability should reside</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Lowest-cost supplier</span><span role="cell">Best-value strategic partner</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Individual cost reduction</span><span role="cell">Total enterprise value creation</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Siloed sourcing decisions</span><span role="cell">Integrated operating model decisions</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Transactional supplier management</span><span role="cell">Ecosystem collaboration and innovation</span></div>
            <div className="ov-compare__row" role="row"><span role="cell">Short-term efficiency</span><span role="cell">Long-term competitiveness and resilience</span></div>
          </div>
          <p>This does not mean that cost discipline becomes less important. Rather, cost is considered alongside the wider factors that influence business performance. The objective is to ensure that decisions deliver sustainable financial value without compromising the capabilities, relationships and flexibility required to compete in the future.</p>
        </ArticleSection>
        <ArticleSection number="05" id="roadmap" title="Translating Value Orchestration into an actionable roadmap">
          <p>A shift towards Value Orchestration does not require an organisation to redesign its entire manufacturing network at once. It can begin with a focused assessment of a product category, business unit, manufacturing location or critical supply chain, allowing leadership teams to identify opportunities and understand the implications before extending the approach across the enterprise.</p>
          <p>The first step is to develop an integrated understanding of the value chain, including how activities, resources, costs, information and capabilities connect across procurement, engineering, production, technology, distribution and customer-facing operations. This provides the foundation for identifying areas where decisions are fragmented, dependencies are excessive or opportunities for collaboration remain unexplored. The next step is to assess strategic capabilities and determine which activities directly influence differentiation, customer value and competitive positioning. This should be followed by an assessment of the external ecosystem to identify opportunities for stronger partnerships, innovation and supply chain resilience.</p>
          <p>Once these insights are available, organisations can evaluate alternative operating models through the Total Value Decision Model, ensuring that financial considerations are balanced against agility, innovation, sustainability and digital readiness. Finally, the preferred decisions need to be translated into an execution roadmap that defines the required capability investments, sourcing changes, partnership arrangements, technology priorities, governance mechanisms and performance measures.</p>
          <p className="ov-label"><strong>A practical five-step implementation roadmap:</strong></p>
          <ol className="ov-roadmap" aria-label="A practical five-step implementation roadmap">
            <li>
              <span className="ov-roadmap__step">Step 1</span>
              <h4>Map the value chain</h4>
              <dl><dt>Focus</dt><dd>Understand activities, dependencies and value flows</dd><dt>Expected output</dt><dd>Enterprise value-chain baseline</dd></dl>
            </li>
            <li>
              <span className="ov-roadmap__step">Step 2</span>
              <h4>Assess capabilities</h4>
              <dl><dt>Focus</dt><dd>Identify differentiating and non-differentiating capabilities</dd><dt>Expected output</dt><dd>Capability classification and priorities</dd></dl>
            </li>
            <li>
              <span className="ov-roadmap__step">Step 3</span>
              <h4>Evaluate the ecosystem</h4>
              <dl><dt>Focus</dt><dd>Assess partners, dependencies and collaboration opportunities</dd><dt>Expected output</dt><dd>Ecosystem improvement opportunities</dd></dl>
            </li>
            <li>
              <span className="ov-roadmap__step">Step 4</span>
              <h4>Evaluate total value</h4>
              <dl><dt>Focus</dt><dd>Compare operating model alternatives across five dimensions</dd><dt>Expected output</dt><dd>Evidence-based strategic decisions</dd></dl>
            </li>
            <li>
              <span className="ov-roadmap__step">Step 5</span>
              <h4>Translate into execution</h4>
              <dl><dt>Focus</dt><dd>Define initiatives, ownership, governance and measures</dd><dt>Expected output</dt><dd>Prioritised transformation roadmap</dd></dl>
            </li>
          </ol>
          <p>The effectiveness of this approach will ultimately depend on the organisation&apos;s ability to connect decisions with execution. A well-designed operating model will deliver limited value if responsibilities remain unclear, governance is fragmented or performance measures continue to encourage individual functional optimisation. Leadership alignment, cross-functional ownership and a disciplined implementation approach are therefore essential to embedding Value Orchestration into the way the organisation operates.</p>
        </ArticleSection>
        <ArticleSection number="06" id="road-ahead" title="The road ahead: Manufacturing as an orchestrated ecosystem">
          <p>Manufacturing is entering a period in which competitive advantage will increasingly depend on how effectively organisations combine their internal strengths with external capabilities. Digital manufacturing, artificial intelligence, automation, sustainability and supply chain integration are creating opportunities to rethink traditional operating models, but technology alone will not deliver the desired outcomes. Organisations need the strategic clarity to determine where technology creates the greatest value, the organisational capabilities to implement it effectively and the ecosystem relationships to sustain its impact.</p>
          <p>This requires a more integrated perspective on manufacturing strategy, one in which decisions around sourcing, production, engineering, technology and partnerships are evaluated as interconnected components of the same business system. Organisations that continue to optimise individual activities without considering their wider implications may achieve incremental improvements, but those that deliberately orchestrate capabilities and resources across the value chain will be better positioned to build resilience, accelerate innovation and sustain competitiveness.</p>
          <p>The future of manufacturing will therefore not be determined solely by who produces at the lowest cost or operates the largest production network. It will increasingly be influenced by who understands where value resides, how it can be multiplied and how different capabilities can be brought together to deliver superior business outcomes.</p>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">A CLOSING THOUGHT</p>
          <p>The question is no longer simply whether an organisation should make or buy. It is whether the organisation has the strategic clarity to understand what it must own, the ecosystem relationships to access what it needs and the operating model to convert those choices into sustainable business value.</p>
          <h2>Efficiency optimises what we have. <span>Value Orchestration helps us rethink what is possible.</span></h2>
        </section>

        <section className="ov-help" aria-labelledby="how-we-help">
          <p className="article-eyebrow">HOW ARÊTE PARTNERS CAN HELP</p>
          <h2 id="how-we-help" className="ov-sr-only">How Arête Partners can help</h2>
          <p>At Arête Partners, we work with leadership teams to translate strategic priorities into operating models that deliver measurable business outcomes. Through our work in growth strategy, business process and operational excellence, technology-enabled transformation, Industry 4.0 and value creation, we help organisations assess their capabilities, rethink operating models, strengthen ecosystem relationships and translate strategic choices into disciplined execution.</p>
          <p>Our approach connects strategy, people, processes and technology to create transformations that are commercially relevant, operationally sustainable and measurable.</p>
          <p className="ov-signoff"><strong>Arête Partners — From Potential to Performance.</strong></p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>
      </article>
    </div>
  </div>;
}

function ArticleSection({number,id,title,children}:{number:string;id:string;title:string;children:React.ReactNode}) {
  return <section className="article-section" id={id}><header><span>{number}</span><h2>{title}</h2></header>{children}</section>;
}

function PullQuote({children}:{children:React.ReactNode}) {
  return <blockquote className="article-pullquote"><span>“</span><p>{children}</p></blockquote>;
}

function LeadershipQuestion({children}:{children:React.ReactNode}) {
  return <aside className="ov-question"><strong>Leadership question</strong><p>{children}</p></aside>;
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

import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "Energy: Economics of Energy Transition",
  description: "From decarbonisation commitments to commercial viability, energy security and sustainable value creation.",
  alternates: { canonical: "/insights/economics-of-energy-transition" },
};

const sections = [
  ["01", "Executive perspective", "executive-perspective"],
  ["02", "The economics have changed—but the system has not changed at the same speed", "economics-have-changed"],
  ["03", "The transition investment equation: generation is only one part of the bill", "investment-equation"],
  ["04", "India: a transition at scale, with a system-level execution challenge", "india"],
  ["05", "Six economic tensions leaders must manage", "economic-tensions"],
  ["06", "The Energy Transition Value Equation", "value-equation"],
  ["07", "Five shifts in the energy business model", "business-model-shifts"],
  ["08", "The operating architecture for transition execution", "operating-architecture"],
  ["09", "A leadership scorecard: measure transition value, not activity", "leadership-scorecard"],
  ["10", "The 90-day transition execution agenda", "ninety-day-agenda"],
  ["11", "Questions every energy leader should be asking", "leadership-questions"],
] as const;

export default function EnergyTransitionArticle() {
  return <div className="article-page arete-article ap-article ov-article">
    <section className="article-hero">
      <Image src="/assets/insights-energy-transition-hero.jpg" alt="A road at sunset running from a thermal power plant past wind turbines and solar panels towards a hydrogen tank, battery storage and transmission towers" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">ENERGY</p>
        <h1>Economics of <span>Energy Transition</span></h1>
        <div className="article-byline"><span><b>Arête Partners</b> | Perspectives</span><i/><span><Clock3/> 15 minute read</span></div>
      </div>
    </section>

    <div className="article-shell">
      <aside className="article-toc">
        <p>IN THIS ARTICLE</p>
        <nav>{sections.map(([number,title,id])=><a key={id} href={`#${id}`}><i>{number}</i><span>{title}</span></a>)}</nav>
      </aside>

      <article className="article-content">
        <section className="article-summary ov-intro" aria-label="Introduction">
          <p className="ov-standfirst">From Decarbonisation Commitments to Commercial Viability, Energy Security and Sustainable Value Creation</p>
          <figure className="article-infographic ov-figure">
            <Image src="/assets/insights-energy-transition-balance.jpg" alt="A balance scale weighing a conventional power plant against solar panels, a leaf and clean-energy storage" width={1671} height={941} sizes="(max-width: 900px) 100vw, 860px"/>
            <figcaption>The energy transition is a balancing act between affordability, reliability, sustainability and returns.</figcaption>
          </figure>
          <p>A leadership perspective on the economics, operating models and execution choices shaping the next energy system.</p>
        </section>

        <ArticleSection number="01" id="executive-perspective" title="Executive perspective">
          <p>The energy transition is often described as a technology race: solar panels replacing coal, electric vehicles replacing internal-combustion engines, batteries storing intermittent power, and green hydrogen opening new industrial pathways. These technologies matter, but they do not explain the full economics of transition. The defining question is whether an energy system can deliver reliable power and fuels at a price households and businesses can afford, while attracting the capital required to modernise infrastructure and reduce emissions.</p>
          <p>This is why the transition should be understood as an economic and operating-model transformation, not merely a generation-capacity programme. It changes where capital is deployed, how assets are financed, how electricity markets function, how industrial companies source energy, how utilities manage demand, and how governments balance security, affordability and climate commitments.</p>
          <p>The investment signal is already visible. The International Energy Agency estimated that global energy investment would reach USD 3.3 trillion in 2025, with around USD 2.2 trillion directed towards renewables, nuclear, grids, storage, low-emissions fuels, efficiency and electrification—about twice the USD 1.1 trillion directed towards oil, natural gas and coal. This is not a simple abandonment of conventional energy. It is a reallocation of capital towards a more electricity-intensive, diversified and infrastructure-dependent system.</p>
          <p>India illustrates both the scale of opportunity and the complexity of execution. The country crossed 50% of installed electricity capacity from non-fossil sources in June 2025, ahead of its 2030 NDC milestone. By 31 July 2026, official data recorded 300.5 GW of non-fossil installed capacity. Yet installed capacity is not the same as electricity generated, dispatched or reliably delivered. The economic challenge now moves beyond adding megawatts: it includes transmission, balancing, storage, flexible generation, distribution-company health, land, supply chains, financing and industrial demand.</p>
          <p>The central argument of this paper is straightforward: the energy transition will be won not by the ambition of commitments, but by the economics and execution of the business models that make it viable.</p>
        </ArticleSection>
        <ArticleSection number="02" id="economics-have-changed" title="The economics have changed—but the system has not changed at the same speed">
          <p>For much of the last century, energy economics was shaped by large centralised assets, fuel procurement, long-term infrastructure planning and relatively predictable demand patterns. The transition introduces a different cost structure. Solar and wind have low marginal operating costs once built, but they are variable. Batteries can shift energy across time, but their economics depend on duration, utilisation, degradation and market revenues. Electrification can improve end-use efficiency, but it shifts investment requirements into grids, charging infrastructure and new industrial equipment.</p>
          <p>The levelised cost of electricity (LCOE) is useful for comparing the lifetime cost of generating electricity from different technologies. It is not, however, a complete measure of system value. It does not automatically capture the cost of transmission upgrades, balancing, storage, backup capacity, congestion, curtailment or the value of power at a specific hour and location. A low-cost solar project in a congested region may not deliver the same system value as a dispatchable resource close to demand.</p>
          <p>IRENA&apos;s 2024 cost analysis found that 91% of newly commissioned utility-scale renewable projects delivered electricity at a lower cost than the cheapest newly installed fossil-fuel alternative. Its global weighted-average LCOE was USD 34/MWh for onshore wind and USD 43/MWh for solar PV. Utility-scale battery storage costs had fallen 93% between 2010 and 2024. These trends strengthen the investment case, but they do not remove the need to design the surrounding power system.</p>
          <figure className="ov-bars" aria-label="Renewables are increasingly cost-competitive for new generation">
            <p className="ov-bars__title">Renewables are increasingly cost-competitive for new generation</p>
            <dl>
              <div className="ov-bars__row"><dt>Onshore wind</dt><dd><span style={{ width: "59.6%" }}/><b>USD 34/MWh</b></dd></div>
              <div className="ov-bars__row"><dt>Solar PV</dt><dd><span style={{ width: "75.4%" }}/><b>USD 43/MWh</b></dd></div>
              <div className="ov-bars__row"><dt>Hydropower</dt><dd><span style={{ width: "100.0%" }}/><b>USD 57/MWh</b></dd></div>
            </dl>
            <figcaption>Exhibit 1. Global weighted-average renewable LCOE, 2024. Source: IRENA, Renewable Power Generation Costs in 2024.</figcaption>
          </figure>
          <p>The strategic implication is that energy decisions must move from a narrow comparison of generation costs to a broader assessment of delivered-energy economics. Leaders need to ask not only &apos;What is the cheapest megawatt-hour?&apos; but also &apos;What is the cost of making that megawatt-hour available when, where and at the reliability level required?&apos;</p>
        </ArticleSection>
        <ArticleSection number="03" id="investment-equation" title="The transition investment equation: generation is only one part of the bill">
          <p>Capital is moving towards clean generation, but the next phase will be won or lost in enabling infrastructure. The IEA estimated that electricity-sector investment would reach USD 1.5 trillion in 2025, around 50% higher than spending on bringing oil, natural gas and coal to market. Yet global grid investment was approximately USD 400 billion annually, compared with around USD 1 trillion for generation assets. The imbalance points to a structural risk: building generation faster than the networks that connect, balance and deliver it.</p>
          <figure className="ov-bars" aria-label="Global energy investment is shifting towards clean energy and enabling infrastructure">
            <p className="ov-bars__title">Global energy investment is shifting towards clean energy and enabling infrastructure</p>
            <dl>
              <div className="ov-bars__row ov-bars__row--total"><dt>Clean energy &amp; enabling systems</dt><dd><span style={{ width: "100.0%" }}/><b>USD 2.2 trillion</b></dd></div>
              <div className="ov-bars__row"><dt>Fossil fuel supply</dt><dd><span style={{ width: "50.0%" }}/><b>USD 1.1 trillion</b></dd></div>
            </dl>
            <figcaption>Exhibit 2. Global energy investment estimates for 2025. Clean-energy category includes renewables, nuclear, grids, storage, low-emissions fuels, efficiency and electrification. Source: IEA, World Energy Investment 2025.</figcaption>
          </figure>
          <p>A credible transition investment case therefore has at least five linked components:</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Five linked components of a transition investment case</caption>
              <thead><tr><th scope="col">Investment layer</th><th scope="col">Economic question</th><th scope="col">Typical value drivers</th></tr></thead>
              <tbody>
                <tr><th scope="row">Generation</th><td>What is the cost and profile of energy produced?</td><td>LCOE, capacity factor, availability, asset life, fuel exposure</td></tr>
                <tr><th scope="row">Networks</th><td>Can power reach demand reliably and without excessive congestion?</td><td>Connection time, transmission capacity, losses, congestion cost, resilience</td></tr>
                <tr><th scope="row">Flexibility</th><td>Can supply and demand be balanced across hours and seasons?</td><td>Storage duration, ramping, demand response, dispatchability, curtailment</td></tr>
                <tr><th scope="row">End-use conversion</th><td>Can customers use energy more efficiently and productively?</td><td>Energy intensity, equipment utilisation, process efficiency, electrification payback</td></tr>
                <tr><th scope="row">Market and finance</th><td>Can cash flows support investment at an acceptable cost of capital?</td><td>Tariff certainty, offtake quality, market design, counterparty risk, cost of debt</td></tr>
              </tbody>
            </table>
          </div>
          <p>This integrated view changes the investment conversation. A renewable project should not be evaluated in isolation from its connection agreement, balancing arrangements, storage strategy, offtake contract and exposure to curtailment. Likewise, an industrial electrification project should be assessed alongside the availability, quality and price of grid supply.</p>
        </ArticleSection>
        <ArticleSection number="04" id="india" title="India: a transition at scale, with a system-level execution challenge">
          <p>India&apos;s energy transition is being shaped by rising electricity demand, industrial growth, urbanisation, cooling requirements, mobility and the need to reduce exposure to imported fuels. The IEA&apos;s World Energy Investment 2025 analysis noted that 83% of India&apos;s power-sector investment went to clean energy in 2024. It also highlighted the country&apos;s sharply rising electricity demand, driven by commercial and residential space, air conditioners, appliances and industry.</p>
          <p>Official Indian data show the speed of capacity addition. Non-fossil installed capacity reached 266.78 GW by 31 December 2025 and 300.50 GW by 31 July 2026. The government has set a 500 GW non-fossil capacity ambition for 2030. These numbers indicate scale and momentum; they should not be interpreted as equivalent shares of actual electricity generation, which depend on capacity factors, hydrology, dispatch and system conditions.</p>
          <figure className="ov-bars" aria-label="India&apos;s non-fossil installed capacity: rapid scale-up">
            <p className="ov-bars__title">India&apos;s non-fossil installed capacity: rapid scale-up</p>
            <dl>
              <div className="ov-bars__row"><dt>31 December 2025</dt><dd><span style={{ width: "88.8%" }}/><b>266.8 GW</b></dd></div>
              <div className="ov-bars__row ov-bars__row--total"><dt>31 July 2026</dt><dd><span style={{ width: "100.0%" }}/><b>300.5 GW</b></dd></div>
            </dl>
            <figcaption>Exhibit 3. India&apos;s non-fossil installed power capacity at two official reporting dates. Sources: Government of India / PIB, January 2026 and August 2026.</figcaption>
          </figure>
          <p>The next stage is less about a single technology and more about system integration. Solar and wind additions must be matched by transmission corridors, substations, storage, flexible resources, forecasting, distribution upgrades and market mechanisms that reward flexibility. The economics of the transition will also depend on whether distribution companies can maintain payment discipline, reduce technical and commercial losses, and provide bankable offtake arrangements.</p>
          <p>For Indian manufacturers, the transition is also a competitiveness issue. Energy-intensive sectors such as steel, cement, chemicals, aluminium, fertilisers, refining, automotive and data centres face a growing need to manage energy cost, carbon intensity and reliability together. Companies that can secure cleaner power at predictable prices, improve process efficiency and redesign energy-intensive operations may strengthen both cost position and access to global customers. Those that treat decarbonisation as a compliance exercise may face higher costs and slower adaptation.</p>
        </ArticleSection>
        <ArticleSection number="05" id="economic-tensions" title="Six economic tensions leaders must manage">
          <h3 className="ov-subhead"><span>Tension 1</span>Affordability versus investment recovery</h3>
          <p>The transition requires significant upfront capital in generation, networks, storage, industrial equipment and digital systems. Those costs must ultimately be recovered through tariffs, taxes, market revenues or customer contracts. If tariffs rise too sharply, affordability and competitiveness suffer. If prices are held below cost without a credible recovery mechanism, utilities and developers struggle to invest. The leadership challenge is to design financing and tariff structures that protect vulnerable consumers while preserving investment signals.</p>
          <h3 className="ov-subhead"><span>Tension 2</span>Reliability versus variable generation</h3>
          <p>Wind and solar output varies with weather and time of day. High penetration therefore increases the value of forecasting, flexible generation, storage, interconnection and demand response. The relevant metric is not simply renewable capacity installed; it is the ability to deliver dependable electricity during periods of system stress. Reliability must be designed into the portfolio, not assumed to emerge automatically from adding capacity.</p>
          <h3 className="ov-subhead"><span>Tension 3</span>Low generation cost versus total system cost</h3>
          <p>A project with a low LCOE may impose additional costs if it is far from demand, requires major network upgrades or produces power when prices are already low. Conversely, a more expensive resource may have high system value if it provides firm capacity, flexibility or resilience. Portfolio economics must capture location, timing, congestion, balancing and avoided investment.</p>
          <h3 className="ov-subhead"><span>Tension 4</span>Decarbonisation versus energy security</h3>
          <p>Energy security remains central to the transition. Countries and companies need to manage exposure to imported fuels, critical minerals, battery components, solar modules, power electronics and equipment supply chains. Diversification can reduce one dependency while creating another. Resilience requires a balanced approach to sourcing, strategic inventories, recycling, domestic capability and technology choice.</p>
          <h3 className="ov-subhead"><span>Tension 5</span>Technology ambition versus commercial maturity</h3>
          <p>Green hydrogen, sustainable aviation fuel, long-duration storage, carbon capture and advanced nuclear may become important parts of the future energy mix. But each has distinct cost curves, infrastructure requirements, conversion losses, offtake challenges and policy dependencies. The discipline is to distinguish between technologies ready for scaled deployment, technologies suitable for targeted pilots, and options that require further learning before large capital commitments.</p>
          <h3 className="ov-subhead"><span>Tension 6</span>Transition speed versus workforce and regional impact</h3>
          <p>The transition changes employment patterns, regional tax bases, supplier ecosystems and the economics of communities built around conventional energy. A commercially credible plan must address reskilling, supplier conversion, local economic diversification and the sequencing of asset retirement. A transition that ignores its social and regional economics risks resistance, delays and stranded capability.</p>
        </ArticleSection>
        <ArticleSection number="06" id="value-equation" title="The Energy Transition Value Equation">
          <p>A useful way to govern the transition is to evaluate every major programme through four outcomes: affordability, reliability, sustainability and returns. These outcomes are interdependent. A project that reduces emissions but materially increases delivered energy cost may not scale. A low-cost solution that undermines reliability will not be accepted by customers. A reliable solution that cannot attract capital will remain a pilot.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The Energy Transition Value Equation</caption>
              <thead><tr><th scope="col">Value dimension</th><th scope="col">Core question</th><th scope="col">Measures to track</th></tr></thead>
              <tbody>
                <tr><th scope="row">Affordability</th><td>Can consumers and businesses access energy at a competitive total cost?</td><td>Delivered cost per MWh, tariff impact, energy intensity, customer bill impact</td></tr>
                <tr><th scope="row">Reliability</th><td>Can energy be delivered when and where it is needed?</td><td>System availability, outage duration, reserve margin, curtailment, flexibility adequacy</td></tr>
                <tr><th scope="row">Sustainability</th><td>Does the portfolio reduce lifecycle environmental impact?</td><td>Emissions intensity, renewable share of generation, water intensity, lifecycle footprint</td></tr>
                <tr><th scope="row">Returns</th><td>Can capital earn a risk-adjusted return over the asset life?</td><td>Project IRR, WACC, DSCR, payback, utilisation, offtake quality, cash conversion</td></tr>
              </tbody>
            </table>
          </div>
          <p>The equation is not intended as a single arithmetic formula. It is a management test: transition value is created when all four dimensions are designed and governed together. Leaders should make trade-offs explicit, quantify them and assign decision rights rather than allowing cost, reliability and sustainability to sit in separate organisational silos.</p>
        </ArticleSection>
        <ArticleSection number="07" id="business-model-shifts" title="Five shifts in the energy business model">
          <h3 className="ov-subhead"><span>Shift 1</span>From megawatt additions to delivered-energy value</h3>
          <p>The first shift is from counting installed capacity to measuring the value of energy delivered. This requires integrated planning across generation, networks, storage and demand. Project approvals should include connection readiness, dispatch profile, curtailment exposure and system contribution.</p>
          <h3 className="ov-subhead"><span>Shift 2</span>From standalone assets to portfolios</h3>
          <p>The economics of solar, wind, hydro, storage, flexible thermal generation, nuclear and demand response differ by geography and time. The strongest portfolios combine complementary resources. Hybrid projects, co-located storage and long-term procurement portfolios can reduce price volatility and improve utilisation, provided the contractual and operational design is sound.</p>
          <h3 className="ov-subhead"><span>Shift 3</span>From energy procurement to energy productivity</h3>
          <p>For industrial companies, the cheapest unit of energy is often the unit not consumed. Process optimisation, heat recovery, high-efficiency motors, compressed-air improvements, advanced controls, electrification and demand management can reduce energy intensity while improving throughput and quality. Energy productivity should be treated as an operating-performance discipline, not only a sustainability programme.</p>
          <h3 className="ov-subhead"><span>Shift 4</span>From fixed supply relationships to flexible markets</h3>
          <p>As variable generation increases, the value of flexibility rises. Time-of-use tariffs, demand response, ancillary services, storage aggregation, virtual power plants and better forecasting can help align consumption with system conditions. The commercial model must reward flexibility and make its value visible to customers and operators.</p>
          <h3 className="ov-subhead"><span>Shift 5</span>From carbon reporting to investment-grade transition plans</h3>
          <p>Organisations need transition plans that connect emissions targets to capital allocation, asset strategy, procurement, operating metrics and governance. A credible plan specifies which assets will be improved, replaced, repurposed or retired; the sequence of investment; the cost of capital; the expected emissions impact; and the risks that could change the pathway.</p>
        </ArticleSection>
        <ArticleSection number="08" id="operating-architecture" title="The operating architecture for transition execution">
          <p>A transition strategy becomes executable when it is translated into a portfolio of programmes with clear owners, decision rights, data and performance routines. The operating architecture below connects enterprise ambition to measurable delivery.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>The operating architecture for transition execution</caption>
              <thead><tr><th scope="col">Workstream</th><th scope="col">Core management disciplines</th><th scope="col">Illustrative leading indicators</th></tr></thead>
              <tbody>
                <tr><th scope="row">Portfolio and strategy</th><td>Technology choices, scenario planning, capital allocation, asset sequencing</td><td>Share of capex aligned to transition plan; risk-adjusted pipeline coverage</td></tr>
                <tr><th scope="row">Commercial and finance</th><td>PPA strategy, offtake quality, financing structure, revenue assurance</td><td>Weighted cost of capital; contracted revenue; DSCR headroom</td></tr>
                <tr><th scope="row">Engineering and delivery</th><td>Design standardisation, EPC performance, commissioning, quality assurance</td><td>Schedule variance; cost variance; first-time-right commissioning</td></tr>
                <tr><th scope="row">Grid and system integration</th><td>Connection planning, forecasting, storage, balancing and dispatch</td><td>Connection lead time; curtailment; forecast error; flexibility coverage</td></tr>
                <tr><th scope="row">Operations and maintenance</th><td>Reliability engineering, predictive maintenance, performance optimisation</td><td>Availability; forced outage rate; energy yield; O&amp;M cost per MW</td></tr>
                <tr><th scope="row">Customer and industrial value</th><td>Energy productivity, electrification, demand response, green procurement</td><td>Energy intensity; peak demand; cost per unit of output; emissions intensity</td></tr>
                <tr><th scope="row">People and ecosystem</th><td>Skills, supplier development, just transition, regulatory engagement</td><td>Critical-skill coverage; supplier readiness; local transition milestones</td></tr>
              </tbody>
            </table>
          </div>
          <p>Digital capabilities are an enabler across the architecture. Advanced forecasting, asset-performance analytics, digital twins, intelligent dispatch, predictive maintenance and automated energy management can improve utilisation and reduce operating cost. However, technology should follow process and decision redesign. A digital control tower that displays unreliable data or lacks authority to act will create visibility without value.</p>
        </ArticleSection>
        <ArticleSection number="09" id="leadership-scorecard" title="A leadership scorecard: measure transition value, not activity">
          <p>A transition scorecard should connect climate outcomes with operational and financial performance. It should distinguish between leading indicators, which reveal whether the system is becoming more capable, and lagging indicators, which confirm the results.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>A leadership scorecard for transition value</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Enterprise / system KPI</th><th scope="col">Why it matters</th></tr></thead>
              <tbody>
                <tr><th scope="row">Economics</th><td>Delivered energy cost; levelised cost by technology; cost of capital</td><td>Tests affordability and investment viability</td></tr>
                <tr><th scope="row">Reliability</th><td>Availability; outage minutes; reserve adequacy; curtailment rate</td><td>Tests whether cleaner energy remains dependable</td></tr>
                <tr><th scope="row">Capital productivity</th><td>Capex per MW; schedule variance; utilisation; project IRR</td><td>Tests whether capital is converted into operating value</td></tr>
                <tr><th scope="row">System integration</th><td>Grid connection lead time; storage duration; demand response capacity</td><td>Tests whether infrastructure keeps pace with generation</td></tr>
                <tr><th scope="row">Industrial competitiveness</th><td>Energy cost per unit of output; energy intensity; peak-to-average demand</td><td>Connects transition to productivity and margins</td></tr>
                <tr><th scope="row">Sustainability</th><td>Scope 1 and 2 emissions intensity; renewable electricity share; lifecycle impacts</td><td>Measures actual environmental outcomes</td></tr>
                <tr><th scope="row">Resilience</th><td>Supplier concentration; critical spares cover; fuel/import exposure</td><td>Tests vulnerability to external shocks</td></tr>
                <tr><th scope="row">People and communities</th><td>Skills readiness; redeployment; local supplier participation</td><td>Supports execution continuity and social legitimacy</td></tr>
              </tbody>
            </table>
          </div>
          <p>A common failure is to report capacity added, projects announced, renewable power procured or emissions targets published without showing whether the organisation has improved delivered cost, reliability, asset utilisation and cash generation. The scorecard must make the connection between activity and value explicit.</p>
        </ArticleSection>
        <ArticleSection number="10" id="ninety-day-agenda" title="The 90-day transition execution agenda">
          <p>The first 90 days should not attempt to solve every technology, regulatory or infrastructure issue. The objective is to create a fact base, identify value pools, resolve the most material bottlenecks and establish a delivery rhythm.</p>
          <ol className="ov-stages" aria-label="The 90-day transition execution agenda">
            <li>
              <span className="ov-stages__label">Days 1–30</span>
              <h4>Establish the fact base</h4>
              <p>Map energy use, generation and procurement; baseline cost, reliability and emissions; identify asset and contract exposure; assess grid and supplier dependencies</p>
              <p><strong>Expected outputs:</strong> Integrated energy baseline; transition risk map; priority asset and site list</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 31–60</span>
              <h4>Build the economic case</h4>
              <p>Model scenarios for price, demand, carbon, technology and financing; assess efficiency, renewables, storage and flexibility options; rank initiatives by value, risk and readiness</p>
              <p><strong>Expected outputs:</strong> Marginal abatement and cost curves; investment cases; prioritised portfolio; funding strategy</p>
            </li>
            <li>
              <span className="ov-stages__label">Days 61–90</span>
              <h4>Mobilise execution</h4>
              <p>Appoint workstream owners; define governance and decision rights; launch no-regret efficiency actions; initiate critical grid, procurement and commercial interventions; establish scorecard</p>
              <p><strong>Expected outputs:</strong> Funded roadmap; 12–24 month delivery plan; benefits baseline; monthly executive review</p>
            </li>
          </ol>
          <p>The first wave should normally include no-regret interventions: energy-efficiency improvements, better metering and data quality, procurement optimisation, load management, operational reliability and reduction of avoidable losses. These actions can release cash and organisational capacity to fund more capital-intensive transition initiatives.</p>
        </ArticleSection>
        <ArticleSection number="11" id="leadership-questions" title="Questions every energy leader should be asking">
          <ol className="ov-priorities">
            <li>What is our true delivered cost of energy, including network, balancing, backup and volatility—not just the generation tariff?</li>
            <li>Which parts of our energy portfolio create value at the time and location where demand is highest?</li>
            <li>Are grid, storage and flexibility investments keeping pace with generation additions?</li>
            <li>How sensitive are our projects to interest rates, offtaker credit quality, delays, curtailment and policy changes?</li>
            <li>Which industrial processes should be electrified, redesigned, made more efficient or supplied with alternative fuels?</li>
            <li>Are we building resilient supply chains for critical components, minerals, equipment and specialist skills?</li>
            <li>Do our transition targets translate into funded capital plans, accountable owners and operational KPIs?</li>
            <li>How will we manage the workforce, suppliers and regions affected by the transition?</li>
          </ol>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">CONCLUSION</p>
          <h2>The transition is an economic redesign <span>of the energy system</span></h2>
          <p className="ov-conclusion-tail">The energy transition is often framed as a contest between old and new technologies. That framing is too narrow. The real challenge is to redesign an energy system that is simultaneously affordable, reliable, sustainable and investable. Renewable generation has become highly competitive in many markets. Storage costs have fallen sharply. Capital is flowing towards clean energy and electrification. Yet the system still needs grids, flexible capacity, market reform, capable utilities, bankable contracts, resilient supply chains and industrial customers prepared to change how they consume energy.</p>
          <p className="ov-conclusion-tail">For India, the opportunity is significant: scale renewable capacity, improve energy security, build domestic industrial capability and strengthen the competitiveness of its manufacturing base. But the next phase will require a shift from capacity-led ambition to system-level execution. Success will depend on the quality of project economics, the productivity of capital, the resilience of infrastructure and the ability to convert technology into dependable operating performance.</p>
          <p className="ov-conclusion-tail ov-conclusion-strong">The most important question for leaders is therefore not whether the transition is necessary. It is whether their organisations are building the commercial, operational and institutional capabilities to make it work. The winners will be those that treat energy not as a commodity cost or a sustainability disclosure, but as a strategic system that shapes resilience, productivity, competitiveness and long-term value.</p>
        </section>

        <section className="ov-help" aria-label="Arête Partners">
          <p className="ov-signoff"><strong>Arête Partners</strong></p>
          <p className="ov-tagline">Strategy • Execution • Results</p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>

        <section className="ov-references" aria-labelledby="references">
          <h2 id="references">References and data notes</h2>
          <ol>
            <li>International Energy Agency (2025), World Energy Investment 2025 – Executive Summary. <a href="https://www.iea.org/reports/world-energy-investment-2025/executive-summary" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>International Energy Agency (2025), World Energy Investment 2025 – India. <a href="https://www.iea.org/reports/world-energy-investment-2025/india" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>International Renewable Energy Agency (2025), Renewable Power Generation Costs in 2024 – Executive Summary and Digital Report. <a href="https://www.irena.org/Publications/2025/Jul/Renewable-Power-Generation-Costs-in-2024" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Government of India, Press Information Bureau (5 February 2026), Non-Fossil Fuel Share in Total Installed Power Capacity. <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223720&lang=2&reg=48" target="_blank" rel="noreferrer">View source</a>.</li>
            <li>Government of India, Press Information Bureau (9 August 2026), India Achieves Landmark 300 GW Non-Fossil Fuel Power Capacity. <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296782&lang=1&reg=48" target="_blank" rel="noreferrer">View source</a>.</li>
          </ol>
          <p><strong>Data note.</strong> Global investment figures are IEA estimates for 2025, not final audited outturns. Renewable LCOE and storage cost figures refer to IRENA&apos;s 2024 dataset and are global weighted averages unless otherwise stated. Indian installed-capacity figures are official point-in-time snapshots; installed capacity should not be confused with actual generation, availability or electricity supplied. Currency values are nominal as reported by the cited sources.</p>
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

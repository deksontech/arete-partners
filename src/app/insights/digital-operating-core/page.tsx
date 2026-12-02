import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import "../insight-article.css";

export const metadata = {
  title: "Digital Operating Core: From ERP Backbone to Intelligent Manufacturing Operations",
  description:
    "Moving beyond transaction-led systems to build manufacturing enterprises that connect data, technology, intelligence and people to deliver measurable business performance.",
  alternates: { canonical: "/insights/digital-operating-core" },
};

const sections = [
  ["01", "The real challenge: Having digital systems without connected intelligence", "challenge"],
  ["02", "The Digital Operating Core: An integrated approach to intelligent operations", "digital-operating-core"],
  ["03", "The four capabilities: Connecting information, intelligence and execution", "four-capabilities"],
  ["04", "Bringing the four capabilities together: From technology integration to operational intelligence", "together"],
  ["05", "The pragmatic path: Building the Digital Operating Core in phases", "pragmatic-path"],
  ["06", "Measuring what matters: Connecting digital investment with business performance", "measuring"],
  ["07", "The leadership agenda: What manufacturing organisations need to get right", "leadership-agenda"],
  ["08", "The road ahead: From connected factories to intelligent enterprises", "road-ahead"],
] as const;

export default function DigitalOperatingCoreArticle() {
  return <div className="article-page arete-article ap-article ov-article ov-article--long-title">
    <section className="article-hero">
      <Image src="/assets/insights-digital-operating-core-hero.jpg" alt="An engineer with a tablet in front of a holographic factory model connected to icons for sensing, simulation, AI and connected workers" fill priority sizes="100vw"/>
      <div className="article-hero-shade"/>
      <div className="article-hero-inner">
        <Link className="article-back" href="/insights"><ArrowLeft/> Back to Insights</Link>
        <p className="article-label">DIGITAL OPERATING CORE · INTELLIGENT MANUFACTURING · OPERATIONS</p>
        <h1>Digital Operating Core: <span>From ERP Backbone to Intelligent Manufacturing Operations</span></h1>
        <div className="article-byline"><span><b>Arête Partners</b> | Perspectives</span><i/><span><Clock3/> 20 minute read</span></div>
      </div>
    </section>

    <div className="article-shell">
      <aside className="article-toc">
        <p>IN THIS ARTICLE</p>
        <nav>{sections.map(([number,title,id])=><a key={id} href={`#${id}`}><i>{number}</i><span>{title}</span></a>)}</nav>
      </aside>

      <article className="article-content">
        <section className="article-summary ov-intro" aria-label="Introduction">
          <p className="ov-standfirst"><em>Moving beyond transaction-led systems to build manufacturing enterprises that connect data, technology, intelligence and people to deliver measurable business performance.</em></p>
          <p>For decades, Enterprise Resource Planning (ERP) systems have served as the backbone of manufacturing organisations, bringing discipline, standardisation and visibility to processes that were traditionally managed through fragmented systems and disconnected functional activities. By integrating procurement, production planning, inventory, logistics, finance and other business functions into a common transactional environment, ERP transformed the way manufacturers planned resources, coordinated activities and exercised operational control. It provided a common information foundation for the enterprise and enabled leadership teams to establish greater consistency across business units, manufacturing locations and supply networks. For many organisations, ERP was the first major step towards creating an integrated operating environment.</p>
          <p>However, the manufacturing landscape in which these systems were originally deployed has changed considerably. Markets are more volatile, customer expectations are evolving rapidly, supply chains are increasingly interconnected and production environments are becoming more technology-intensive. Manufacturers are expected to respond to changing demand, improve asset utilisation, maintain quality, optimise energy consumption and protect profitability while managing greater operational complexity. These expectations require an operating environment that can do considerably more than record transactions, consolidate information and generate periodic reports.</p>
          <p>Although modern ERP platforms have evolved significantly, many manufacturing organisations continue to operate with information distributed across ERP, Manufacturing Execution Systems (MES), Supervisory Control and Data Acquisition (SCADA), equipment-level applications, spreadsheets and other specialised systems. Consequently, information may be available across the enterprise without necessarily being connected in a way that enables timely and effective decision-making. Production planners may have visibility into orders and material availability but limited insight into emerging machine constraints. Maintenance teams may receive equipment alerts without understanding the potential impact on production schedules and customer commitments. Quality teams may identify defects after they occur without having sufficient insight into the process conditions that could have prevented them.</p>
          <p>This creates an important distinction between an organisation that is digitally connected and one that is digitally intelligent. Connectivity enables information to move across systems, whereas intelligence enables organisations to interpret that information, anticipate potential outcomes and make better decisions. The next stage of manufacturing transformation is therefore not about replacing ERP or introducing another standalone technology platform. It is about connecting the enterprise&apos;s existing digital investments with operational data, analytical capabilities, technology and human expertise so that information can translate into timely decisions and effective execution.</p>
          <p>This is the context in which we introduce the <strong>Digital Operating Core (DOC)</strong> as an Arête Partners perspective on the evolution of manufacturing operating models. We view it as the integration of four essential capabilities — <strong>Sense, Simulate, Decide and Execute</strong> — that help manufacturing organisations move from managing transactions and monitoring performance towards anticipating operational challenges and responding intelligently. The emphasis is not on inventing new technologies, but on orchestrating established digital capabilities into a coherent operating environment that delivers measurable business value.</p>
        </section>

        <ArticleSection number="01" id="challenge" title="The real challenge: Having digital systems without connected intelligence">
          <p>Manufacturing organisations have invested significantly in ERP modernisation, production automation, equipment connectivity and business intelligence. Yet, the presence of multiple digital platforms does not automatically create an intelligent manufacturing enterprise. In many cases, technology investments have evolved independently, with each function implementing systems to address its immediate requirements. Procurement may have its own planning applications, production teams may rely on MES platforms, maintenance may use specialised asset management systems and quality teams may operate separate inspection and analytics applications. While these investments improve individual processes, they can also create new integration challenges and limit the ability to understand performance across the entire value chain.</p>
          <p>The consequences become particularly visible when an operational issue affects multiple functions. A machine breakdown, for example, is not simply a maintenance problem. It can influence production schedules, material requirements, labour allocation, inventory levels, customer delivery commitments and ultimately profitability. If information remains fragmented, teams may respond to the immediate issue without fully understanding its wider business implications. The same challenge applies to quality deviations, energy inefficiencies and supply disruptions, where the ability to connect operational information with business priorities can significantly influence the quality and speed of management decisions.</p>
          <p>Another important concern is the tendency to evaluate digital transformation through the number of systems implemented, dashboards developed or machines connected. These indicators may demonstrate technology adoption, but they do not necessarily establish whether the organisation is becoming more productive, responsive or profitable. A connected machine that generates data without triggering useful insight or action may add little operational value. Similarly, an advanced analytics platform that operates independently of production planning and frontline execution may remain an isolated technology investment.</p>
          <p>The underlying challenge is therefore one of operating model design. Organisations need to establish how information should flow, how decisions should be made, how technology should support employees and how performance should be measured across functions. This requires a shift from viewing digital transformation as a collection of technology projects towards treating it as a redesign of the way manufacturing operations work.</p>
          <PullQuote>The important question is no longer how many digital systems we have implemented, but how effectively those systems help us understand operational performance, anticipate problems and translate decisions into business outcomes.</PullQuote>
        </ArticleSection>
        <ArticleSection number="02" id="digital-operating-core" title="The Digital Operating Core: An integrated approach to intelligent operations">
          <p>The Digital Operating Core is our proposed way of thinking about how manufacturing organisations can connect their existing digital infrastructure with the capabilities required for intelligent operations. It is not intended to be a replacement for ERP, MES or SCADA, nor should it be interpreted as a single software product. Instead, it represents an integrated operating architecture in which enterprise systems, operational technologies, data platforms, analytical applications and workforce capabilities work together to support better decisions and more effective execution.</p>
          <p>At the foundation, ERP continues to provide the transactional backbone for managing enterprise resources and business processes. MES and SCADA provide visibility into production execution, equipment performance and process conditions, while Industrial IoT technologies enable additional information to be captured from machines, sensors and connected assets. Data integration and analytics capabilities bring relevant information together, allowing artificial intelligence and other analytical models to identify patterns, predict deviations and support decision-making. Digital twins and simulation tools enable organisations to evaluate alternative scenarios, while connected worker platforms help translate information and recommendations into actions on the shop floor.</p>
          <p>The distinction lies in how these capabilities are orchestrated. Rather than allowing individual technologies to operate as disconnected applications, the Digital Operating Core focuses on creating a continuous relationship between operational information, analytical insight, management decisions and frontline execution. A production constraint identified through machine data, for example, can be evaluated against the production plan, material availability and customer priorities. Alternative schedules can then be assessed, their operational implications understood and the appropriate actions communicated to the relevant teams.</p>
          <p>Our perspective is organised around four interconnected capabilities. Each addresses a specific part of the manufacturing decision and execution cycle, and together they provide a practical foundation for developing intelligent manufacturing operations.</p>
          <figure className="article-infographic ov-figure">
            <Image src="/assets/insights-digital-operating-core-framework.jpg" alt="The Arête Partners Digital Operating Core perspective: 01 Sense, connect and understand operational conditions; 02 Simulate, model scenarios and evaluate alternatives; 03 Decide, convert information into intelligent decisions; 04 Execute, enable people to translate insight into action. An interconnected operating cycle, supported by ERP, MES, SCADA, industrial data and digital technologies." width={1327} height={664} sizes="(max-width: 900px) 100vw, 860px"/>
          </figure>
        </ArticleSection>
        <ArticleSection number="03" id="four-capabilities" title="The four capabilities: Connecting information, intelligence and execution">
          <div className="ov-pillar-head">
            <span>Capability 3.1</span>
            <h3>Sense</h3>
            <p>Establishing visibility across the manufacturing value chain</p>
          </div>
          <p>The starting point for intelligent manufacturing is the ability to understand what is happening across the operation. While most manufacturers collect information through production systems, machine monitoring, quality applications and enterprise platforms, the real challenge is to bring relevant information together in a manner that provides a reliable picture of operational performance. A machine may report its running time, a production system may capture output and a quality application may record defects, but unless these data points can be interpreted together, the organisation may struggle to understand the underlying reasons for performance variation.</p>
          <p>The sensing capability focuses on establishing this connected view of the manufacturing environment. It brings together information from equipment, sensors, production processes, maintenance activities, quality systems and enterprise applications to create visibility into critical operating parameters. These may include equipment availability, production output, cycle times, changeover performance, energy consumption, material movement, process deviations and quality losses. More importantly, the objective is to understand how these variables influence one another rather than viewing them as independent performance indicators.</p>
          <p>For example, a reduction in production output may initially appear to be an equipment availability issue. However, a more integrated view may reveal that the underlying cause is a combination of longer changeover times, material shortages, process variation or maintenance delays. By connecting information across these activities, management teams can investigate the actual causes of performance losses rather than relying on isolated reports or assumptions.</p>
          <p>For manufacturing leaders, the value of sensing lies in moving from periodic visibility towards a more continuous understanding of operational conditions. It creates the foundation for identifying deviations earlier, prioritising attention and ensuring that decisions are based on relevant and reliable information.</p>
          <LeadershipQuestion>Do we have visibility into what is happening across our operations, or are we still depending on fragmented information to understand performance?</LeadershipQuestion>
          <div className="ov-pillar-head">
            <span>Capability 3.2</span>
            <h3>Simulate</h3>
            <p>Evaluating decisions before making physical changes</p>
          </div>
          <p>Once an organisation has established reliable operational visibility, the next opportunity is to understand what may happen under different operating conditions. Manufacturing decisions frequently involve competing priorities, and changes in one part of the operation can have consequences elsewhere. A production line may need to be reconfigured to accommodate a new product, an equipment breakdown may require production to be transferred to another facility, or a supplier delay may necessitate changes to the production sequence. Making such decisions without understanding their wider implications can result in additional costs, capacity constraints and delivery disruptions.</p>
          <p>Digital twins and simulation technologies provide an opportunity to evaluate these situations before implementing changes in the physical environment. A digital twin can represent a physical asset, process or manufacturing system using relevant data and models, enabling engineers and operational teams to study its behaviour, evaluate alternatives and understand potential outcomes. Depending on the application, it may support equipment-level analysis, production-flow simulation, capacity planning, process optimisation or broader value-chain scenarios.</p>
          <p>Consider a manufacturing organisation planning to introduce a new production line. Rather than relying exclusively on conventional capacity calculations, the organisation could use simulation to evaluate alternative layouts, material movement, equipment utilisation, workforce requirements and production sequencing. Similarly, a manufacturer facing capacity constraints could evaluate whether production should be redistributed across existing lines, whether additional shifts are required or whether a change in production sequencing would improve throughput.</p>
          <p>The important distinction is that a digital twin is not simply a three-dimensional representation of a factory. Its value comes from the ability to use models, data and simulation to understand relationships and evaluate potential decisions. Organisations do not necessarily need to begin with a complete digital representation of their manufacturing network. A focused model addressing a critical bottleneck or high-value production process can often provide a more practical starting point.</p>
          <LeadershipQuestion>Are we making important operational changes through trial and error, or do we have the ability to evaluate their potential consequences before committing resources?</LeadershipQuestion>
          <div className="ov-pillar-head">
            <span>Capability 3.3</span>
            <h3>Decide</h3>
            <p>Turning operational information into intelligent recommendations</p>
          </div>
          <p>The third capability focuses on converting operational information and simulation outputs into better decisions. Manufacturing organisations have traditionally relied on historical reports, engineering experience, planning rules and management judgement to manage production, maintenance and quality. These approaches continue to be essential, but advances in artificial intelligence, machine learning and advanced analytics create opportunities to improve the speed, consistency and quality of decision-making.</p>
          <p>AI-enabled production scheduling, for example, can evaluate multiple variables such as machine availability, setup times, production priorities, workforce skills, material constraints and delivery commitments to recommend more effective production sequences. Instead of relying exclusively on fixed schedules, planners can assess alternative options as operating conditions change. Similarly, predictive quality models can analyse process parameters, historical production information and inspection data to identify patterns associated with potential defects, allowing quality teams to investigate and intervene earlier.</p>
          <p>Predictive maintenance offers another important application. By analysing equipment performance data, vibration patterns, temperature variations and maintenance history, organisations can identify abnormal operating behaviour and assess potential equipment risks. This can help maintenance teams prioritise interventions and coordinate maintenance activities with production requirements, rather than relying entirely on fixed schedules or responding only after failures occur.</p>
          <p>However, the effectiveness of AI in manufacturing depends on much more than the availability of algorithms. The quality, consistency and relevance of operational data are critical, as are process understanding, model validation and the ability of employees to interpret and act on recommendations. In high-consequence manufacturing environments, appropriate human oversight, explainability, cybersecurity and reliability must remain integral to the design.</p>
          <p>The objective is not to transfer every decision to an algorithm. It is to enable employees and management teams to make more informed decisions by combining operational experience with relevant analytical insights. Technology should improve the quality of judgement, not eliminate accountability.</p>
          <LeadershipQuestion>Are our teams using operational data to anticipate problems and evaluate alternatives, or are we primarily analysing performance after the event?</LeadershipQuestion>
          <div className="ov-pillar-head">
            <span>Capability 3.4</span>
            <h3>Execute</h3>
            <p>Empowering people to translate intelligence into performance</p>
          </div>
          <p>The final capability is execution, because even the most sophisticated analytical models deliver limited value if their recommendations do not translate into action on the shop floor. Manufacturing performance ultimately depends on the ability of people, processes and equipment to work together. Digital transformation must strengthen this relationship rather than create another layer of technology that employees are expected to manage.</p>
          <p>Connected Worker Platforms provide an important mechanism for bridging this gap. By integrating digital standard operating procedures, mobile applications, augmented reality guidance, maintenance instructions, training content and performance information, these platforms can make relevant knowledge accessible to operators, technicians and supervisors at the point of work. Employees can receive instructions, record operational information, report deviations and access guidance without depending entirely on paper-based documentation or informal communication.</p>
          <p>For example, a maintenance technician responding to an equipment issue could access digital maintenance instructions, review equipment history, receive guidance on the required intervention and record the completion of the activity through a connected platform. Similarly, an operator performing a complex assembly task could use visual guidance and digital work instructions to improve consistency and reduce dependence on informal knowledge transfer.</p>
          <p>These capabilities are particularly relevant in manufacturing environments where technical skills are in short supply, workforce experience varies and production processes are becoming increasingly complex. Digital tools can help standardise execution, accelerate learning and make operational knowledge more accessible across shifts and locations.</p>
          <p>However, connected workers are not simply employees equipped with tablets, mobile applications or augmented reality devices. The larger opportunity is to redesign how information, decisions and responsibilities flow through daily operations. Employees should know what needs attention, why it matters, what action is expected and how the outcome will be measured. Supervisors should be able to focus on problem-solving and improvement rather than spending disproportionate time coordinating information manually.</p>
          <p>Technology becomes an enabler of human performance, allowing employees to concentrate more effectively on problem-solving, continuous improvement and operational decision-making.</p>
          <LeadershipQuestion>Are our digital investments making frontline employees more capable of solving problems and improving performance, or simply giving them more information to manage?</LeadershipQuestion>
        </ArticleSection>
        <ArticleSection number="04" id="together" title="Bringing the four capabilities together: From technology integration to operational intelligence">
          <p>The real potential of the Digital Operating Core emerges when Sense, Simulate, Decide and Execute operate as an interconnected cycle rather than as independent technology investments. Operational information is captured through connected systems, analysed to understand emerging conditions, evaluated through predictive models and simulations, and translated into actions through management teams and frontline employees. The outcomes of these actions then generate additional information, enabling the organisation to learn and improve continuously.</p>
          <p>Consider a manufacturing facility experiencing recurring production interruptions. Through the sensing capability, equipment information and production data identify an emerging performance deviation. The organisation then uses its simulation capability to evaluate the likely impact on production schedules, capacity and customer delivery commitments. Analytical models help assess alternative production sequences and identify the most appropriate response. The planner reviews the recommendations, considers operational priorities and communicates the revised plan to the relevant teams through connected workflows. As the revised plan is executed, production and maintenance information feeds back into the operating environment, improving the organisation&apos;s ability to manage similar situations in the future.</p>
          <p>This example illustrates why the Digital Operating Core should not be treated as another technology implementation programme. Its purpose is to reduce the time and effort required to move from identifying an operational issue to understanding its implications, making an informed decision and executing the appropriate response.</p>
          <p>The following table translates the four capabilities into practical manufacturing applications.</p>
          <div className="ov-table-wrap ov-table-wrap--wide">
            <table className="ov-table">
              <caption>Applying the four capabilities in manufacturing</caption>
              <thead><tr><th scope="col">Capability</th><th scope="col">Technology enablers</th><th scope="col">Manufacturing applications</th><th scope="col">Intended business value</th></tr></thead>
              <tbody>
                <tr><th scope="row">Sense</th><td>IoT, MES, SCADA, data integration</td><td>Equipment monitoring, process visibility, production tracking</td><td>Better visibility and earlier identification of deviations</td></tr>
                <tr><th scope="row">Simulate</th><td>Digital twins, simulation models, process modelling</td><td>Capacity planning, layout optimisation, production-flow analysis</td><td>Better planning and reduced decision risk</td></tr>
                <tr><th scope="row">Decide</th><td>AI, machine learning, advanced analytics</td><td>Predictive maintenance, quality prediction, adaptive scheduling</td><td>Better decisions and improved operational responsiveness</td></tr>
                <tr><th scope="row">Execute</th><td>Connected worker platforms, digital SOPs, mobile workflows</td><td>Digital work instructions, maintenance execution, frontline problem-solving</td><td>Consistent execution and stronger workforce effectiveness</td></tr>
              </tbody>
            </table>
          </div>
          <p>The technology enablers listed above are established industry capabilities. The Arête Partners contribution is the way we bring them together through a business-led operating perspective that connects information, decisions and execution.</p>
        </ArticleSection>
        <ArticleSection number="05" id="pragmatic-path" title="The pragmatic path: Building the Digital Operating Core in phases">
          <p>Not every manufacturing organisation has the resources, technology infrastructure or data maturity required to implement advanced digital capabilities across its entire operation. This is particularly relevant for MSMEs and mid-sized manufacturers, where investment priorities often compete with immediate requirements around capacity, working capital, quality and customer delivery. However, the absence of a sophisticated technology infrastructure should not become a reason to postpone digital transformation.</p>
          <p>The Digital Operating Core should be developed progressively, beginning with clearly defined operational problems and building capabilities in line with business priorities. An organisation experiencing recurring equipment downtime, for example, may benefit more from establishing reliable machine data and improving maintenance visibility than from immediately investing in a sophisticated digital twin platform. Similarly, a manufacturer facing high production variability may achieve meaningful progress by improving production reporting, identifying the sources of process variation and introducing structured analytical routines before moving towards AI-enabled scheduling.</p>
          <p>The important principle is to begin with the business problem rather than the technology available in the market. Each investment should address an identifiable performance gap, have clear ownership and establish a measurable connection to operational or financial outcomes.</p>
          <p className="ov-label">A five-stage implementation roadmap</p>
          <ol className="ov-stages" aria-label="A five-stage implementation roadmap">
            <li>
              <span className="ov-stages__label">Stage 1</span>
              <h4>Digitise the foundation</h4>
              <p>Establish reliable information capture across critical production processes. Begin with machine data, production output, downtime, quality and inventory visibility. Standardise key performance definitions and reduce dependence on fragmented manual reporting.</p>
            </li>
            <li>
              <span className="ov-stages__label">Stage 2</span>
              <h4>Connect the operating environment</h4>
              <p>Improve information flow between equipment, production systems and enterprise applications. Establish appropriate integration, data standards and governance so that operational information can be interpreted consistently across functions.</p>
            </li>
            <li>
              <span className="ov-stages__label">Stage 3</span>
              <h4>Introduce analytics and intelligence</h4>
              <p>Use business intelligence and analytical tools to understand trends, identify performance losses and investigate recurring problems. Progress towards predictive maintenance, quality analytics and AI-assisted production planning where data readiness and business value justify the investment.</p>
            </li>
            <li>
              <span className="ov-stages__label">Stage 4</span>
              <h4>Simulate and empower execution</h4>
              <p>Introduce focused digital twins or simulation models for selected production processes. Provide operators and technicians with digital work instructions, mobile access to information and connected workflows.</p>
            </li>
            <li>
              <span className="ov-stages__label">Stage 5</span>
              <h4>Integrate and continuously improve</h4>
              <p>Connect the different capabilities into a cohesive operating environment, strengthen governance and data quality, monitor business outcomes and expand successful applications across additional production lines, facilities and business units.</p>
            </li>
          </ol>
          <p>The sequence is intended as a practical guide rather than a rigid technology maturity model. Organisations may already possess capabilities across several stages, and the starting point will depend on their existing infrastructure and business requirements. What matters is that each stage delivers tangible improvement while preparing the organisation for the next level of digital maturity.</p>
          <p>For MSMEs, this may mean beginning with a limited number of connected machines, digital production dashboards and mobile-based work instructions. For larger manufacturing enterprises, it may involve integrating existing ERP and MES investments, establishing common data architecture and scaling AI applications across multiple facilities. The underlying principle remains the same: develop digital capabilities in proportion to business value and organisational readiness.</p>
        </ArticleSection>
        <ArticleSection number="06" id="measuring" title="Measuring what matters: Connecting digital investment with business performance">
          <p>One of the most important considerations in developing a Digital Operating Core is ensuring that technology investments translate into measurable business outcomes. Manufacturing organisations sometimes evaluate digital transformation through the number of systems implemented, machines connected, dashboards developed or employees trained. While these indicators help measure adoption, they do not necessarily demonstrate whether the organisation has become more productive, responsive or profitable.</p>
          <p>A more meaningful approach is to connect each digital initiative with a clearly defined operational or financial outcome. For example, an investment in machine connectivity should be evaluated through its contribution to equipment visibility, reduced downtime or improved maintenance planning. AI-enabled scheduling should be assessed through improvements in schedule adherence, throughput, changeover performance and delivery reliability. Similarly, digital work instructions should be evaluated through their impact on process consistency, training effectiveness and the reduction of execution errors.</p>
          <p className="ov-label">The measurement framework should cover four dimensions:</p>
          <div className="ov-table-wrap">
            <table className="ov-table">
              <caption>The measurement framework should cover four dimensions</caption>
              <thead><tr><th scope="col">Performance dimension</th><th scope="col">Illustrative measures</th></tr></thead>
              <tbody>
                <tr><th scope="row">Operational excellence</th><td>OEE, throughput, cycle time, downtime and schedule adherence</td></tr>
                <tr><th scope="row">Quality and reliability</th><td>First-pass yield, defect rates, rework and process variation</td></tr>
                <tr><th scope="row">Workforce effectiveness</th><td>Training time, skill coverage, digital adoption and productivity</td></tr>
                <tr><th scope="row">Financial and resource performance</th><td>Cost per unit, inventory, energy intensity and maintenance costs</td></tr>
              </tbody>
            </table>
          </div>
          <p>These measures should be established against an agreed baseline, with clear ownership and defined improvement targets. It is equally important to distinguish between the direct impact of a digital intervention and improvements resulting from other operational changes. This ensures that the business case remains credible and that leadership teams can make informed decisions about where further investment is justified.</p>
          <p>Ultimately, the Digital Operating Core should be judged by its ability to improve the quality of decisions, strengthen operational performance and contribute to sustainable business value, rather than by the sophistication of the technology deployed.</p>
        </ArticleSection>
        <ArticleSection number="07" id="leadership-agenda" title="The leadership agenda: What manufacturing organisations need to get right">
          <p>The transition towards intelligent operations is not exclusively a technology challenge. It requires leadership teams to rethink how the organisation is structured, how decisions are made and how technology investments are prioritised. A connected operating environment will deliver limited value if business functions continue to work in silos, if data ownership remains unclear or if employees are not equipped to interpret and act on the information available to them.</p>
          <p>Leadership teams therefore need to focus on five interconnected priorities.</p>
          <p className="ov-priority-para">First, digital transformation must be anchored in business strategy. The organisation should be clear about the outcomes it expects from technology investments, whether these relate to growth, profitability, productivity, customer responsiveness or resilience. This prevents technology programmes from becoming disconnected from the priorities of the business.</p>
          <p className="ov-priority-para">Second, the organisation needs a strong foundation for data governance and integration. Inconsistent data definitions, fragmented applications and unreliable information can undermine even the most sophisticated analytical models. Establishing clear ownership, appropriate access controls, cybersecurity and common data standards is therefore essential.</p>
          <p className="ov-priority-para">Third, technology investments need to be accompanied by process redesign. Automating an inefficient process or digitising a fragmented workflow may simply reproduce existing problems in a digital environment. The opportunity is to simplify processes, clarify decision rights and redesign workflows before scaling technology.</p>
          <p className="ov-priority-para">Fourth, people and capabilities must remain central to the transformation. Manufacturing organisations need employees who understand both the operating process and the digital tools supporting it. This requires investment in digital literacy, analytical capabilities, engineering knowledge and change management, alongside the development of leaders who can bring technology and operational priorities together.</p>
          <p className="ov-priority-para">Finally, governance must connect technology deployment with business performance. Each major initiative should have a business owner, defined outcomes, appropriate risk controls and a mechanism for reviewing results. This ensures that digital transformation remains a continuous business improvement agenda rather than a series of disconnected implementation projects.</p>
          <p>The organisations that address these priorities together will be better positioned to convert digital investments into sustainable operating advantages.</p>
        </ArticleSection>
        <ArticleSection number="08" id="road-ahead" title="The road ahead: From connected factories to intelligent enterprises">
          <p>Manufacturing transformation is entering a phase in which competitive advantage will increasingly depend on how effectively organisations connect their digital infrastructure with operational decision-making and human capability. ERP systems will continue to provide the transactional foundation, but their value will be amplified by the ability to connect them with production technologies, operational data, artificial intelligence, digital twins and connected workers.</p>
          <p>The future manufacturing enterprise will not be defined simply by the number of technologies it adopts, but by how effectively those technologies work together to improve the way the organisation senses, understands and responds to change. A factory with advanced automation but fragmented information may struggle to achieve its full potential, just as an organisation with sophisticated analytics but limited execution discipline may fail to translate insight into business value.</p>
          <p>The Digital Operating Core offers a practical way to bring these elements together. It encourages organisations to think beyond individual technology implementations and focus on the operating capabilities required to deliver intelligent manufacturing. It also reinforces an important principle: digital transformation is as much about redesigning processes, building workforce capabilities and establishing effective governance as it is about deploying technology.</p>
          <p>For manufacturing leaders, the priority should therefore be to move from asking which digital platform to implement towards understanding which operational decisions need to improve, what information is required to support those decisions and how the organisation can translate better intelligence into consistent execution.</p>
          <p>The competitive advantage will increasingly belong to organisations that can connect their systems, people and processes into an operating environment that continuously learns, anticipates and adapts.</p>
        </ArticleSection>

        <section className="article-conclusion">
          <p className="article-eyebrow">A CLOSING THOUGHT</p>
          <p>The manufacturing enterprise of the future will not be defined by its ERP system, its automation infrastructure or the sophistication of its dashboards in isolation. Its real strength will come from the ability to connect data, technology, people and processes into an operating environment that continuously learns, anticipates and adapts.</p>
          <h2>ERP provides the backbone. Intelligence provides the foresight. People turn insight into performance.</h2>
          <p className="ov-conclusion-tail">The Digital Operating Core brings them together — transforming manufacturing operations from systems that record what has happened into enterprises better equipped to understand what is happening, anticipate what may happen next and act with greater confidence.</p>
        </section>

        <section className="ov-help" aria-labelledby="how-we-help">
          <p className="article-eyebrow">HOW ARÊTE PARTNERS CAN HELP</p>
          <h2 id="how-we-help" className="ov-sr-only">How Arête Partners can help</h2>
          <p>At Arête Partners, we work with manufacturing leadership teams to translate digital ambition into practical operating capabilities and measurable business outcomes. Our approach brings together technology-enabled transformation, Industry 4.0 adoption, process digitisation, automation, analytics and operational excellence to help organisations move beyond isolated technology investments towards integrated, intelligent operations.</p>
          <p>We help organisations assess digital maturity, identify high-value transformation opportunities, define target operating models, prioritise technology interventions and develop implementation roadmaps that connect business strategy with operational execution. Our focus is on ensuring that technology investments address real business challenges, strengthen organisational capabilities and deliver measurable improvements in productivity, quality, cost and responsiveness.</p>
          <p className="ov-help__focus"><strong>Our focus is not simply on making operations digital. It is on making them more intelligent, responsive and capable of delivering sustainable performance.</strong></p>
          <p className="ov-signoff"><strong>Arête Partners — From Potential to Performance.</strong></p>
          <Link className="ov-help__cta" href="/contact-us">Talk to us <ArrowRight/></Link>
        </section>

        <section className="ov-references" aria-labelledby="references">
          <h2 id="references">References and further reading</h2>
          <p>The following publications provide technical and industry context for the concepts discussed in this article. The Digital Operating Core and its four-capability structure are presented as the Arête Partners perspective; the references below support the underlying technologies and established manufacturing practices.</p>
          <ol>
            <li>Shao, G. and Helu, M. (2020). <em>Framework for a Digital Twin in Manufacturing: Scope and Requirements</em>. Manufacturing Letters, 24.</li>
            <li>Shao, G. (2021). <em>Use Case Scenarios for Digital Twin Implementation Based on ISO 23247</em>. NIST Advanced Manufacturing Series 400-2.</li>
            <li>Lin, S-W., Watson, K., Shao, G., Stojanovic, L. and Zarkout, B. (2023). <em>Digital Twin Core Conceptual Models and Services</em>. Industrial Internet Consortium Technical Report.</li>
            <li>Shao, G. (2024). <em>Manufacturing Digital Twin Standards</em>. International Conference on Engineering Digital Twins.</li>
            <li>Vogl, G., Cornelius, A. and Jia, X. (2026). <em>Roadmap on Artificial Intelligence and Machine Learning for Smart Manufacturing</em>. NIST / IOP Publishing.</li>
            <li>PwC (2026). <em>Connected Plants Push Industrial Manufacturing Beyond ERP</em>. An industry perspective on ERP-centric architectures and connected manufacturing intelligence.</li>
          </ol>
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
  return <aside className="ov-question"><strong>The leadership question</strong><p>{children}</p></aside>;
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

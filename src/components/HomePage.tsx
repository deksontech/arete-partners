import Image from "next/image";
import Link from "next/link";
import { AreteIcon, type AreteIconName } from "./AreteIcon";
import { CoreOfferings } from "./CoreOfferings";
import { HomeHeroCarousel } from "./HomeHeroCarousel";
import { HomePromiseStrip } from "./HomePromiseStrip";

const apartItems = [
  { num: "01", title: "Strategy + Execution", body: "We bridge the gap between boardroom vision and frontline results by combining a deep industry approach with our proprietary methodology.", icon: "target" as const },
  { num: "02", title: "Integrated Approach", body: "Linking revenue growth, operational efficiency, and people impact into one connected transformation model.", icon: "network" as const },
  { num: "03", title: "Tech-First, Human-Centric", body: "Leveraging digital tools to accelerate business performance without losing the human touch.", icon: "digital" as const },
  { num: "04", title: "Proven Methodologies", body: "Lean, Industry 4.0, ESG, and Agile execution frameworks designed for measurable and sustainable transformation.", icon: "system" as const },
];

const stats = [
  { value: "500+", label: "Years of collective consulting experience", icon: "audience" as const },
  { value: "20+", label: "Years average partner experience", icon: "leader" as const },
  { value: "4", label: "Global locations", icon: "globe" as const },
  { value: "200+", label: "Clients served", icon: "handshake" as const },
];

const clientLogos = [
  { name: "AlliedSignal", src: "/assets/client-logos/allied-signal.png" },
  { name: "Quality Council of India", src: "/assets/client-logos/qci.png" },
  { name: "Honeywell", src: "/assets/client-logos/honeywell.png" },
  { name: "Maruti Suzuki", src: "/assets/client-logos/maruti-suzuki.svg" },
  { name: "GE", src: "/assets/client-logos/ge.png" },
  { name: "AXA", src: "/assets/client-logos/axa.svg" },
  { name: "Shriram Pistons & Rings", src: "/assets/client-logos/shriram-pistons-rings.png" },
  { name: "HCLTech", src: "/assets/client-logos/hcltech.svg" },
  { name: "MAX Healthcare", src: "/assets/client-logos/max-healthcare.png" },
  { name: "Airtel", src: "/assets/client-logos/airtel.svg" },
  { name: "Pramerica Life Insurance", src: "/assets/client-logos/pramerica.png" },
  { name: "Genpact", src: "/assets/client-logos/genpact.svg" },
  { name: "GAIL", src: "/assets/client-logos/gail.svg" },
  { name: "Cigna", src: "/assets/client-logos/cigna.png" },
  { name: "ITC Hotels", src: "/assets/client-logos/itc-hotels.svg" },
  { name: "Carrier", src: "/assets/client-logos/carrier.png" },
  { name: "Aviva", src: "/assets/client-logos/aviva.svg" },
  { name: "Escorts Kubota", src: "/assets/client-logos/escorts-kubota.svg" },
  { name: "LG Electronics", src: "/assets/client-logos/lg-electronics.png" },
  { name: "Chubb", src: "/assets/client-logos/chubb.svg" },
  { name: "Kerala State Electricity Board", src: "/assets/client-logos/kseb.svg" },
  { name: "Samsung", src: "/assets/client-logos/samsung.png" },
  { name: "Sterlite Technologies", src: "/assets/client-logos/sterlite-technologies.png" },
  { name: "Axis Max Life Insurance", src: "/assets/client-logos/axis-max-life.svg" },
  { name: "Aptara", src: "/assets/client-logos/aptara-dark.png" },
  { name: "V-Guard", src: "/assets/client-logos/v-guard.svg" },
  { name: "Regal Rexnord", src: "/assets/client-logos/regal-rexnord.png" },
  { name: "BSI", src: "/assets/client-logos/bsi.svg" },
];

const areteWayIcons = {
  system: "system",
  network: "network",
  digital: "chip",
  target: "target",
  star: "star",
  audience: "people",
  leader: "leader",
  globe: "globe",
  handshake: "handshake",
} as const satisfies Record<string, AreteIconName>;

function AreteWayIcon({ name }: { name: keyof typeof areteWayIcons }) {
  return <AreteIcon name={areteWayIcons[name]} />;
}

export function HomePage() {
  return (
    <div className="home-clean">
      <HomePromiseStrip />

      <section className="home-way-v2" id="who-we-are">
        <div className="home-way-v2__inner">
          <div className="home-way-v2__intro">
            <div className="home-way-v2__eyebrow"><span aria-hidden="true" />The Arete Partners Way</div>
            <h2><span>At Arete Partners, we close</span>{" "}<span>the <em>execution</em> gap.</span></h2>
            <p>
              Organisations rarely fail because they lack ambition or strategy. They struggle because execution becomes
              fragmented—priorities compete, initiatives operate in isolation, and transformation fails to translate into
              measurable business outcomes.
            </p>
            <strong>We exist to close that gap.</strong>
          </div>

          <aside className="home-way-v2__belief">
            <div className="home-way-v2__belief-top home-way-v2__belief-top--plain">
              <p className="home-way-v2__belief-quote">
                <span className="home-way-v2__q home-way-v2__q--open" aria-hidden="true">“</span>
                Arete Partners is a technology-enabled global consulting firm built on a simple but powerful belief:
                <span className="home-way-v2__q home-way-v2__q--close" aria-hidden="true">”</span>
              </p>
            </div>
            <blockquote>
              Business performance improves when execution is{" "}
              <em>disciplined, integrated,</em> and <em>measurable.</em>
            </blockquote>
          </aside>

          <article className="home-way-v2__card">
            <div className="home-way-v2__icon"><AreteWayIcon name="system" /></div>
            <p>
              Through our proprietary <strong>Arete Execution System™</strong>, we align strategy, operations, technology,
              governance, people, and performance into one integrated execution model—transforming ambition into measurable
              business outcomes that drive profitable growth, operational excellence, and sustainable competitive advantage.
            </p>
          </article>

          <article className="home-way-v2__card">
            <div className="home-way-v2__icon"><AreteWayIcon name="network" /></div>
            <p>
              Our expertise spans Growth &amp; Strategy, Global Capability Centers, Tech-Enabled Transformation, ESG &amp; Enterprise
              Value, and Business Process Excellence &amp; Industry 4.0. These are not independent consulting offerings. They are
              interconnected capabilities within a single execution system, where every initiative reinforces the next and every
              transformation contributes to enterprise-wide performance.
            </p>
          </article>

          <div className="home-way-v2__banner">
            <span className="home-way-v2__star"><AreteWayIcon name="star" /></span>
            <strong>“What differentiates Arete Partners is not simply the breadth of our expertise—it is the discipline of our execution.”</strong>
          </div>

          <article className="home-way-v2__card">
            <div className="home-way-v2__icon"><AreteWayIcon name="digital" /></div>
            <p>
              We combine deep industry knowledge with proven methodologies to simplify complexity, eliminate inefficiencies,
              standardize operations, embed KPI-driven management, and establish the operational foundations required for
              technology to create measurable value. Rather than allowing digital transformation to add complexity, we ensure it
              accelerates business performance.
            </p>
          </article>

          <article className="home-way-v2__card">
            <div className="home-way-v2__icon"><AreteWayIcon name="target" /></div>
            <p>
              Supported by a global delivery model, technology-enabled capabilities, and outcome-focused execution, we help
              organizations transform faster, execute with confidence, and deliver measurable business impact—consistently and at
              scale.
            </p>
          </article>
        </div>
      </section>

      {false && (
        <section className="home-clean-way" id="who-we-are-old">
        <div className="container home-clean-way__grid">
          <div className="home-clean-copy">
            <p className="home-clean-kicker">Who We Are</p>
            <h2>The Arete Partners Way</h2>
            <p>
              Arete Partners is a tech-enabled global consulting firm delivering high-impact solutions across Accounting &
              Reporting (ARC), Governance, Risk & Compliance (GRC), Sustainability & Climate (SCC), Technology Consulting,
              and Valuations.
            </p>
            <p>
              We combine deep domain expertise with high-performing global talent to help organizations navigate complexity,
              unlock value, and drive measurable outcomes. Our solutions are powered by proprietary methodologies and
              technology assets, ensuring precision, scalability, and long-term impact.
            </p>
            <p>
              At Arete Partners, our differentiated global delivery model and integrated tech stack enable us to provide
              best-in-class solutions with exceptional efficiency—without compromising on quality or insight.
            </p>
            <Link className="home-clean-btn home-clean-btn--brand" href="/about">
              About Arete Partners <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="home-clean-video" aria-label="Arete Partners video unavailable">
            <div>
              <span aria-hidden="true">!</span>
              <strong>Video unavailable</strong>
              <p>This video is not available</p>
            </div>
          </div>
        </div>
      </section>

      )}

      <HomeHeroCarousel systemOnly />

      <CoreOfferings />

      <section className="home-clean-apart" id="what-sets-us-apart">
        <div className="container">
          <div className="home-clean-apart__top">
            <div>
              <p className="home-clean-kicker">What Sets Us Apart</p>
              <h2>Where strategy becomes execution.</h2>
              <p className="home-clean-apart__lead">
                Most consulting firms help organisations decide what to do.<br />
                <strong>We build the execution system that ensures it gets done.</strong>
              </p>
              <p>
                Powered by <strong>The Arete Execution System™</strong>, we bridge the gap between boardroom vision and frontline
                results—combining deep expertise, integrated delivery, and a tech-enabled approach without losing the human touch.
              </p>
            </div>
            <aside>
              <p className="home-clean-kicker">Our Difference</p>
              <strong>Execution isn&apos;t an activity.<br /><em>It&apos;s a system.</em></strong>
              <span className="home-clean-apart__badge"><AreteWayIcon name="target" /></span>
            </aside>
          </div>

          <div className="home-clean-apart__grid">
            {apartItems.map((item) => (
              <article className="home-clean-apart-card" key={item.num}>
                <span className="home-clean-apart-card__number">{item.num}</span>
                <div className="home-clean-apart-card__icon"><AreteWayIcon name={item.icon} /></div>
                <h3>{item.title}</h3>
                <span className="home-clean-apart-card__rule" aria-hidden="true" />
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div className="home-clean-apart__cta">
            <span className="home-clean-apart__cta-icon"><AreteWayIcon name="handshake" /></span>
            <div>
              <h3>Ready to build an organisation that consistently executes?</h3>
              <p>Let&apos;s transform ambition into measurable business performance.</p>
            </div>
            <Link className="home-clean-btn home-clean-btn--brand" href="/contact-us">
              Book an Executive Discussion <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-client-marquee" aria-labelledby="home-client-marquee-title">
        <div className="home-client-marquee__heading">
          <h2 id="home-client-marquee-title">Trusted by leading organisations.</h2>
        </div>
        <div className="home-client-marquee__viewport">
          <div className="home-client-marquee__track">
            {[false, true].map((duplicate) => (
              <div className="home-client-marquee__group" aria-hidden={duplicate || undefined} key={String(duplicate)}>
                {clientLogos.map((logo) => (
                  <div className="home-client-marquee__logo" key={`${duplicate}-${logo.name}`}>
                    <Image alt={duplicate ? "" : logo.name} fill sizes="190px" src={logo.src} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-clean-impact" id="impact">
        <div className="container">
          <p className="home-clean-kicker">Our Impact</p>
          <h2>Experience that compounds into <em>measurable results.</em></h2>
          <div className="home-clean-stats">
            {stats.map((stat) => (
              <div className="home-clean-stat" key={stat.value}>
                <span className="home-clean-stat__icon"><AreteWayIcon name={stat.icon} /></span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

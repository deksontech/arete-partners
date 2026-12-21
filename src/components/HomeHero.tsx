import Image from "next/image";
import Link from "next/link";
import styles from "./HomeHero.module.css";

const capabilities = [
  {
    name: "Growth & Strategy",
    line: "Turning strategy into measurable growth.",
    href: "/growth-strategy",
  },
  {
    name: "Shared Services & GCC",
    line: "Building GCCs that create enterprise value.",
    href: "/global-capability-centers",
  },
  {
    name: "Tech-Enabled Transformation",
    line: "Making technology accountable for business outcomes.",
    href: "/services",
  },
  {
    name: "ESG & Enterprise Value",
    line: "Turning sustainability into enterprise value.",
    href: "/services",
  },
  {
    name: "Business Process & Industry 4.0",
    line: "Operational excellence powers digital excellence.",
    href: "/business-process-industry-4-0",
  },
];

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-heading">
      <div className={styles.art} aria-hidden="true">
        <Image
          alt=""
          className={styles.artImage}
          fill
          priority
          sizes="(max-width: 860px) 100vw, 62vw"
          src="/assets/home-hero-template.png"
        />
      </div>

      <div className={styles.shell}>
        <div className={styles.copy}>
          <p className={styles.kicker}>The Arete Execution System&trade;</p>
          <h1 className={styles.heading} id="home-hero-heading">
            <span>Transforming strategy</span> <span>into results that last</span>
          </h1>
          <p className={styles.lede}>
            We partner with enterprises where strategy remains intent and transformation stays
            fragmented&mdash;turning ambition into executable roadmaps that deliver measurable,
            sustained business impact.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/contact-us">
              Book an executive discussion
            </Link>
            <Link className={styles.secondaryAction} href="/services">
              Explore our capabilities
            </Link>
          </div>
        </div>
      </div>

      <nav className={styles.capabilities} aria-label="Our capabilities">
        <ul className={styles.capabilityList}>
          {capabilities.map((capability) => (
            <li key={capability.name}>
              <Link className={styles.capability} href={capability.href}>
                <strong>{capability.name}</strong>
                <span>{capability.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

import Link from "next/link";
import styles from "./HomePromiseStrip.module.css";

const promises = [
  { verb: "Design", rest: "transformation." },
  { verb: "Scale", rest: "execution." },
  { verb: "Deliver", rest: "lasting results." },
];

export function HomePromiseStrip() {
  return (
    <section className={styles.strip} aria-label="Our promise">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 className={styles.line}>
            {promises.map((promise, index) => (
              <span key={promise.verb}>
                {index > 0 ? " " : null}
                <strong>{promise.verb}</strong> {promise.rest}
              </span>
            ))}
          </h2>
          <p className={styles.sub}>Turning ambition into aligned action—and transformation into measurable, lasting impact.</p>
        </div>
        <Link className={styles.link} href="#offerings">
          Explore how we work
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

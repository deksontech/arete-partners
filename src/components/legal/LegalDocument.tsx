import type { ReactNode } from "react";
import styles from "./legal.module.css";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = {
  kicker: string;
  title: string;
  effective: string;
  intro: ReactNode;
  summary?: { title: string; items: ReactNode[] };
  sections: LegalSection[];
};

export function LegalDocument({ kicker, title, effective, intro, summary, sections }: Props) {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="legal-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>{kicker}</p>
          <h1 id="legal-title">{title}</h1>
          <p className={styles.effective}>Effective date: {effective}</p>
        </div>
      </section>

      <div className={`${styles.wrap} ${styles.body}`}>
        <aside className={styles.toc} aria-label="On this page">
          <p>On this page</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className={styles.doc}>
          <div className={styles.intro}>{intro}</div>
          {summary ? (
            <div className={styles.summary}>
              <h2>{summary.title}</h2>
              <ul>
                {summary.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {sections.map((s, i) => (
            <section className={styles.section} id={s.id} key={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

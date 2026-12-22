import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { advisors } from "@/content/advisoryBoard";
import { AdvisorRoster } from "./AdvisorRoster";
import { ArrowIcon } from "./icons";
import styles from "./advisory.module.css";

export const metadata: Metadata = {
  title: "Advisory Board",
  description:
    "Meet the Arête Partners Advisory Board: senior practitioners in transformation, operational excellence, quality and actuarial risk who guide our work with clients.",
  alternates: { canonical: "/advisory-board" },
};

export default function AdvisoryBoardPage() {
  return (
    <div className={styles.page}>
      <section className={styles.boardHero}>
        <Image alt="" className={styles.boardHeroImage} fill priority sizes="100vw" src="/assets/advisory-board-hero.jpg" />
        <span aria-hidden="true" className={styles.boardHeroShade} />
        <div className={`${styles.wrap} ${styles.boardHeroInner}`}>
          <nav aria-label="Breadcrumb" className={`${styles.crumbs} ${styles.crumbsLight}`}>
            <Link href="/about">About</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Advisory Board</span>
          </nav>
          <h1 className={styles.boardTitle}>Advisory Board</h1>
          <p className={styles.boardIntro}>
            Our Advisory Board brings together senior practitioners who have led transformation, quality and risk
            agendas inside the industries we serve. They work alongside our teams on client programmes, adding
            hands-on judgement where it matters most.
          </p>
        </div>
        <div className={styles.boardStatsBar}>
          <dl className={`${styles.wrap} ${styles.boardStats}`}>
            <div><dt>200+</dt><dd>Years collective experience</dd></div>
            <div><dt>12</dt><dd>Industries</dd></div>
            <div><dt>500+</dt><dd>Marquee projects delivered</dd></div>
          </dl>
        </div>
      </section>

      <section className={styles.boardList} aria-label="Advisors">
        <div className={styles.wrap}>
          <AdvisorRoster advisors={advisors} />
        </div>
      </section>

      <section className={styles.closing}>
        <div className={`${styles.wrap} ${styles.closingInner}`}>
          <h2>Bring our advisors into your next transformation discussion</h2>
          <Link className={styles.button} href="/contact-us">
            Book an Executive Discussion <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}

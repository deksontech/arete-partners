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
  const industryCount = new Set(advisors.flatMap((advisor) => advisor.industries)).size;
  const programmeCount = advisors.reduce((sum, advisor) => sum + advisor.marquee.length, 0);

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
          <dl className={styles.boardStats}>
            <div><dt>{advisors.length}</dt><dd>{advisors.length === 1 ? "Advisor" : "Advisors"}</dd></div>
            <div><dt>{industryCount}</dt><dd>{industryCount === 1 ? "Industry" : "Industries"}</dd></div>
            <div><dt>{programmeCount}</dt><dd>Marquee programmes</dd></div>
          </dl>
        </div>
      </section>

      <section className={styles.boardList} aria-label="Advisors">
        <div className={styles.wrap}>
          <p className={styles.boardIntro}>
            Our Advisory Board brings together senior practitioners who have led transformation, quality and risk
            agendas inside the industries we serve. They work alongside our teams on client programmes, adding
            hands-on judgement where it matters most.
          </p>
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

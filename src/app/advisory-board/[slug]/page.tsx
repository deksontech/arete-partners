import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { advisors, getAdvisor } from "@/content/advisoryBoard";
import { INDUSTRY_HREF, SERVICE_HREF, latestInsights, tagLine } from "@/content/insightsCatalog";
import { ArrowIcon, LinkedInIcon, MailIcon } from "../icons";
import styles from "../advisory.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return advisors.map((advisor) => ({ slug: advisor.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const advisor = getAdvisor((await params).slug);
  if (!advisor) return {};
  return {
    title: `${advisor.name} | Advisory Board`,
    description: advisor.summary,
    alternates: { canonical: `/advisory-board/${advisor.slug}` },
  };
}

export default async function AdvisorProfilePage({ params }: Props) {
  const advisor = getAdvisor((await params).slug);
  if (!advisor) notFound();

  // Related insights: articles that share an industry with the advisor, then a service.
  const related = latestInsights
    .map((article, index) => ({
      article,
      index,
      score:
        article.industries.filter((industry) => advisor.industries.includes(industry)).length * 2 +
        article.services.filter((service) => advisor.services.includes(service)).length,
      industryMatch: article.industries.some((industry) => advisor.industries.includes(industry)),
    }))
    .filter((item) => item.industryMatch)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map((item) => item.article);

  // Up to four other advisors, those sharing the most industries and services first.
  const overlap = (other: typeof advisor) =>
    other.industries.filter((item) => advisor.industries.includes(item)).length * 2 +
    other.services.filter((item) => advisor.services.includes(item)).length;
  const others = advisors
    .filter((other) => other.slug !== advisor.slug)
    .sort((a, b) => overlap(b) - overlap(a) || a.name.localeCompare(b.name))
    .slice(0, 4);
  const firstName = advisor.name.split(" ")[0];

  return (
    <div className={styles.page}>
      <section className={styles.profileHero}>
        <div className={`${styles.wrap} ${styles.profileHeroGrid}`}>
          <div className={styles.profilePhoto}>
            <Image alt={advisor.photoAlt} fill priority sizes="(max-width: 900px) 70vw, 340px" src={advisor.photo} />
          </div>
          <div className={styles.profileIntro}>
            <nav aria-label="Breadcrumb" className={`${styles.crumbs} ${styles.crumbsLight}`}>
              <Link href="/about">About</Link>
              <span aria-hidden="true">/</span>
              <Link href="/advisory-board">Advisory Board</Link>
            </nav>
            <h1 className={styles.profileName}>{advisor.name}</h1>
            {advisor.postNominals ? <p className={styles.postNominals}>{advisor.postNominals}</p> : null}
            <p className={styles.profileRole}>
              {advisor.title}
              {advisor.firm ? <span>{advisor.firm}</span> : null}
            </p>
            {advisor.email || advisor.linkedin ? (
              <div className={styles.contactRow}>
                {advisor.email ? (
                  <a className={styles.contactLink} href={`mailto:${advisor.email}`}>
                    <MailIcon /> {advisor.email}
                  </a>
                ) : null}
                {advisor.linkedin ? (
                  <a className={styles.contactLink} href={advisor.linkedin} rel="noopener noreferrer" target="_blank">
                    <LinkedInIcon /> LinkedIn
                  </a>
                ) : null}
              </div>
            ) : null}
            <dl className={styles.tagRows}>
              <div>
                <dt>Industries</dt>
                <dd>
                  {advisor.industries.map((industry) => (
                    <Link className={styles.tagLink} href={INDUSTRY_HREF[industry]} key={industry}>{advisor.industryLabels?.[industry] ?? industry}</Link>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>
                  {advisor.services.map((service) => (
                    <Link className={styles.tagLink} href={SERVICE_HREF[service]} key={service}>{service}</Link>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {advisor.highlights?.length ? (
        <div className={styles.wrap}>
          <dl className={styles.highlights}>
            {advisor.highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.figure}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div className={`${styles.wrap} ${styles.profileBody}`}>
        <div className={styles.profileMain}>
          <section className={styles.block} aria-labelledby="about">
            <h2 id="about">About {firstName}</h2>
            {advisor.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </section>

          <section className={`${styles.block} ${styles.marqueeBlock}`} aria-labelledby="marquee">
            <h2 id="marquee">Marquee programmes</h2>
            <ul className={styles.marqueeGrid}>
              {advisor.marquee.map((item) => (
                <li key={item.name + (item.client ?? "")}>
                  <strong>{item.name}</strong>
                  {item.client ? <span>{item.client}</span> : null}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.block} aria-labelledby="expertise">
            <h2 id="expertise">Areas of expertise</h2>
            <ul className={styles.expertise}>
              {advisor.expertise.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.text ? <span>{item.text}</span> : null}
                </li>
              ))}
            </ul>
          </section>

          {advisor.exposure?.length ? (
            <section className={styles.block} aria-labelledby="exposure">
              <h2 id="exposure">Industry and consulting exposure</h2>
              <dl className={styles.exposure}>
                {advisor.exposure.map((group) => (
                  <div key={group.group}>
                    <dt>{group.group}</dt>
                    <dd>{group.names.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {advisor.assignments?.length ? (
            <section className={styles.block} aria-labelledby="assignments">
              <h2 id="assignments">Recent and ongoing assignments</h2>
              <ul className={styles.points}>
                {advisor.assignments.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ) : null}

          {advisor.projects?.length ? (
            <section className={styles.block} aria-labelledby="projects">
              <h2 id="projects">Selected projects</h2>
              <ul className={styles.points}>
                {advisor.projects.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ) : null}

          {advisor.engagementAreas?.length ? (
            <section className={styles.block} aria-labelledby="engagements">
              <h2 id="engagements">Consulting engagement areas</h2>
              <ul className={styles.engagements}>
                {advisor.engagementAreas.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className={styles.profileAside} aria-label={`${advisor.name} at a glance`}>
          <div className={styles.asideCard}>
            <h2>Education</h2>
            <ul>
              {advisor.education.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.detail ? <span>{item.detail}</span> : null}
                </li>
              ))}
            </ul>
          </div>
          {advisor.credentials?.length ? (
            <div className={styles.asideCard}>
              <h2>Credentials &amp; certifications</h2>
              <ul>
                {advisor.credentials.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          {advisor.awards?.length ? (
            <div className={styles.asideCard}>
              <h2>Honours &amp; awards</h2>
              <ul>
                {advisor.awards.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ) : null}
          <div className={`${styles.asideCard} ${styles.asideCta}`}>
            <h2>Work with {firstName}</h2>
            <p>Bring {firstName} into a discussion about your transformation priorities.</p>
            <Link className={styles.button} href="/contact-us">
              Book an Executive Discussion <ArrowIcon />
            </Link>
          </div>
        </aside>
      </div>

      {related.length ? (
        <section className={styles.related} aria-labelledby="related">
          <div className={styles.wrap}>
            <div className={styles.relatedHead}>
              <h2 id="related">Related insights</h2>
              <Link className={styles.textLink} href="/insights">
                All insights <ArrowIcon />
              </Link>
            </div>
            <ul className={styles.relatedGrid}>
              {related.map((article) => (
                <li key={article.href}>
                  <Link className={styles.relatedCard} href={article.href ?? "/insights"}>
                    <span className={styles.relatedImage}>
                      <Image alt="" fill sizes="(max-width: 720px) 100vw, 33vw" src={article.image} />
                    </span>
                    <span className={styles.relatedBody}>
                      <small>{tagLine(article)}</small>
                      <strong>{article.title}</strong>
                      <span className={styles.cardMore}>Read the article <ArrowIcon /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {others.length ? (
      <section className={styles.others} aria-labelledby="others">
        <div className={styles.wrap}>
          <div className={styles.relatedHead}>
            <h2 id="others">More of our Advisory Board</h2>
            <Link className={styles.textLink} href="/advisory-board">
              View the full board <ArrowIcon />
            </Link>
          </div>
          <ul className={styles.otherList}>
            {others.map((other) => (
              <li key={other.slug}>
                <Link className={styles.otherCard} href={`/advisory-board/${other.slug}`}>
                  <span className={styles.otherPhoto}>
                    <Image alt="" fill sizes="88px" src={other.photo} />
                  </span>
                  <span>
                    <strong>{other.name}</strong>
                    <small>{other.title}</small>
                  </span>
                  <ArrowIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : null}
    </div>
  );
}

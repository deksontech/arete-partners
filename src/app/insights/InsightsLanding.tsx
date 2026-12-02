"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import styles from "./insights.module.css";

import {
  CROSS_INDUSTRY,
  INDUSTRIES,
  SERVICES,
  latestInsights,
  tagLine,
  type Article,
  type Industry,
  type Service,
} from "@/content/insightsCatalog";

// Old articles removed; new blog posts go here.
const publications: Article[] = [];

// Old articles removed; new blog posts go here.
const newsletters: Article[] = [];

const inTheNews = [
  { date: "03 July, 2026", title: "Transformation programs make leadership teams work longer and harder for ROI wins" },
  { date: "02 July, 2026", title: "Arete Partners expands transformation and operating excellence practice" },
  { date: "28 June, 2026", title: "When code makes decisions" },
];

const areteNews = [
  { date: "June 3, 2026", title: "India's Power Demand Hits Record High Amid Rising Climate Risk" },
  { date: "May 30, 2026", title: "Technology, cloud and data infrastructure dominate leadership priorities" },
  { date: "May 15, 2026", title: "Startup Funding Exits Evolve as Investors Demand Profitability Discipline" },
];

const leaders = [
  { name: "Nirav Patel", role: "Partner, Accounting & Reporting Consulting | Mumbai, India" },
  { name: "Shabara Hakim", role: "Partner, Clients & Markets | Mumbai, India" },
  { name: "Dimple Mehrotra", role: "Associate Partner, Enabling Functions | Gurugram, India" },
  { name: "Mohit Banga", role: "Chief Financial Officer | Bengaluru, India" },
  { name: "Stefania DeMarco", role: "Managing Director, Clients & Markets | New York, USA" },
  { name: "Tanya Tandon", role: "Director, Clients & Markets | Gurugram, India" },
];

const allArticles = [...latestInsights, ...publications, ...newsletters];

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <circle cx={11} cy={11} r={7} />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function ReadLink({ href }: { href?: string }) {
  return (
    <Link className={styles.textLink} href={href ?? "#latest"}>
      Read the article <ArrowIcon />
    </Link>
  );
}

function ImageLabel({ article }: { article: Article }) {
  return (
    <span aria-hidden="true" className={styles.imageLabel}>
      <small>{tagLine(article)}</small>
      <strong>{article.title}</strong>
    </span>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className={styles.card}>
      <Link aria-label={`Read ${article.title}`} className={`${styles.media} ${styles.cardMedia}`} href={article.href ?? "#latest"}>
        <Image alt="" fill sizes="(max-width: 720px) 100vw, 33vw" src={article.image} />
        <ImageLabel article={article} />
      </Link>
      <div className={styles.cardBody}>
        <p className={styles.category}>{tagLine(article)}</p>
        <h3>{article.title}</h3>
        <p className={styles.excerpt}>{article.excerpt}</p>
        <ReadLink href={article.href} />
      </div>
    </article>
  );
}

function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className={styles.sectionHead}>
      <div>
        <p className={styles.sectionEyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {action ? (
        <Link className={styles.textLink} href={action.href}>
          {action.label} <ArrowIcon />
        </Link>
      ) : null}
    </div>
  );
}

export function InsightsLanding() {
  const [query, setQuery] = useState("");
  const [service, setService] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [sort, setSort] = useState("latest");
  const [applied, setApplied] = useState<{ query: string; service: string; industry: string; sort: string } | null>(null);

  // Only offer options that have at least one article.
  const serviceOptions = useMemo(() => SERVICES.filter((item) => allArticles.some((a) => a.services.includes(item))), []);
  const industryOptions = useMemo(() => INDUSTRIES.filter((item) => allArticles.some((a) => a.industries.includes(item))), []);
  const hasCrossIndustry = useMemo(() => allArticles.some((a) => a.industries.length === 0), []);

  const results = useMemo(() => {
    if (!applied) return [];
    const needle = applied.query.trim().toLowerCase();
    const filtered = allArticles.filter((article) => {
      const matchesService = applied.service === "all" || article.services.includes(applied.service as Service);
      const matchesIndustry =
        applied.industry === "all" ||
        (applied.industry === CROSS_INDUSTRY
          ? article.industries.length === 0
          : article.industries.includes(applied.industry as Industry));
      const haystack = `${article.title} ${article.excerpt} ${article.services.join(" ")} ${article.industries.join(" ")}`;
      const matchesQuery = !needle || haystack.toLowerCase().includes(needle);
      return matchesService && matchesIndustry && matchesQuery;
    });
    return applied.sort === "title-asc" ? [...filtered].sort((a, b) => a.title.localeCompare(b.title)) : filtered;
  }, [applied]);

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nothingChosen = !query.trim() && service === "all" && industry === "all" && sort === "latest";
    setApplied(nothingChosen ? null : { query, service, industry, sort });
    document.getElementById("latest")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearSearch = () => {
    setQuery("");
    setService("all");
    setIndustry("all");
    setSort("latest");
    setApplied(null);
  };

  const appliedFilters = applied
    ? [
        applied.service !== "all" ? applied.service : null,
        applied.industry === CROSS_INDUSTRY ? "Cross-industry" : applied.industry !== "all" ? applied.industry : null,
      ].filter(Boolean)
    : [];

  const feature: Article | undefined = latestInsights[0];

  return (
    <div className={styles.page}>
      <div className={styles.stage}>
        <section className={styles.hero}>
          <p className={styles.kicker}>
            INSIGHTS <i aria-hidden="true">|</i> PERSPECTIVES <i aria-hidden="true">|</i> NEWS
          </p>
          <h1>Insights &amp; Perspectives</h1>
          <p className={styles.lede}>
            Stay informed with the latest trends, ideas, and perspectives from our experts. Explore news, blogs, and
            in-depth articles curated to keep you ahead.
          </p>
          <a className={styles.heroCta} href="#latest">
            Explore latest insights <ArrowIcon />
          </a>

          <form className={styles.search} onSubmit={search} role="search">
            <label className={styles.field}>
              <span className={styles.srOnly}>Search insights</span>
              <SearchIcon className={styles.searchIcon} />
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search ideas, topics, keywords…"
                type="search"
                value={query}
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Service</span>
              <select onChange={(event) => setService(event.target.value)} value={service}>
                <option value="all">All services</option>
                {serviceOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Industry</span>
              <select onChange={(event) => setIndustry(event.target.value)} value={industry}>
                <option value="all">All industries</option>
                {industryOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
                {hasCrossIndustry ? <option value={CROSS_INDUSTRY}>Cross-industry</option> : null}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Sort by</span>
              <select onChange={(event) => setSort(event.target.value)} value={sort}>
                <option value="latest">Latest first</option>
                <option value="title-asc">Title: A–Z</option>
              </select>
            </label>
            <button className={styles.searchButton} type="submit">
              Explore articles <ArrowIcon />
            </button>
          </form>
        </section>
      </div>

      <div className={styles.main}>
        {applied ? (
          <section className={styles.section} id="latest">
            <SectionHeading eyebrow="SEARCH RESULTS" title={`${results.length} ${results.length === 1 ? "article" : "articles"} found`} />
            <p className={styles.resultsNote}>
              {applied.query.trim() ? `Matching “${applied.query.trim()}”` : "All articles"}
              {appliedFilters.length ? ` in ${appliedFilters.join(" and ")}` : ""}.{" "}
              <button className={`${styles.textLink} ${styles.clearButton}`} onClick={clearSearch} type="button">
                Clear search
              </button>
            </p>
            {results.length ? (
              <div className={`${styles.cardGrid} ${styles.cardGridThree}`}>
                {results.map((article) => (
                  <ArticleCard article={article} key={article.title} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h3>No articles match that search</h3>
                <p>Try a different keyword, service or industry.</p>
                <button className={`${styles.textLink} ${styles.clearButton}`} onClick={clearSearch} type="button">
                  Show all insights <ArrowIcon />
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            <section className={styles.section} id="latest">
              <SectionHeading eyebrow="LATEST THINKING" title="Latest Insights" />
              {feature ? (
              <article className={styles.feature}>
                <div>
                  <p className={styles.category}>{tagLine(feature)}</p>
                  <h2>{feature.title}</h2>
                  <p className={styles.excerpt}>{feature.excerpt}</p>
                  <ReadLink href={feature.href} />
                </div>
                <Link aria-label={`Read ${feature.title}`} className={`${styles.media} ${styles.featureMedia}`} href={feature.href ?? "#latest"}>
                  <Image alt="" fill priority sizes="(max-width: 1080px) 100vw, 430px" src={feature.image} />
                  <ImageLabel article={feature} />
                </Link>
              </article>
              ) : null}

              <div className={styles.gridWithNews}>
                {latestInsights.length > 1 ? (
                  <div className={styles.cardGrid}>
                    {latestInsights.slice(1).map((article) => (
                      <ArticleCard article={article} key={article.title} />
                    ))}
                  </div>
                ) : latestInsights.length === 0 ? (
                  <div className={`${styles.empty} ${styles.emptyLatest}`}>
                    <h3>New insights are on the way</h3>
                    <p>Our latest articles will be published here shortly.</p>
                  </div>
                ) : (
                  <div />
                )}
                <aside className={styles.newsCard}>
                  <p className={styles.category}>In the news</p>
                  <h3>Ideas making an impact</h3>
                  <ul className={styles.newsList}>
                    {inTheNews.map((item) => (
                      <li key={item.title}>
                        <a href="#arete-in-news">
                          <small>{item.date}</small>
                          <span>{item.title}</span>
                          <ArrowIcon />
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </section>

            {publications.length ? (
            <section className={styles.section}>
              <SectionHeading eyebrow="POINTS OF VIEW" title="Publications" />
              <div className={`${styles.cardGrid} ${styles.cardGridThree}`}>
                {publications.map((article) => (
                  <ArticleCard article={article} key={article.title} />
                ))}
              </div>
            </section>
            ) : null}

            <section className={styles.section} id="arete-in-news">
              <SectionHeading eyebrow="IN THE MEDIA" title="Arete in News" />
              <ul className={styles.rows}>
                {areteNews.map((item, index) => (
                  <li key={item.title}>
                    <a href="#arete-in-news">
                      <span className={styles.rowNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <span>
                        <small>{item.date}</small>
                        <strong>{item.title}</strong>
                      </span>
                      <ArrowIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {newsletters.length ? (
            <section className={styles.section}>
              <SectionHeading eyebrow="MONTHLY PERSPECTIVES" title="Our Monthly Newsletter" />
              <div className={`${styles.cardGrid} ${styles.cardGridThree}`}>
                {newsletters.map((article) => (
                  <ArticleCard article={article} key={article.title} />
                ))}
              </div>
            </section>
            ) : null}

            <section className={styles.section}>
              <SectionHeading eyebrow="OUR PEOPLE" title="Our Leaders" />
              <div className={styles.leaders}>
                {leaders.map((leader) => (
                  <article className={styles.leader} key={leader.name}>
                    <span aria-hidden="true" className={styles.initials}>
                      {leader.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <div>
                      <h3>{leader.name}</h3>
                      <p>{leader.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

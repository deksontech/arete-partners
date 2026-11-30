"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import styles from "./insights.module.css";

type Article = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  href?: string;
};

const latestInsights: Article[] = [
  {
    category: "GCC Maturity",
    title: "From Execution Engines to Enterprise Intelligence",
    excerpt:
      "A leadership narrative on how Global Capability Centres evolve from efficient delivery engines into systems that sense, learn, and influence enterprise outcomes.",
    image: "/assets/execution-enterprise-hero.png",
    href: "/insights/from-execution-engines-to-enterprise-intelligence",
  },
  {
    category: "Newsletter",
    title: "India Transformation Insights - July 2026",
    excerpt:
      "A concise view of operating priorities, growth pressures, and execution themes shaping leadership agendas across Indian and global markets.",
    image: "/assets/banner-new.jpg",
  },
  {
    category: "Early Impressions",
    title: "Model built or bought, the risk is still yours",
    excerpt:
      "Technology can accelerate transformation, but leaders remain accountable for governance, adoption, controls, and measurable outcomes.",
    image: "/assets/purple-wave.jpeg",
  },
];

const publications: Article[] = [
  {
    category: "Regulatory Perspective",
    title: "IFRS 20 Regulatory Assets and Regulatory Liabilities",
    excerpt:
      "A practical perspective on regulatory assets, liabilities, controls, reporting expectations, and implementation readiness.",
    image: "/assets/banner-new.jpg",
  },
  {
    category: "Point of View",
    title: "Practical considerations for telecommunications companies across fixed asset management",
    excerpt:
      "A view on asset governance, operating discipline, technology enablement, and better visibility across complex infrastructure portfolios.",
    image: "/assets/city-consulting.jpg",
  },
  {
    category: "Point of View",
    title: "Being Resilient Amidst Business Disruption",
    excerpt:
      "How leaders can improve resilience through sharper operating models, faster decision loops, and stronger execution systems.",
    image: "/assets/who-we-are.png",
  },
];

const newsletters: Article[] = [
  {
    category: "Newsletter",
    title: "Sustainability & Climate Pulse - July 2026",
    excerpt:
      "A leadership update on sustainability, climate action, and operating implications for organisations building long-term resilience.",
    image: "/assets/city-consulting.jpg",
  },
  {
    category: "Newsletter",
    title: "Sustainability & Climate Pulse - June 2026",
    excerpt:
      "A focused review of climate priorities, transition choices, and governance questions facing leadership teams.",
    image: "/assets/who-we-are.png",
  },
  {
    category: "Newsletter",
    title: "FRM Regulatory Pulse - May 2026",
    excerpt: "A concise update on risk, reporting, regulatory change, and management attention areas.",
    image: "/assets/banner-new.jpg",
  },
];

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
      <small>{article.category}</small>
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
        <p className={styles.category}>{article.category}</p>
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
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("latest");
  const [applied, setApplied] = useState<{ query: string; category: string; sort: string } | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(allArticles.map((article) => article.category))).sort((a, b) => a.localeCompare(b)),
    [],
  );

  const results = useMemo(() => {
    if (!applied) return [];
    const needle = applied.query.trim().toLowerCase();
    const filtered = allArticles.filter((article) => {
      const matchesCategory = applied.category === "all" || article.category === applied.category;
      const matchesQuery =
        !needle || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
    return applied.sort === "title-asc" ? [...filtered].sort((a, b) => a.title.localeCompare(b.title)) : filtered;
  }, [applied]);

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nothingChosen = !query.trim() && category === "all" && sort === "latest";
    setApplied(nothingChosen ? null : { query, category, sort });
    document.getElementById("latest")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearSearch = () => {
    setQuery("");
    setCategory("all");
    setSort("latest");
    setApplied(null);
  };

  const feature = latestInsights[0];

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
              <span className={styles.fieldLabel}>Category</span>
              <select onChange={(event) => setCategory(event.target.value)} value={category}>
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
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
              {applied.category !== "all" ? ` in ${applied.category}` : ""}.{" "}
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
                <p>Try a different keyword or choose another category.</p>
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
              <article className={styles.feature}>
                <div>
                  <p className={styles.category}>{feature.category}</p>
                  <h2>{feature.title}</h2>
                  <p className={styles.excerpt}>{feature.excerpt}</p>
                  <ReadLink href={feature.href} />
                </div>
                <Link aria-label={`Read ${feature.title}`} className={`${styles.media} ${styles.featureMedia}`} href={feature.href ?? "#latest"}>
                  <Image alt="" fill priority sizes="(max-width: 1080px) 100vw, 430px" src={feature.image} />
                  <ImageLabel article={feature} />
                </Link>
              </article>

              <div className={styles.gridWithNews}>
                <div className={styles.cardGrid}>
                  {latestInsights.slice(1).map((article) => (
                    <ArticleCard article={article} key={article.title} />
                  ))}
                </div>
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

            <section className={styles.section}>
              <SectionHeading eyebrow="POINTS OF VIEW" title="Publications" />
              <div className={`${styles.cardGrid} ${styles.cardGridThree}`}>
                {publications.map((article) => (
                  <ArticleCard article={article} key={article.title} />
                ))}
              </div>
            </section>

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

            <section className={styles.section}>
              <SectionHeading eyebrow="MONTHLY PERSPECTIVES" title="Our Monthly Newsletter" />
              <div className={`${styles.cardGrid} ${styles.cardGridThree}`}>
                {newsletters.map((article) => (
                  <ArticleCard article={article} key={article.title} />
                ))}
              </div>
            </section>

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

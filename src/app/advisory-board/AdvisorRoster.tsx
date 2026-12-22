"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Advisor } from "@/content/advisoryBoard";
import { INDUSTRIES, SERVICES } from "@/content/insightsCatalog";
import { ArrowIcon, LinkedInIcon, MailIcon } from "./icons";
import styles from "./advisory.module.css";

// The filter row (industry tabs, service filter and search) only appears once the board is large enough to need it.
const FILTERS_FROM = 9;

export function AdvisorRoster({ advisors }: { advisors: Advisor[] }) {
  const [industry, setIndustry] = useState("all");
  const [service, setService] = useState("all");
  const [query, setQuery] = useState("");

  // Industries and services that at least one advisor covers, in site-menu order, with counts.
  const industryTabs = useMemo(
    () =>
      INDUSTRIES.map((item) => ({ item, count: advisors.filter((a) => a.industries.includes(item)).length })).filter(
        (tab) => tab.count > 0,
      ),
    [advisors],
  );
  const serviceOptions = useMemo(() => SERVICES.filter((item) => advisors.some((a) => a.services.includes(item))), [advisors]);
  const showTools = advisors.length >= FILTERS_FROM;

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return advisors.filter((advisor) => {
      if (industry !== "all" && !advisor.industries.some((item) => item === industry)) return false;
      if (service !== "all" && !advisor.services.some((item) => item === service)) return false;
      if (!needle) return true;
      return [advisor.name, advisor.title, advisor.firm ?? "", ...advisor.focus, ...advisor.expertise.map((e) => e.title)]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [advisors, industry, service, query]);

  const reset = () => {
    setIndustry("all");
    setService("all");
    setQuery("");
  };

  return (
    <>
      {showTools ? (
      <div className={styles.boardBar}>
        <div aria-label="Filter advisors by industry" className={styles.tabs} role="group">
          <button aria-pressed={industry === "all"} className={styles.tab} onClick={() => setIndustry("all")} type="button">
            All <span>{advisors.length}</span>
          </button>
          {industryTabs.map(({ item, count }) => (
            <button aria-pressed={industry === item} className={styles.tab} key={item} onClick={() => setIndustry(item)} type="button">
              {item} <span>{count}</span>
            </button>
          ))}
        </div>
          <div className={styles.tools}>
            <label>
              <span className={styles.srOnly}>Filter by service</span>
              <select onChange={(event) => setService(event.target.value)} value={service}>
                <option value="all">All services</option>
                {serviceOptions.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span className={styles.srOnly}>Search advisors</span>
              <input onChange={(event) => setQuery(event.target.value)} placeholder="Search name or expertise" type="search" value={query} />
            </label>
          </div>
      </div>
      ) : null}

      <p aria-live="polite" className={styles.srOnly}>
        Showing {shown.length} of {advisors.length} advisors
      </p>

      {shown.length ? (
        <ol className={styles.dossiers}>
          {shown.map((advisor) => {
            const href = `/advisory-board/${advisor.slug}`;
            return (
              <li className={styles.dossier} key={advisor.slug}>
                <Link aria-hidden="true" className={styles.dossierPhoto} href={href} tabIndex={-1}>
                  <Image alt="" fill sizes="(max-width: 720px) 60vw, 240px" src={advisor.photo} />
                </Link>

                <div className={styles.dossierId}>
                  <p className={styles.dossierIndustries}>{advisor.industries.map((item) => advisor.industryLabels?.[item] ?? item).join("  /  ")}</p>
                  <h2 className={styles.dossierName}>
                    <Link href={href}>{advisor.name}</Link>
                  </h2>
                  {advisor.postNominals ? <p className={styles.dossierPost}>{advisor.postNominals}</p> : null}
                  <p className={styles.dossierRole}>{advisor.title}</p>
                  {advisor.firm ? <p className={styles.dossierFirm}>{advisor.firm}</p> : null}
                  <div className={styles.dossierActions}>
                    <Link className={styles.dossierMore} href={href}>
                      View full profile <ArrowIcon />
                    </Link>
                    {advisor.email ? (
                      <a aria-label={`Email ${advisor.name}`} className={styles.iconLink} href={`mailto:${advisor.email}`}>
                        <MailIcon />
                      </a>
                    ) : null}
                    {advisor.linkedin ? (
                      <a aria-label={`${advisor.name} on LinkedIn`} className={styles.iconLink} href={advisor.linkedin} rel="noopener noreferrer" target="_blank">
                        <LinkedInIcon />
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className={styles.marquee}>
                  <p className={styles.marqueeLabel}>Marquee programmes</p>
                  <ul>
                    {advisor.marquee.map((item) => (
                      <li key={item.name + (item.client ?? "")}>
                        <strong>{item.name}</strong>
                        {item.client ? <span>{item.client}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className={styles.emptyState}>
          <p>No advisors match these filters.</p>
          <button className={styles.button} onClick={reset} type="button">Show all advisors</button>
        </div>
      )}
    </>
  );
}

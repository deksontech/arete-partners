"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./caseSpotlight.module.css";

/*
  "Impact with Real Clients" on the Growth & Transformation page.
  One case at a time on a navy stage, led by its headline result, with an index of
  every case beside it. The active index item shows a progress line; when it fills,
  the next case comes up (and loops). Hovering or focusing the block pauses it, and
  there is no autoplay for people who prefer reduced motion.
*/

export type ClientCase = {
  sector: string;
  engagement: string;
  title: string;
  body: string;
  results: string[];
  icon: ReactNode;
};

const DWELL_MS = 6500;

/** "3X growth in new business premium" -> { figure: "3X", label: "growth in new business premium" } */
function headline(results: string[]) {
  for (const result of results) {
    const match = result.match(/^(\d[\d.,]*(?:\s*[–-]\s*\d[\d.,]*)?\s*(?:%|X|x)?\+?)\s+(.+)$/);
    if (match) return { figure: match[1].replace(/\s+/g, ""), label: match[2], source: result };
  }
  return null;
}

export function GrowthCaseSpotlight({ cases }: { cases: ClientCase[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const indexRef = useRef<HTMLOListElement>(null);

  // On narrow screens the index scrolls sideways: keep the active case in view without moving the page.
  useEffect(() => {
    const list = indexRef.current;
    const item = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !item || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: item.offsetLeft - 16, behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const go = (index: number) => setActive((index + cases.length) % cases.length);
  const current = cases[active];
  const lead = headline(current.results);
  const others = current.results.filter((result) => result !== lead?.source);

  return (
    <div
      className={`${styles.spotlight} ${paused ? styles.isPaused : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-live="polite" className={styles.stage}>
        <div className={styles.stageInner} key={active}>
          <p className={styles.sector}>
            <span aria-hidden="true" className={styles.sectorIcon}>{current.icon}</span>
            <span>
              <strong>{current.sector}</strong>
              <small>{current.engagement}</small>
            </span>
          </p>

          {lead ? (
            <p className={styles.figure}>
              <strong>{lead.figure}</strong>
              <span>{lead.label}</span>
            </p>
          ) : null}

          <h3 className={styles.title}>{current.title}</h3>
          <p className={styles.body}>{current.body}</p>

          {others.length ? (
            <ul className={styles.results} aria-label="Further results">
              {others.map((result) => <li key={result}>{result}</li>)}
            </ul>
          ) : null}
        </div>

        <div className={styles.stageNav}>
          <span className={styles.count}>
            <b>{String(active + 1).padStart(2, "0")}</b> / {String(cases.length).padStart(2, "0")}
          </span>
          <button aria-label="Previous case" className={styles.arrow} onClick={() => go(active - 1)} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          </button>
          <button aria-label="Next case" className={styles.arrow} onClick={() => go(active + 1)} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      <ol className={styles.index} aria-label="Client cases" ref={indexRef}>
        {cases.map((item, index) => (
          <li key={item.title}>
            <button
              aria-current={index === active ? "true" : undefined}
              className={styles.indexItem}
              onClick={() => go(index)}
              type="button"
            >
              <span className={styles.indexText}>
                <strong>{item.sector}</strong>
                <small>{item.engagement}</small>
              </span>
              {index === active ? (
                <span
                  aria-hidden="true"
                  className={styles.progress}
                  key={`p${active}`}
                  onAnimationEnd={() => go(active + 1)}
                  style={{ animationDuration: `${DWELL_MS}ms`, animationName: reduced ? "none" : undefined }}
                />
              ) : null}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

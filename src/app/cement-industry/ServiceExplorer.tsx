"use client";

/*
  "How we help" for the Cement page: a sticky index of the five offerings on the
  left that follows the reader as they scroll, and one full panel per offering
  on the right. Every word of every offering stays on the page — nothing is
  hidden behind tabs; the index only shows where the reader is and lets them jump.
*/

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CementIcon } from "./CementIcon";
import { services } from "./content";
import styles from "./cement.module.css";

/** "A, b and c." → ["A", "B", "C"] so outcomes read as separate results. */
function splitOutcomes(sentence: string) {
  return sentence
    .replace(/\.$/, "")
    .split(/,\s*|\s+and\s+(?=[a-z-]+\s)/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const explorer = useRef<HTMLDivElement | null>(null);
  const rail = useRef<HTMLElement | null>(null);

  /* Keep the index in view while the panels scroll past. The site's global
     overflow rules stop CSS position: sticky from working, so it is done here. */
  useEffect(() => {
    const OFFSET = 130;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = explorer.current;
      const nav = rail.current;
      if (!box || !nav) return;
      if (window.matchMedia("(max-width: 900px)").matches) {
        nav.style.transform = "";
        return;
      }
      const top = box.getBoundingClientRect().top;
      const room = box.offsetHeight - nav.offsetHeight;
      const shift = Math.min(Math.max(OFFSET - top, 0), Math.max(room, 0));
      nav.style.transform = `translateY(${shift}px)`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    panels.current.forEach((panel) => panel && observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.explorer} ref={explorer}>
      <nav className={styles.explorerRail} aria-label="Our five service offerings for cement" ref={rail}>
        <p className={styles.railLabel}>Five core offerings</p>
        <ol>
          {services.map((service, index) => (
            <li key={service.title}>
              <a
                aria-current={active === index ? "true" : undefined}
                className={active === index ? styles.railActive : undefined}
                href={`#cement-service-${index + 1}`}
              >
                <span className={styles.railNo}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.railText}>
                  <strong>{service.title}</strong>
                  <small>{service.tagline}</small>
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div className={styles.railProgress} aria-hidden="true">
          <span style={{ height: `${((active + 1) / services.length) * 100}%` }} />
        </div>
      </nav>

      <div className={styles.panels}>
        {services.map((service, index) => (
          <article
            className={styles.panel}
            data-index={index}
            id={`cement-service-${index + 1}`}
            key={service.title}
            ref={(node: HTMLElement | null) => {
              panels.current[index] = node;
            }}
          >
            <header className={styles.panelHead}>
              <span className={styles.panelNo} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className={styles.panelBadge}>
                <CementIcon className={styles.panelIcon} name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p className={styles.panelTagline}>{service.tagline}</p>
              {service.intro.map((paragraph) => (
                <p className={styles.panelIntro} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </header>

            <div className={styles.panelBody}>
              <div>
                <h4 className={styles.panelLabel}>Our areas of support</h4>
                <ul className={styles.areas}>
                  {service.areas.map((area) => (
                    <li key={area}>
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <path d="m5 10.5 3.2 3.2L15 7" />
                      </svg>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.results}>
                <h4 className={styles.panelLabel}>Business outcomes</h4>
                <ul aria-label={service.outcomes}>
                  {splitOutcomes(service.outcomes).map((outcome) => (
                    <li key={outcome}>
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                        <path d="M4 14 9 9l3 3 4-5M12 7h4v4" />
                      </svg>
                      {outcome}
                    </li>
                  ))}
                </ul>
                {service.href && (
                  <Link className={styles.serviceLink} href={service.href}>
                    Explore {service.title}
                    <svg className={styles.arrow} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AreteIcon, type AreteIconName } from "./AreteIcon";
import styles from "./HomeApart.module.css";

const differentiators: Array<{ title: string; body: string; icon: AreteIconName }> = [
  {
    title: "Strategy + Execution",
    body: "We bridge the gap between boardroom vision and frontline results by combining a deep industry approach with our proprietary methodology.",
    icon: "target",
  },
  {
    title: "Integrated Approach",
    body: "Linking revenue growth, operational efficiency, and people impact into one connected transformation model.",
    icon: "network",
  },
  {
    title: "Tech-First, Human-Centric",
    body: "Leveraging digital tools to accelerate business performance without losing the human touch.",
    icon: "chip",
  },
  {
    title: "Proven Methodologies",
    body: "Lean, Industry 4.0, ESG, and Agile execution frameworks designed for measurable and sustainable transformation.",
    icon: "system",
  },
];

/* ---- Bridge geometry (viewBox 1200 × 300) ----
   The arch is a parabola from (60, 250) to (1140, 250) peaking 190 units above the deck,
   drawn as a quadratic curve. The four supports sit above the centre of each card column. */
const W = 1200;
const H = 300;
const DECK = 250;
const LEFT = 60;
const RIGHT = 1140;
const RISE = 190;
const archY = (x: number) => {
  const u = (x - (LEFT + RIGHT) / 2) / ((RIGHT - LEFT) / 2);
  return DECK - RISE * (1 - u * u);
};
const ARCH = `M${LEFT} ${DECK} Q${(LEFT + RIGHT) / 2} ${DECK - 2 * RISE} ${RIGHT} ${DECK}`;
const NODE_X = [150, 450, 750, 1050];

/* Fraction of the arch's length at which it reaches each support (computed once, numerically). */
const NODE_AT = (() => {
  const steps = 600;
  let length = 0;
  let prev = { x: LEFT, y: DECK };
  const at: number[] = [];
  const marks: Array<{ x: number; len: number }> = [];
  for (let i = 1; i <= steps; i += 1) {
    const x = LEFT + ((RIGHT - LEFT) * i) / steps;
    const point = { x, y: archY(x) };
    length += Math.hypot(point.x - prev.x, point.y - prev.y);
    marks.push({ x, len: length });
    prev = point;
  }
  NODE_X.forEach((nx) => {
    const mark = marks.find((m) => m.x >= nx) ?? marks[marks.length - 1];
    at.push(mark.len / length);
  });
  return at;
})();

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function HomeApart() {
  const sectionRef = useRef<HTMLElement>(null);
  const bridgeRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<SVGLineElement>(null);
  const archRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);
  const supportRefs = useRef<Array<SVGLineElement | null>>([]);
  const [reached, setReached] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);

  /* The bridge is built by scrolling: the deck goes down first, then the arch
     springs across, and each support (with its card) appears as the arch reaches it.
     Scrolling back up takes it apart again. */
  useEffect(() => {
    const bridge = bridgeRef.current;
    if (!bridge) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const paint = () => {
      frame = 0;
      let progress = 1;
      if (!reduced) {
        const box = bridge.getBoundingClientRect();
        const vh = window.innerHeight;
        // starts as the deck comes on screen, finishes when it is a little below the middle
        const deckY = box.top + box.height * (DECK / H);
        const start = vh * 0.96;
        const end = vh * 0.55;
        progress = clamp01((start - deckY) / (start - end));
      }
      const deck = clamp01(progress / 0.22);
      const arch = clamp01((progress - 0.16) / 0.66);
      deckRef.current?.style.setProperty("stroke-dashoffset", String(1 - deck));
      archRef.current?.style.setProperty("stroke-dashoffset", String(1 - arch));
      shadowRef.current?.style.setProperty("stroke-dashoffset", String(1 - arch));
      let count = 0;
      NODE_AT.forEach((at, i) => {
        const drop = clamp01((arch - at) / Math.max(0.02, Math.min(0.12, 1 - at)));
        supportRefs.current[i]?.style.setProperty("stroke-dashoffset", String(1 - drop));
        if (arch >= at - 0.005) count += 1;
      });
      setReached((prev) => (prev === count ? prev : count));
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      aria-labelledby="apart-heading"
      className={styles.section}
      id="what-sets-us-apart"
      ref={sectionRef}
    >
      <div className={styles.inner}>
        <header className={styles.head}>
          <div>
            <p className={styles.eyebrow}>What sets us apart</p>
            <h2 id="apart-heading">Where strategy becomes execution.</h2>
          </div>
          <p className={styles.contrast}>
            Most consulting firms help organisations decide what to do.{" "}
            <strong>We build the execution system that ensures it gets done.</strong>
          </p>
        </header>

        {/* ---------- The bridge ---------- */}
        <div className={styles.bridge} ref={bridgeRef}>
          <svg aria-hidden="true" className={styles.bridgeArt} preserveAspectRatio="none" viewBox={`0 0 ${W} ${H}`}>
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="apart-arch" x1={LEFT} x2={RIGHT} y1="0" y2="0">
                <stop offset="0" stopColor="#020c4f" />
                <stop offset="0.55" stopColor="#b31d7c" />
                <stop offset="1" stopColor="#c7a052" />
              </linearGradient>
            </defs>

            {/* the gap: two banks and the water line between them */}
            <path className={styles.bank} d={`M0 ${DECK} H${LEFT} V${H} H0 Z`} />
            <path className={styles.bank} d={`M${RIGHT} ${DECK} H${W} V${H} H${RIGHT} Z`} />

            {/* supports under each differentiator, continuing down to its card */}
            {NODE_X.map((x, i) => (
              <line
                className={`${styles.support}${focus === i ? ` ${styles.supportFocus}` : ""}`}
                key={x}
                pathLength={1}
                ref={(el) => {
                  supportRefs.current[i] = el;
                }}
                x1={x}
                x2={x}
                y1={archY(x)}
                y2={H}
              />
            ))}

            <path className={styles.archShadow} d={ARCH} pathLength={1} ref={shadowRef} />
            <path className={styles.arch} d={ARCH} pathLength={1} ref={archRef} />
            <line className={styles.deck} pathLength={1} ref={deckRef} x1={LEFT} x2={RIGHT} y1={DECK} y2={DECK} />
          </svg>

          <div className={styles.bankLabel} data-side="left">
            <span>
              <AreteIcon name="leader" />
            </span>
            Boardroom vision
          </div>
          <div className={styles.bankLabel} data-side="right">
            <span>
              <AreteIcon name="chart" />
            </span>
            Frontline results
          </div>
          <p className={styles.gapLabel}>The execution gap</p>

          {NODE_X.map((x, i) => (
            <span
              aria-hidden="true"
              className={`${styles.node}${i < reached ? ` ${styles.on}` : ""}${focus === i ? ` ${styles.nodeFocus}` : ""}`}
              key={x}
              style={
                {
                  left: `${(x / W) * 100}%`,
                  top: `${(archY(x) / H) * 100}%`,
                } as CSSProperties
              }
            >
              <AreteIcon name={differentiators[i].icon} />
            </span>
          ))}
        </div>

        {/* ---------- What each support stands for ---------- */}
        <ul className={styles.cards}>
          {differentiators.map((item, i) => (
            <li
              className={`${styles.card}${i < reached ? ` ${styles.on}` : ""}${focus === i ? ` ${styles.cardFocus}` : ""}`}
              key={item.title}
              onBlur={() => setFocus(null)}
              onFocus={() => setFocus(i)}
              onMouseEnter={() => setFocus(i)}
              onMouseLeave={() => setFocus(null)}
              tabIndex={0}
            >
              <span className={styles.cardIcon}>
                <AreteIcon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          <p className={styles.lead}>
            Powered by <strong>The Arete Execution System&trade;</strong>, we bridge the gap between boardroom vision and
            frontline results—combining deep expertise, integrated delivery, and a tech-enabled approach without losing
            the human touch. <em>Execution isn&apos;t an activity. It&apos;s a system.</em>
          </p>
          <div className={styles.cta}>
            <p>Ready to build an organisation that consistently executes?</p>
            <Link className={styles.ctaButton} href="/contact-us">
              Book an executive discussion
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

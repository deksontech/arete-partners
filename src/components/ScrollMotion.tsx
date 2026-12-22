"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  Plays a section's entrance once, when it scrolls into view.
  Sets data-motion="wait" while the section is still below the screen, then "run";
  the animations themselves live in globals.css. Without scripts, or for
  reduced-motion users, the attribute is never set and everything simply shows.
*/
/** Share of the section that must be on screen before it plays. */
const START_AT = 0.3;

export function ScrollMotion({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Hide it straight away unless enough is already on screen to start playing (or it has been scrolled past).
    const { top, height } = node.getBoundingClientRect();
    if (top >= 0 && window.innerHeight - top < height * START_AT) node.dataset.motion = "wait";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
        node.dataset.motion = "run";
        observer.disconnect();
      },
      { threshold: START_AT },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}

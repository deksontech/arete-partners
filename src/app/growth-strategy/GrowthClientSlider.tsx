"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
  Horizontal slider for the "Impact with Real Clients" stories on the Growth &
  Transformation page only. Cards scroll with native swipe/scroll-snap; the
  arrows and dots step one card at a time. One dot per reachable position
  (eight stories, three in view → six positions on desktop).
  Autoplay: advances every 5 seconds and loops back to the start; pauses on
  hover, keyboard focus, touch and hidden tabs, and is off for reduced motion.
*/

const AUTOPLAY_MS = 5000;
export function GrowthClientSlider({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const settleRef = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  /** Scroll offset that brings each card to the start, capped at the end of the track. */
  const offsets = useCallback((): number[] => {
    const track = trackRef.current;
    if (!track) return [];
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const max = track.scrollWidth - track.clientWidth;
    const base = track.getBoundingClientRect().left + padding;
    return (Array.from(track.children) as HTMLElement[]).map((card) =>
      Math.min(max, Math.max(0, track.scrollLeft + card.getBoundingClientRect().left - base)),
    );
  }, []);

  /** Card start positions that are actually distinct (the last few share the end offset). */
  const reachable = useCallback((): number[] => {
    const list = offsets();
    return list.filter((value, index) => index === 0 || value - list[index - 1] > 2);
  }, [offsets]);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const stops = reachable();
    let nearest = 0;
    stops.forEach((stop, index) => {
      if (Math.abs(stop - track.scrollLeft) < Math.abs(stops[nearest] - track.scrollLeft)) nearest = index;
    });
    indexRef.current = nearest;
    setActive(nearest);
    setPositions(Math.max(1, stops.length));
  }, [reachable]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    const onScroll = () => {
      window.clearTimeout(settleRef.current);
      settleRef.current = window.setTimeout(sync, 140);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.clearTimeout(settleRef.current);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || positions < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") goToRef.current(indexRef.current + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, positions]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const stops = reachable();
    const last = stops.length - 1;
    const next = index > last ? 0 : index < 0 ? last : index;
    indexRef.current = next;
    setActive(next);
    track.scrollTo({ left: stops[next], behavior: "smooth" });
  };
  const goToRef = useRef(goTo);
  useEffect(() => {
    goToRef.current = goTo;
  });

  return (
    <div
      className="growth-client-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="growth-client-editorial growth-client-slider__track"
        role="region"
        aria-roledescription="carousel"
        aria-label="Client impact stories"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); goTo(indexRef.current + 1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); goTo(indexRef.current - 1); }
        }}
      >
        {children}
      </div>

      <div className="growth-client-slider__controls">
        <div className="growth-client-slider__dots" role="group" aria-label="Choose a position">
          {Array.from({ length: positions }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to position ${index + 1} of ${positions}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <div className="growth-client-slider__arrows">
          <button type="button" aria-label="Previous story" onClick={() => goTo(indexRef.current - 1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next story" onClick={() => goTo(indexRef.current + 1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

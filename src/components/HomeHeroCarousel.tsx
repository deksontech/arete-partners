"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AreteIcon, type AreteIconName } from "./AreteIcon";
import { HeroVideo } from "./HeroVideo";

type HeroSlide = {
  eyebrow: string;
  title: string;
  titleLines?: [string, string];
  accent?: string;
  body: string;
  variant?: "system";
  primaryCtaHref: string;
  primaryCtaLabel: string;
  secondaryCtaHref: string;
  secondaryCtaLabel: string;
};

const systemPillars = [
  {
    icon: "target",
    title: "One",
    text: "execution philosophy.",
  },
  {
    icon: "puzzle",
    title: "Five",
    text: "key strategic capabilities.",
  },
  {
    icon: "chart",
    title: "One",
    text: "measurable outcome.",
  },
];

const systemCapabilities = [
  {
    icon: "knight",
    title: "Growth & Strategy",
    text: "Define where to play, how to win, and how to grow profitably.",
  },
  {
    icon: "people",
    title: "Shared Services & GCC",
    text: "Build global capability centers that scale performance and value.",
  },
  {
    icon: "chip",
    title: "Tech-Enabled Transformation",
    text: "Leverage technology, automation and data to drive measurable outcomes.",
  },
  {
    icon: "leaf",
    title: "ESG & Value Creation",
    text: "Embed sustainability into strategy and operations to create lasting value.",
  },
  {
    icon: "gear",
    title: "Business Process & Industry 4.0",
    text: "Stabilize operations, integrate Industry 4.0 and drive continuous improvement.",
  },
];

const slides: HeroSlide[] = [
  {
    eyebrow: "THE ARETE EXECUTION SYSTEM\u2122",
    title: "Transforming strategy into results that last",
    titleLines: ["Transforming strategy", "into results that last"],
    accent: "results",
    body: "We partner with enterprises where strategy remains intent and transformation stays fragmented\u2014turning ambition into executable roadmaps that deliver measurable, sustained business impact.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Book an Executive Discussion",
    secondaryCtaHref: "/#offerings",
    secondaryCtaLabel: "Explore Our Capabilities",
  },
  {
    eyebrow: "POWERED BY THE ARETE EXECUTION SYSTEM\u2122",
    title: "One execution philosophy. Five key strategic capabilities. One measurable outcome.",
    body: "Business performance that lasts.",
    variant: "system",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Book an Executive Discussion",
    secondaryCtaHref: "/#offerings",
    secondaryCtaLabel: "Explore Our Capabilities",
  },
  {
    eyebrow: "ENTERPRISE GROWTH & STRATEGY",
    title: "Turning strategy into measurable growth.",
    titleLines: ["Turning strategy into", "measurable growth."],
    accent: "growth",
    body: "We eliminate strategic noise, align enterprise priorities, and convert ambition into disciplined execution that delivers profitable growth and lasting competitive advantage.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Accelerate Growth",
    secondaryCtaHref: "/growth-strategy",
    secondaryCtaLabel: "Explore Growth & Strategy",
  },
  {
    eyebrow: "SHARED SERVICES & GLOBAL CAPABILITY CENTERS",
    title: "Building GCCs that create enterprise value.",
    titleLines: ["Building GCCs that create", "enterprise value."],
    accent: "value",
    body: "We design, establish, scale, and optimize modern capability centers through strong operating models, governance, intelligent automation, and measurable performance systems.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Build Your GCC Strategy",
    secondaryCtaHref: "/global-capability-centers",
    secondaryCtaLabel: "Explore GCC Solutions",
  },
  {
    eyebrow: "DIGITAL \u2022 AI \u2022 AUTOMATION",
    title: "Making technology accountable for business outcomes.",
    titleLines: ["Making technology accountable", "for business outcomes."],
    accent: "outcomes",
    body: "We integrate AI, automation, data, and digital platforms into operating models so every technology investment delivers measurable operational and financial impact.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Accelerate Digital Transformation",
    secondaryCtaHref: "/#offerings",
    secondaryCtaLabel: "Explore Digital Solutions",
  },
  {
    eyebrow: "ESG & ENTERPRISE VALUE",
    title: "Turning sustainability into enterprise value.",
    titleLines: ["Turning sustainability into", "enterprise value."],
    accent: "sustainability",
    body: "We embed ESG into strategy, governance, operations, and performance management to strengthen resilience, accelerate sustainable growth, and create long-term enterprise value.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Accelerate ESG Value",
    secondaryCtaHref: "/#offerings",
    secondaryCtaLabel: "Explore Our ESG Approach",
  },
  {
    eyebrow: "BUSINESS PROCESS EXCELLENCE & INDUSTRY 4.0",
    title: "Operational excellence powers digital excellence.",
    titleLines: ["Operational excellence powers", "digital excellence."],
    accent: "digital",
    body: "We simplify complexity, stabilize operations, and integrate Lean, Industry 4.0, automation, analytics, and performance management to deliver measurable business outcomes.",
    primaryCtaHref: "/contact-us",
    primaryCtaLabel: "Transform Operations",
    secondaryCtaHref: "/business-process-industry-4-0",
    secondaryCtaLabel: "Explore Process Excellence",
  },
];

export function HomeHeroCarousel({ systemOnly = false }: { systemOnly?: boolean } = {}) {
  const visibleSlides = systemOnly ? slides.filter((slide) => slide.variant === "system") : slides.filter((slide) => slide.variant !== "system");
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = visibleSlides[activeIndex];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || systemOnly) return;

    const timer = window.setTimeout(
      () => setActiveIndex((current) => (current + 1) % visibleSlides.length),
      activeIndex === 0 ? 7600 : 4600,
    );

    return () => window.clearTimeout(timer);
  }, [activeIndex, systemOnly, visibleSlides.length]);

  const showPrevious = () => {
    setActiveIndex((current) => (current === 0 ? visibleSlides.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % visibleSlides.length);
  };

  const renderIcon = (icon: string) => {
    const names: Record<string, AreteIconName> = {
      target: "target",
      puzzle: "puzzle",
      chart: "chart",
      knight: "knight",
      people: "people",
      chip: "chip",
      leaf: "leaf",
    };
    return <AreteIcon name={names[icon] ?? "system"} />;
  };

  const renderTitleLine = (line: string) => {
    if (!activeSlide.accent || !line.includes(activeSlide.accent)) return line;

    const [before, after] = line.split(activeSlide.accent);
    return <>{before}<em>{activeSlide.accent}</em>{after}</>;
  };

  return (
    <section className={`home-classic-slider ${activeSlide.variant === "system" ? "home-classic-slider--system home-execution-system-section" : "home-classic-slider--split home-hero--centered"}`} aria-roledescription={systemOnly ? undefined : "carousel"} aria-label={systemOnly ? "The Arete Execution System" : "Homepage hero"}>
      <div className={`home-classic-slider__media${systemOnly ? "" : " home-hero-video"}`} aria-hidden="true">
        {systemOnly ? (
          <Image alt="" fill priority sizes="100vw" src="/assets/home-hero-background.jpeg" />
        ) : (
          /* Manhattan skyline at dusk (Pexels video 5828490, chosen by the client). 1080p, played forward then backward so it loops without a jump, no audio. Previous night clip kept as hero-skyline.mp4. */
          <HeroVideo className="home-hero-video__clip" poster="/assets/hero-skyline-dusk-poster.jpg" src="/assets/hero-skyline-dusk.mp4" />
        )}
      </div>

      {!systemOnly ? <button
        aria-label="Previous slide"
        className="home-classic-slider__arrow home-classic-slider__arrow--prev"
        onClick={showPrevious}
        type="button"
      >
        {"<"}
      </button> : null}
      {!systemOnly ? <button
        aria-label="Next slide"
        className="home-classic-slider__arrow home-classic-slider__arrow--next"
        onClick={showNext}
        type="button"
      >
        {">"}
      </button> : null}

      <div className={`container home-classic-slider__inner ${activeSlide.variant === "system" ? "home-classic-slider__inner--system" : "home-classic-slider__inner--split"}`}>
        {activeSlide.variant === "system" ? (
          <article className="home-classic-slider__system" key={activeSlide.title}>
            <Image alt="Arete Partners" className="home-classic-slider__system-logo" height={843} src="/assets/arete-partners-logo-transparent.png" width={842} />
            <div className="home-classic-slider__system-kicker">
              <span />
              <p>Powered by</p>
              <span />
            </div>
            {/* Only the hero carries the page's single H1; the system section below it uses an H2. */}
            {systemOnly ? (
              <h2 className="home-classic-slider__system-title">
                The Arete Execution System
                <sup>{"\u2122"}</sup>
              </h2>
            ) : (
              <h1>
                The Arete Execution System
                <sup>{"\u2122"}</sup>
              </h1>
            )}
            <div className="home-classic-slider__system-pillars">
              {systemPillars.map((pillar) => (
                <div className="home-classic-slider__system-pillar" key={pillar.title + pillar.text}>
                  {renderIcon(pillar.icon)}
                  <strong>{pillar.title}</strong>
                  <span>{pillar.text}</span>
                </div>
              ))}
            </div>
            <div className="home-classic-slider__system-grid">
              {systemCapabilities.map((capability, index) => (
                <div className="home-classic-slider__system-card" key={capability.title}>
                  <div className="home-classic-slider__system-icon">{renderIcon(capability.icon)}</div>
                  <h2>{capability.title}</h2>
                  <p>{capability.text}</p>
                  {index < systemCapabilities.length - 1 ? <span className="home-classic-slider__system-chevron" aria-hidden="true" /> : null}
                </div>
              ))}
            </div>
            <div className="home-classic-slider__system-outcome">
              <span />
              <p>One measurable outcome</p>
              <span />
            </div>
            <strong className="home-classic-slider__system-result">{activeSlide.body}</strong>
          </article>
        ) : (
          <article className="home-classic-slider__copy" key={activeSlide.title}>
              <Image
                alt="Arete Partners"
                className="home-classic-slider__slide-logo"
                height={843}
                src="/assets/arete-partners-logo-transparent.png"
                width={842}
              />
              <span className="home-classic-slider__rule" aria-hidden="true" />
              <p className="home-classic-slider__eyebrow">{activeSlide.eyebrow}</p>
              <h1>
                {activeSlide.titleLines?.map((line, index) => (
                  <span className="home-classic-slider__title-line" key={line}>
                    {index > 0 ? " " : null}
                    {renderTitleLine(line)}
                  </span>
                )) ?? activeSlide.title}
              </h1>
              <p>{activeSlide.body}</p>
              <div className="home-classic-slider__actions">
                <Link className="home-classic-slider__cta home-classic-slider__cta--primary" href={activeSlide.primaryCtaHref}>
                  {activeSlide.primaryCtaLabel}
                </Link>
                <Link className="home-classic-slider__cta home-classic-slider__cta--secondary" href={activeSlide.secondaryCtaHref}>
                  {activeSlide.secondaryCtaLabel}
                </Link>
              </div>
          </article>
        )}
      </div>

      {!systemOnly ? <div className="home-classic-slider__dots" role="tablist" aria-label="Hero slides">
        {visibleSlides.map((slide, index) => (
          <button
            aria-label={`Show ${slide.eyebrow}`}
            aria-selected={index === activeIndex}
            className={index === activeIndex ? "is-active" : ""}
            key={slide.title}
            onClick={() => setActiveIndex(index)}
            role="tab"
            type="button"
          />
        ))}
      </div> : null}
    </section>
  );
}

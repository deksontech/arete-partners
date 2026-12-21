"use client";

import { useId, useState } from "react";

type Challenge = { icon: string; title: string; bullets: readonly string[] };

// Key Challenges on the industry pages: the challenge titles are a list of buttons on the left, and the one
// that is selected opens its detail on the right. The first is open on arrival so the panel is never empty.
// On phones the detail opens under the selected title instead (accordion).
export default function ChallengeExplorer({ items }: { items: Challenge[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div className="challenge-explorer">
      <div className="challenge-explorer__list">
        <p className="challenge-explorer__hint">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5.2-3l-2.3-4a1.5 1.5 0 0 1 2.6-1.5L9 14" /></svg>
          Select a challenge to see what it involves
        </p>
        <ul role="tablist" aria-label="Key challenges" aria-orientation="vertical">
          {items.map((item, index) => {
            const selected = index === active;
            return (
              <li key={item.title} className={selected ? "is-active" : undefined}>
                <button
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      const next = (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
                      setActive(next);
                      document.getElementById(`${baseId}-tab-${next}`)?.focus();
                    }
                  }}
                >
                  <span className="challenge-explorer__icon" aria-hidden="true">{item.icon}</span>
                  <span className="challenge-explorer__title">{item.title}</span>
                  <svg className="challenge-explorer__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                </button>
                {selected ? (
                  <ul className="challenge-explorer__inline">
                    {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="challenge-explorer__panel" role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active}`} key={active}>
        <div className="challenge-explorer__panel-head">
          <span className="challenge-explorer__panel-icon" aria-hidden="true">{current.icon}</span>
          <div>
            <p className="challenge-explorer__kicker">Key challenge</p>
            <h3>{current.title}</h3>
          </div>
        </div>
        <ul>
          {current.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
        {items.length > 1 ? (
          <div className="challenge-explorer__foot">
          <div className="challenge-explorer__dots" aria-hidden="true">
            {items.map((item, index) => <span key={item.title} className={index === active ? "is-on" : undefined} />)}
          </div>
          <button type="button" className="challenge-explorer__next" onClick={() => setActive((active + 1) % items.length)}>
            Next: {items[(active + 1) % items.length].title}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

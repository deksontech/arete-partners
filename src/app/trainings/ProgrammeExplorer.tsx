"use client";

import { useState } from "react";
import styles from "./trainings.module.css";
import { TrainingIcon } from "./TrainingIcon";

type Programme = {
  title: string;
  subtitle: string;
  themes: string[];
  school: string;
  duration: string;
};

export function ProgrammeExplorer({ programmes }: { programmes: Programme[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.explorer}>
      <div className={styles.explorerTabs} role="tablist" aria-label="Flagship programmes" aria-orientation="vertical">
        {programmes.map((programme, index) => (
          <button
            key={programme.title}
            id={`programme-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`programme-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            className={styles.explorerTab}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              const next = (active + (event.key === "ArrowDown" ? 1 : -1) + programmes.length) % programmes.length;
              setActive(next);
              document.getElementById(`programme-tab-${next}`)?.focus();
            }}
          >
            <span>{programme.title}</span>
            <small>{programme.duration}</small>
          </button>
        ))}
      </div>

      {programmes.map((programme, index) => (
        <div
          key={programme.title}
          id={`programme-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`programme-tab-${index}`}
          hidden={active !== index}
          className={styles.explorerPanel}
        >
          <div className={styles.explorerMeta}>
            <span><TrainingIcon name="settings" /><small>School</small>{programme.school}</span>
            <span><TrainingIcon name="clock" /><small>Duration</small>{programme.duration}</span>
          </div>
          <h3>{programme.title}</h3>
          <p className={styles.explorerSubtitle}>{programme.subtitle}</p>
          <ul className={styles.checks}>
            {programme.themes.map((theme) => (
              <li key={theme}><TrainingIcon name="check" />{theme}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

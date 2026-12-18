/*
  "Watch how we do this" video link used on the Growth & Transformation page.
  To add a video, paste its YouTube URL into GROWTH_VIDEOS below. Until a URL is
  set, the button still shows (so the layout can be reviewed) but is not clickable.
*/

import styles from "./videoLink.module.css";

export const GROWTH_VIDEOS = {
  /** Beside "From scattered initiatives to a single growth & transformation spine" */
  spine: "",
  /** Beside the "Start a no-cost conversation" button under Engagement Triggers */
  triggers: "",
} as const;

export function VideoLink({ href, label = "Watch how we do this", tone = "light" }: { href: string; label?: string; tone?: "light" | "plain" }) {
  const content = (
    <>
      <span className={styles.play} aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
      </span>
      <span className={styles.text}>
        <b>{label}</b>
        <small>{href ? "Video on YouTube" : "Video link to be added"}</small>
      </span>
    </>
  );

  const className = `${styles.link} ${tone === "plain" ? styles.plain : ""}`;

  if (!href) {
    return <span className={`${className} ${styles.pending}`} aria-disabled="true">{content}</span>;
  }

  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}

/* Line icons for the Cement Industry page: navy line work with one gold accent stroke. */

import type { ReactNode } from "react";
import type { CementIconName } from "./content";

export function CementIcon({ name, className }: { name: CementIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

const paths: Record<CementIconName, ReactNode> = {
  growth: (
    <>
      <path d="M6 41h36M11 41v-9h6v9M21 41V27h6v14M31 41V21h6v20" />
      <path data-accent="" d="M9 25c9-3 17-8 26-17M29 8h6v6" />
    </>
  ),
  flame: (
    <>
      <path d="M24 42c-8 0-13-5-13-12 0-8 7-11 8-20 5 3 9 8 9 14 2-1 3-3 3-5 4 3 6 7 6 11 0 7-5 12-13 12Z" />
      <path data-accent="" d="M24 42c-3 0-5-2-5-5 0-4 3-5 5-9 2 4 5 5 5 9 0 3-2 5-5 5Z" />
    </>
  ),
  truck: (
    <>
      <path d="M4 12h24v20H4zM28 19h8l6 7v6H28z" />
      <circle cx="12" cy="35" r="4" />
      <circle cx="34" cy="35" r="4" />
      <path data-accent="" d="M9 19h12M9 25h8" />
    </>
  ),
  chip: (
    <>
      <path d="M14 14h20v20H14zM19 8v6M24 8v6M29 8v6M19 34v6M24 34v6M29 34v6M8 19h6M8 24h6M8 29h6M34 19h6M34 24h6M34 29h6" />
      <path data-accent="" d="M19 19h10v10H19z" />
    </>
  ),
  leaf: (
    <>
      <path d="M38 8C20 9 9 18 10 34c14 2 25-8 28-26Z" />
      <path data-accent="" d="M8 41c7-11 14-17 25-24" />
    </>
  ),
  people: (
    <>
      <circle cx="24" cy="14" r="5" />
      <circle cx="12" cy="18" r="4" />
      <circle cx="36" cy="18" r="4" />
      <path d="M15 33c0-5 4-9 9-9s9 4 9 9M5 32c0-4 3-7 7-7M43 32c0-4-3-7-7-7" />
      <path data-accent="" d="M10 40c8-5 20-5 28 0" />
    </>
  ),
  gear: (
    <>
      <path d="M21 6h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" />
      <circle data-accent="" cx="24" cy="24" r="6" />
    </>
  ),
  network: (
    <>
      <path d="M22 16 14 30M26 16l8 14M18 35h12" />
      <circle data-accent="" cx="24" cy="12" r="5" />
      <circle data-accent="" cx="12" cy="35" r="5" />
      <circle data-accent="" cx="36" cy="35" r="5" />
    </>
  ),
  mine: (
    <>
      <path d="M4 40 17 20l7 9 6-7 14 18z" />
      <path data-accent="" d="M30 6l8 8M38 6 26 18M34 10l-6 6" />
    </>
  ),
  factory: (
    <>
      <path d="M5 41V24l10 6v-6l10 6V14h6v-6h5v6h5v27zM5 41h38" />
      <path data-accent="" d="M12 35h4M20 35h4M30 35h6" />
    </>
  ),
  handshake: (
    <>
      <path d="M42 6l2 22h-4M6 6 4 28l13 13a2 2 0 1 0 6-6M6 8h16" />
      <path data-accent="" d="M22 34l4 4a2 2 0 1 0 6-6M28 28l5 5a2 2 0 1 0 6-6l-7.76-7.76a6 6 0 0 0-8.48 0l-1.76 1.76a2 2 0 1 1-6-6l5.62-5.62a11.58 11.58 0 0 1 14.12-1.74l.94.56a4 4 0 0 0 2.84.5L42 8" />
    </>
  ),
  target: (
    <>
      <circle cx="22" cy="26" r="15" />
      <circle cx="22" cy="26" r="9" />
      <circle cx="22" cy="26" r="3" />
      <path data-accent="" d="M22 26 37 11M35 6l2 5 5 2" />
    </>
  ),
  layers: (
    <>
      <path data-accent="" d="M24 7 41 15 24 23 7 15z" />
      <path d="M7 23l17 8 17-8M7 31l17 8 17-8" />
    </>
  ),
  shield: (
    <>
      <path d="M24 5c6 5 12 5 17 6v11c0 10-6 17-17 21C13 39 7 32 7 22V11c5-1 11-1 17-6Z" />
      <path data-accent="" d="m17 24 5 5 10-11" />
    </>
  ),
};

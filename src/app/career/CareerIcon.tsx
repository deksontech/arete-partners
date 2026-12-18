/*
  Two-tone line icons for the Careers page, drawn to match the supplied artwork:
  navy line work (currentColor) with one gold or plum accent stroke per icon.
*/

import type { ReactNode } from "react";

export type CareerIconName =
  | "globe"
  | "growth"
  | "people"
  | "laptop"
  | "sprout"
  | "target"
  | "bolt"
  | "book"
  | "team"
  | "layers"
  | "lock"
  | "star"
  | "chip"
  | "gear"
  | "nodes";

export function CareerIcon({ name, className }: { name: CareerIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

const paths: Record<CareerIconName, ReactNode> = {
  globe: (
    <>
      <circle cx="24" cy="22" r="14" />
      <path d="M10 22h28M24 8c-5 4-7 9-7 14s2 10 7 14M24 8c5 4 7 9 7 14s-2 10-7 14M13 14h22M13 30h22" />
      <path data-accent="gold" d="M6 30c6 8 30 5 37-14" />
    </>
  ),
  growth: (
    <>
      <path d="M6 41h36M11 41v-9h6v9M21 41V27h6v14M31 41V21h6v20" />
      <path data-accent="plum" d="M9 25c9-3 17-8 26-17M29 8h6v6" />
    </>
  ),
  people: (
    <>
      <circle cx="24" cy="14" r="5" />
      <circle cx="12" cy="18" r="4" />
      <circle cx="36" cy="18" r="4" />
      <path d="M15 33c0-5 4-9 9-9s9 4 9 9M5 32c0-4 3-7 7-7M43 32c0-4-3-7-7-7" />
      <path data-accent="gold" d="M10 40c8-5 20-5 28 0" />
    </>
  ),
  laptop: (
    <>
      <path d="M10 11h28v21H10zM5 36h38l-3 4H8z" />
      <path data-accent="gold" d="M17 28v-3M22 28v-7M27 28v-10M32 28v-13" />
    </>
  ),
  sprout: (
    <>
      <path d="M24 38V23M24 23c0-8 6-13 14-13 0 8-6 13-14 13ZM24 27c0-6-5-10-11-10 0 6 5 10 11 10Z" />
      <path data-accent="gold" d="M11 41c8-4 18-4 26 0" />
    </>
  ),
  target: (
    <>
      <circle cx="22" cy="26" r="15" />
      <circle cx="22" cy="26" r="9" />
      <circle cx="22" cy="26" r="3" />
      <path data-accent="plum" d="M22 26 37 11M35 6l2 5 5 2M37 11l-1-6M37 11l6-1" />
    </>
  ),
  bolt: (
    <>
      <path d="M27 6 15 27h10l-3 15 13-22H25z" />
      <path data-accent="gold" d="M14 12a16 16 0 0 0-1 24M34 36a16 16 0 0 0 1-24" />
    </>
  ),
  book: (
    <>
      <path d="M24 13v24M24 13c-4-3-11-4-16-3v24c5-1 12 0 16 3M24 13c4-3 11-4 16-3v24c-5-1-12 0-16 3" />
      <path data-accent="gold" d="M7 41h34" />
    </>
  ),
  team: (
    <>
      <circle cx="24" cy="12" r="5" />
      <circle cx="11" cy="16" r="4" />
      <circle cx="37" cy="16" r="4" />
      <path d="M14 31c0-6 4-10 10-10s10 4 10 10M4 29c0-4 3-7 7-7M44 29c0-4-3-7-7-7" />
      <path data-accent="gold" d="M8 39c6-6 26-6 32 0" />
    </>
  ),
  layers: (
    <>
      <path data-accent="gold" d="M24 7 41 15 24 23 7 15z" />
      <path d="M7 23l17 8 17-8M7 31l17 8 17-8" />
    </>
  ),
  lock: (
    <>
      <path d="M13 21h22v20H13zM17 21v-6a7 7 0 0 1 14 0v6" />
      <path data-accent="gold" d="M24 29.5v4.5" />
      <circle data-accent="gold" cx="24" cy="29" r="1.5" />
    </>
  ),
  star: (
    <>
      <path d="m24 6 5.3 11.2L41 19l-8.7 8.4 2 12.1L24 33.6l-10.3 5.9 2-12.1L7 19l11.7-1.8z" />
      <path data-accent="gold" d="M29.3 17.2 41 19l-8.7 8.4 2 12.1" />
    </>
  ),
  chip: (
    <>
      <path d="M14 14h20v20H14zM19 8v6M24 8v6M29 8v6M19 34v6M24 34v6M29 34v6M8 19h6M8 24h6M8 29h6M34 19h6M34 24h6M34 29h6" />
      <path data-accent="gold" d="M19 19h10v10H19z" />
    </>
  ),
  gear: (
    <>
      <path d="M21 6h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" />
      <circle data-accent="gold" cx="24" cy="24" r="6" />
    </>
  ),
  nodes: (
    <>
      <path d="M22 16 14 30M26 16l8 14M18 35h12" />
      <circle data-accent="gold" cx="24" cy="12" r="5" />
      <circle data-accent="gold" cx="12" cy="35" r="5" />
      <circle data-accent="gold" cx="36" cy="35" r="5" />
    </>
  ),
};

import type { ReactNode } from "react";

/*
  Arete icon set: one consistent line style for the homepage icons.
  24px grid, outlines only; stroke colour, width and size come from CSS
  (see the "Icon line quality" block at the end of globals.css).
*/
export type AreteIconName =
  | "target"
  | "people"
  | "leader"
  | "globe"
  | "handshake"
  | "system"
  | "network"
  | "chip"
  | "star"
  | "brain"
  | "leaf"
  | "process"
  | "chart"
  | "shield"
  | "puzzle"
  | "knight"
  | "pin"
  | "merge"
  | "building"
  | "clipboard"
  | "cap"
  | "screen"
  | "gauge"
  | "robot"
  | "report"
  | "heart"
  | "cloudDown"
  | "sprout"
  | "cycle"
  | "workflow"
  | "org"
  | "coins"
  | "compass"
  | "gear"
  | "truck";

const shapes: Record<AreteIconName, ReactNode> = {
  target: (
    <>
      <circle cx={11} cy={13} r={8} />
      <circle cx={11} cy={13} r={4} />
      <path d="M11 13 19.5 4.5M16 4.5h3.5V8" />
    </>
  ),
  people: (
    <>
      <circle cx={12} cy={7.5} r={3} />
      <path d="M6.5 19.5v-.75a5.5 5.5 0 0 1 11 0v.75" />
      <circle cx={5} cy={10} r={2} />
      <path d="M1.75 18.5v-.25a3.5 3.5 0 0 1 3.1-3.48" />
      <circle cx={19} cy={10} r={2} />
      <path d="M22.25 18.5v-.25a3.5 3.5 0 0 0-3.1-3.48" />
    </>
  ),
  leader: (
    <>
      <circle cx={9.5} cy={7.5} r={3.5} />
      <path d="M3 20v-.5a6.5 6.5 0 0 1 9.4-5.8" />
      <rect x={13.5} y={14} width={8.5} height={6.5} rx={1.3} />
      <path d="M16 14v-1.2a.8.8 0 0 1 .8-.8h1.9a.8.8 0 0 1 .8.8V14M13.5 17h8.5" />
    </>
  ),
  globe: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3Z" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </>
  ),
  system: (
    <>
      <circle cx={12} cy={12} r={3} />
      <circle cx={12} cy={12} r={6.5} />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.75 1.75M16.95 16.95l1.75 1.75M18.7 5.3l-1.75 1.75M7.05 16.95 5.3 18.7" />
    </>
  ),
  network: (
    <>
      <circle cx={12} cy={12.5} r={2.3} />
      <circle cx={12} cy={4} r={1.8} />
      <circle cx={4.8} cy={8.6} r={1.8} />
      <circle cx={19.2} cy={8.6} r={1.8} />
      <circle cx={7} cy={19.6} r={1.8} />
      <circle cx={17} cy={19.6} r={1.8} />
      <path d="M12.00 9.30L12.00 6.70M9.19 10.98L7.17 9.89M14.81 10.98L16.83 9.89M10.16 15.12L8.55 17.39M13.84 15.12L15.45 17.39" />
    </>
  ),
  chip: (
    <>
      <rect x={7} y={7} width={10} height={10} rx={2} />
      <rect x={10.25} y={10.25} width={3.5} height={3.5} rx={0.6} />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </>
  ),
  star: (
    <>
      <path d="m12 3 2.65 5.37 5.93.86-4.29 4.18 1.01 5.9L12 16.52 6.7 19.31l1.01-5.9-4.29-4.18 5.93-.86L12 3Z" />
    </>
  ),
  brain: (
    <>
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M9 13a4.5 4.5 0 0 0 3-4 4.5 4.5 0 0 0 3 4" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C11.5 4.4 5.6 9.4 6 18c8.6.4 13.6-5.5 14-14Z" />
      <path d="M4 20c3.6-5.6 7.6-9 12.5-12" />
    </>
  ),
  process: (
    <>
      <path d="M2.5 19.5a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2V8.5l-6.5 4.5V8.5L8.5 13V4.5a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2Z" />
      <path d="M7 17.25h1M11.5 17.25h1M16 17.25h1" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17M6.5 17v-3M12 17v-5M17.5 17v-7" />
      <path d="m4 9.5 4.5-4 3.5 2.75L18.5 3M14.75 3h3.75v3.75" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3c2.5 1.9 5.2 2.4 8 2.6V11c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V5.6C6.8 5.4 9.5 4.9 12 3Z" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  puzzle: (
    <>
      <path d="M9.5 4h5v3.2a1.8 1.8 0 1 0 3.3 1V8H20v5h-1.3a1.8 1.8 0 1 0 0 3.5H20V20h-5.5v-1.3a1.8 1.8 0 1 0-3.5 0V20H5.5v-4.5h1.3a1.8 1.8 0 1 0 0-3.5H5.5V7.5h4Z" />
    </>
  ),
  knight: (
    <>
      <path d="M7 20.5h11M8.5 20.5c0-3.2 1.1-5.3 3.3-7.2-2.1.4-3.7-.1-4.8-1.4l1.5-2.6C9.2 6.2 11.6 3.9 15.5 3.5c.5 1.9 2.5 3.6 2.5 7.6 0 3.4-1 6.2-1.6 9.4" />
      <path d="M13.5 7.5h.01" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0Z" />
      <circle cx={12} cy={10} r={3} />
    </>
  ),
  merge: (
    <>
      <circle cx={9} cy={12} r={6.25} />
      <circle cx={15} cy={12} r={6.25} />
    </>
  ),
  building: (
    <>
      <path d="M6 21V5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 5v16M3.5 21h17M10 21v-3.5h4V21" />
      <path d="M9.5 7.5h1M13.5 7.5h1M9.5 11h1M13.5 11h1M9.5 14.5h1M13.5 14.5h1" />
    </>
  ),
  clipboard: (
    <>
      <path d="M9 4.5H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2" />
      <rect x={9} y={2.75} width={6} height={3.75} rx={1} />
      <path d="m9 13.75 2.1 2.1 4-4.35" />
    </>
  ),
  cap: (
    <>
      <path d="M12 5 1.8 10 12 15l10.2-5L12 5Z" />
      <path d="M6 12.2V17c3.5 2.7 8.5 2.7 12 0v-4.8M22.2 10v5.5" />
    </>
  ),
  screen: (
    <>
      <rect x={3} y={4} width={18} height={12.5} rx={2} />
      <path d="M8.5 20.5h7M12 16.5v4M9.5 8l-2 2.25 2 2.25M14.5 8l2 2.25-2 2.25" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.6 18.5a9 9 0 1 1 14.8 0" />
      <circle cx={12} cy={14} r={1.6} />
      <path d="m13.2 12.8 3.3-3.3" />
    </>
  ),
  robot: (
    <>
      <rect x={4.5} y={8.5} width={15} height={11.5} rx={2.5} />
      <path d="M12 8.5V5M9 12.75v1.25M15 12.75v1.25M9.75 17h4.5M2 12.75v3M22 12.75v3" />
      <circle cx={12} cy={3.75} r={1.25} />
    </>
  ),
  report: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 14.5l2.1 2.1 4-4.35" />
    </>
  ),
  heart: (
    <>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </>
  ),
  cloudDown: (
    <>
      <path d="M4.4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2" />
      <path d="M12 12v9M8.5 17.5 12 21l3.5-3.5" />
    </>
  ),
  sprout: (
    <>
      <path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z" />
    </>
  ),
  cycle: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-5h5" />
    </>
  ),
  workflow: (
    <>
      <rect x={3} y={3} width={7.5} height={7.5} rx={1.6} />
      <rect x={13.5} y={13.5} width={7.5} height={7.5} rx={1.6} />
      <path d="M6.75 10.5v4.25a2.5 2.5 0 0 0 2.5 2.5h4.25" />
    </>
  ),
  org: (
    <>
      <rect x={8.75} y={3} width={6.5} height={5} rx={1.2} />
      <rect x={2.5} y={16} width={6.5} height={5} rx={1.2} />
      <rect x={15} y={16} width={6.5} height={5} rx={1.2} />
      <path d="M12 8v4M5.75 16v-2.5a1.5 1.5 0 0 1 1.5-1.5h9.5a1.5 1.5 0 0 1 1.5 1.5V16" />
    </>
  ),
  coins: (
    <>
      <circle cx={8} cy={8} r={6} />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2Z" />
      <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21" />
    </>
  ),
  gear: (
    <>
      <path d="M10.31 5.10L10.61 2.80L13.39 2.80L13.69 5.10L15.68 5.93L17.52 4.52L19.48 6.48L18.07 8.32L18.90 10.31L21.20 10.61L21.20 13.39L18.90 13.69L18.07 15.68L19.48 17.52L17.52 19.48L15.68 18.07L13.69 18.90L13.39 21.20L10.61 21.20L10.31 18.90L8.32 18.07L6.48 19.48L4.52 17.52L5.93 15.68L5.10 13.69L2.80 13.39L2.80 10.61L5.10 10.31L5.93 8.32L4.52 6.48L6.48 4.52L8.32 5.93Z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  truck: (
    <>
      <path d="M8.9 17.5h5.6V6H2.5v11.5h2" />
      <path d="M14.5 9.5h3.7l3.3 3.8v4.2h-1.6M14.5 17.5h1" />
      <circle cx="6.7" cy="17.6" r="2.1" />
      <circle cx="17.7" cy="17.6" r="2.1" />
    </>
  ),
};

export function AreteIcon({ name, className }: { name: AreteIconName; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      {shapes[name]}
    </svg>
  );
}

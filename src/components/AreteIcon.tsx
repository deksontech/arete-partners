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
  | "knight";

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
      <path d="M12 5.5a3 3 0 0 0-5.5-1.6A3.4 3.4 0 0 0 3.8 8.6a3.4 3.4 0 0 0 .4 6.2A3.4 3.4 0 0 0 8 19.5a3 3 0 0 0 4-.6Z" />
      <path d="M12 5.5a3 3 0 0 1 5.5-1.6 3.4 3.4 0 0 1 2.7 4.7 3.4 3.4 0 0 1-.4 6.2 3.4 3.4 0 0 1-3.8 4.7 3 3 0 0 1-4-.6Z" />
      <path d="M12 5.5v13.4M8 9.5h2M7.5 14h2.5M14 10.5h2.5M14 15h2" />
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
      <path d="M3 20.5V10l5 3v-3l5 3V8.5l8 4.5v7.5Z" />
      <path d="M7 17h2M11.5 17h2M16 17h2" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17M7 17.5v-3.5M12 17.5V11M17 17.5V8" />
      <path d="m4.5 11 4.5-4 3.5 2.5 6-5.5M15.5 4h3v3" />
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
};

export function AreteIcon({ name, className }: { name: AreteIconName; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      {shapes[name]}
    </svg>
  );
}

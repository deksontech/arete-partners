import type { ReactNode } from "react";

/* Line icons for the eight sectors, on a 24px grid (same set as the header menu). */
export type IndustryIconName = "pill" | "factory" | "pulse" | "umbrella" | "plane" | "car" | "globe" | "cap";

const shapes: Record<IndustryIconName, ReactNode> = {
  pill: (
    <>
      <rect x="3.2" y="8.5" width="17.6" height="7" rx="3.5" transform="rotate(-45 12 12)" />
      <path d="m9.5 9.5 5 5" />
    </>
  ),
  factory: (
    <>
      <path d="M3 20.5V11l5 3V11l5 3V5.5h4l1.5 15" />
      <path d="M3 20.5h18" />
      <path d="M7 17h2M12 17h2" />
    </>
  ),
  pulse: (
    <>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
      <path d="M7 12.5h2.5l1.3-2.3 2 4.3 1.3-2h2.9" />
    </>
  ),
  umbrella: (
    <>
      <path d="M3 12a9 9 0 0 1 18 0Z" />
      <path d="M12 12v6a2 2 0 0 1-4 0" />
      <path d="M12 3v.5" />
    </>
  ),
  plane: (
    <>
      <path d="M10.2 13.8 3.5 11l1.6-1.6 7.4 1.1 4.2-4.2a1.9 1.9 0 0 1 2.7 2.7l-4.2 4.2 1.1 7.4-1.6 1.6-2.8-6.7" />
      <path d="m7 17 1.5-1.5" />
    </>
  ),
  car: (
    <>
      <path d="M4 16.5v-4l2-4.5a2 2 0 0 1 1.8-1.2h8.4A2 2 0 0 1 18 8l2 4.5v4" />
      <path d="M3.5 12.5h17v4h-17Z" />
      <circle cx="7.5" cy="18" r="1.6" />
      <circle cx="16.5" cy="18" r="1.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5Z" />
    </>
  ),
  cap: (
    <>
      <path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5Z" />
      <path d="M6.5 11.5v4.5c1.5 1.3 3.4 2 5.5 2s4-.7 5.5-2v-4.5" />
      <path d="M21.5 9.5v5" />
    </>
  ),
};

export function IndustryIcon({ name, className }: { name: IndustryIconName; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      {shapes[name]}
    </svg>
  );
}

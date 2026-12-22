import { AreteIcon, type AreteIconName } from "./AreteIcon";
import { ScrollMotion } from "./ScrollMotion";

/*
  "Our Services" on the industry pages comes in three shapes:
  - honeycomb: Pharma, Insurance, Global Capability Centers (markup stays in IndustryDirectionPage)
  - path: Industrial Manufacturing, Aerospace & Defence, Education
  - wheel: Healthcare, Automotive
*/
/** Rising curve through the six stops; the stop positions in globals.css (.svc-path) match it. */
const RISE = "M-20 336C0 335.0 47 333.3 100 330C153 326.7 233 324.0 300 316C367 308.0 433 297.7 500 282C567 266.3 633 243.7 700 222C767 200.3 833 173.7 900 152C967 130.3 1052 105.7 1100 92C1148 78.3 1172 73.7 1186 70";

type Layout = "path" | "wheel";

const SERVICE_LAYOUTS: Record<string, { layout: Layout; icons: AreteIconName[] }> = {
  "/industrial-manufacturing-sector": { layout: "path", icons: ["compass", "gear", "truck", "robot", "shield", "people"] },
  "/aerospace-defence": { layout: "path", icons: ["compass", "clipboard", "process", "workflow", "truck", "leader"] },
  "/education": { layout: "path", icons: ["compass", "cap", "screen", "gear", "handshake", "leader"] },
  "/healthcare": { layout: "wheel", icons: ["chart", "workflow", "heart", "screen", "shield", "org"] },
  "/automotive": { layout: "wheel", icons: ["target", "gauge", "network", "chip", "star", "people"] },
};

export const servicesLayout = (route: string) => SERVICE_LAYOUTS[route];

export function IndustryServices({ route, label, items }: { route: string; label: string; items: { title: string; body: string }[] }) {
  const { layout, icons } = SERVICE_LAYOUTS[route];
  const Frame = layout === "path" ? ScrollMotion : "div";
  return (
    <div className="industry-shell">
      <Frame className={`svc-${layout}`}>
        <header className="svc-head">
          <p>Our Services</p>
          <h2>End-to-End Transformation Capabilities for {label}</h2>
        </header>
        {layout === "wheel" ? (
          <svg className="svc-ring" viewBox="0 0 480 480" fill="none" aria-hidden="true">
            <circle cx="240" cy="240" r="200" />
            {[-1, 1].map((side) =>
              [-150, 0, 150].map((y) => {
                const x = 240 + side * Math.round(Math.sqrt(200 ** 2 - y ** 2));
                return <path d={`M${x} ${240 + y}H${side < 0 ? 0 : 480}`} key={`${side}${y}`} />;
              }),
            )}
          </svg>
        ) : null}
        {layout === "path" ? (
          <svg className="svc-rise" viewBox="0 0 1200 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="svc-gold" gradientUnits="userSpaceOnUse" x1="0" x2="1200" y1="0" y2="0">
                <stop offset="0" stopColor="#c7a052" stopOpacity="0" />
                <stop offset="0.07" stopColor="#a87a2a" />
                <stop offset="0.22" stopColor="#e9cd85" />
                <stop offset="0.38" stopColor="#c7a052" />
                <stop offset="0.55" stopColor="#f5e2a6" />
                <stop offset="0.72" stopColor="#c2963f" />
                <stop offset="0.88" stopColor="#efd48b" />
                <stop offset="1" stopColor="#b98a34" />
              </linearGradient>
            </defs>
            <path className="svc-rise__glow" d={RISE} />
            <path className="svc-rise__line" d={RISE} stroke="url(#svc-gold)" />
            <path className="svc-rise__shine" d={RISE} transform="translate(0 -2.5)" />
            <path className="svc-rise__spark" d={RISE} pathLength={100} />
            <path className="svc-rise__tip" d="M1210 62 1164 50 1177 71.5 1173 96Z" />
          </svg>
        ) : null}
        {items.map((item, index) => (
          <article className="svc-item" key={item.title}>
            <span className="svc-icon" aria-hidden="true"><AreteIcon name={icons[index]} /></span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </Frame>
    </div>
  );
}

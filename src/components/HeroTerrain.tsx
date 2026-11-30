import styles from "./HeroTerrain.module.css";

/*
  Hero background: a topographic map of a summit (echoing the Arete mountain mark)
  with a gold route climbing to the peak. Navy field, plum contours, gold route.
  On load the contours draw in, then the route traces to the summit; after that
  everything is still. Reduced motion shows the finished map.
*/

const VIEW_W = 1600;
const VIEW_H = 900;
const SUMMIT = { x: 1140, y: 360 };
const RINGS = 17;

// Deterministic, smooth "noise" so the terrain looks natural but never changes.
function radiusAt(theta: number, ring: number) {
  return (
    1 +
    0.17 * Math.sin(2 * theta + 0.7 + ring * 0.11) +
    0.09 * Math.sin(3 * theta + 2.1 - ring * 0.07) +
    0.05 * Math.sin(5 * theta + 4.0 + ring * 0.05) +
    0.025 * Math.sin(8 * theta + 1.3)
  );
}

// Catmull-Rom spline through points, as a closed cubic Bézier path.
function smoothClosed(points: Array<[number, number]>) {
  const n = points.length;
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

function smoothOpen(points: Array<[number, number]>) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const contours = Array.from({ length: RINGS }, (_, ring) => {
  const base = 26 + ring * 36 + ring * ring * 0.9; // slopes ease out toward the foot
  // The centre drifts a little ring by ring, so one face is steeper than the other.
  const cx = SUMMIT.x - ring * 7;
  const cy = SUMMIT.y + ring * 6;
  const points: Array<[number, number]> = [];
  const samples = 72;
  for (let s = 0; s < samples; s += 1) {
    const theta = (s / samples) * Math.PI * 2;
    const r = base * radiusAt(theta, ring);
    points.push([cx + Math.cos(theta) * r * 1.42, cy + Math.sin(theta) * r]);
  }
  return { d: smoothClosed(points), index: ring % 4 === 3 };
});

// The route: from the lower left of the map, switching back up the slope to the summit.
const ROUTE = smoothOpen([
  [640, 960],
  [760, 820],
  [930, 760],
  [905, 650],
  [1010, 590],
  [1000, 500],
  [1085, 450],
  [SUMMIT.x, SUMMIT.y],
]);

export function HeroTerrain({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`${styles.terrain}${className ? ` ${className}` : ""}`}
      preserveAspectRatio="xMidYMid slice"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    >
      <defs>
        <pattern height="28" id="hero-grid" patternUnits="userSpaceOnUse" width="28">
          <circle cx="1" cy="1" fill="#b31d7c" r="1" />
        </pattern>
        <radialGradient cx={SUMMIT.x} cy={SUMMIT.y} gradientUnits="userSpaceOnUse" id="hero-glow" r="620">
          <stop offset="0" stopColor="#b31d7c" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#b31d7c" stopOpacity="0.08" />
          <stop offset="1" stopColor="#b31d7c" stopOpacity="0" />
        </radialGradient>
        {/* Reveal mask for the dashed route: a solid stroke that draws along it. */}
        <mask id="hero-route-mask" maskUnits="userSpaceOnUse">
          <path className={styles.routeReveal} d={ROUTE} fill="none" pathLength={1} stroke="#fff" strokeWidth="8" />
        </mask>
      </defs>

      <rect className={styles.grid} fill="url(#hero-grid)" height={VIEW_H} width={VIEW_W} />
      <rect fill="url(#hero-glow)" height={VIEW_H} width={VIEW_W} />

      <g className={styles.contours}>
        {contours.map((c, i) => (
          <path
            className={c.index ? styles.indexLine : styles.line}
            d={c.d}
            key={i}
            pathLength={1}
            style={{ animationDelay: `${(RINGS - 1 - i) * 70}ms` }}
          />
        ))}
      </g>

      <path className={styles.route} d={ROUTE} mask="url(#hero-route-mask)" />

      <g transform={`translate(${SUMMIT.x} ${SUMMIT.y})`}>
        <g className={styles.summit}>
          <circle className={styles.summitHalo} r="26" />
          <circle className={styles.summitRing} r="12" />
          <circle className={styles.summitDot} r="5" />
        </g>
      </g>
    </svg>
  );
}

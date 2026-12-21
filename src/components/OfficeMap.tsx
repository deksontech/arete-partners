import type { CSSProperties } from "react";

/**
 * "Our Locations" world map for the Contact Us page.
 * The dotted map (public/assets/world-map-dots.svg) is an equirectangular projection cropped to 78°N–58°S,
 * so a city's pin position is a straight conversion from its longitude and latitude.
 */
const MAP_NORTH = 78;
const MAP_SOUTH = -58;

type Office = { city: string; lat: number; lon: number; label: "left" | "right" };

const REGIONS: { region: string; offices: Office[] }[] = [
  {
    region: "India",
    offices: [
      { city: "Gurugram", lat: 28.46, lon: 77.03, label: "right" },
      { city: "Mumbai", lat: 19.08, lon: 72.88, label: "right" },
    ],
  },
  { region: "Middle East", offices: [{ city: "Dubai", lat: 25.2, lon: 55.27, label: "left" }] },
  { region: "Australia", offices: [{ city: "Sydney", lat: -33.87, lon: 151.21, label: "left" }] },
];

function position({ lat, lon }: Office): CSSProperties {
  return {
    left: `${((lon + 180) / 360) * 100}%`,
    top: `${((MAP_NORTH - lat) / (MAP_NORTH - MAP_SOUTH)) * 100}%`,
  };
}

export function OfficeMap() {
  return (
    <section className="office-map" aria-labelledby="office-map-title">
      <div className="container">
        <header className="office-map__head">
          <p className="office-map__kicker">Our Locations</p>
          <h2 id="office-map-title">Where you can <span>find us</span></h2>
          <p className="office-map__lead">Close to our clients across India, the Middle East and Australia.</p>
        </header>

        <div className="office-map__canvas">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="office-map__dots" height={378} src="/assets/world-map-dots.svg" width={1000} />
          {REGIONS.flatMap(({ offices }) => offices).map((office) => (
            <span className={`office-map__pin office-map__pin--${office.label}`} key={office.city} style={position(office)}>
              <i aria-hidden="true" />
              <b>{office.city}</b>
            </span>
          ))}
        </div>

        <ul className="office-map__regions">
          {REGIONS.map(({ region, offices }) => (
            <li key={region}>
              <small>{region}</small>
              <strong>{offices.map((office) => office.city).join(" · ")}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

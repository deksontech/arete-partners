import type { NextConfig } from "next";

// Legacy WordPress URLs mapped to their new routes. Kept here (not in src/content) so the
// config never depends on a content export that might be removed.
const legacyRedirects = [
  { source: "/contact/", destination: "/contact-us", permanent: true },
  { source: "/blog", destination: "/insights", permanent: true },
  { source: "/blog/", destination: "/insights", permanent: true },
  { source: "/services/growth-strategy/", destination: "/growth-transformation", permanent: true },
  { source: "/services/shared-services-gcc/", destination: "/service-delivery", permanent: true },
  { source: "/services/tech-enabled-transformation/", destination: "/corporate-function", permanent: true },
  { source: "/services/esg-value-creation/", destination: "/services", permanent: true },
  { source: "/services/business-process-operational-excellence/", destination: "/operational-excellence", permanent: true },
  { source: "/industries/pharmaceutical-sector/", destination: "/pharmaceutical-sector", permanent: true },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

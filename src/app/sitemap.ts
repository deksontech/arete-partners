import type { MetadataRoute } from "next";
import { livePages } from "@/content/live";
import { SITE_URL as siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const docxRoutes = [
    "/business-process-industry-4-0",
    "/operational-excellence-tech-enabled-transformation",
    "/shared-services-gcc",
    "/service-delivery",
    "/industrial-manufacturing-sector",
    "/healthcare",
    "/insurance",
    "/aerospace-defence",
    "/automotive",
    "/global-capability-centers",
    "/education",
    "/cement-industry",
    "/insights",
    "/insights/from-make-or-buy-to-value-orchestration",
    "/insights/digital-operating-core",
    "/insights/adaptive-manufacturing-networks",
    "/insights/capability-to-value-system",
    "/insights/capability-to-value-maturity-assessment",
    "/insights/lean-digital-academy",
    "/insights/employee-ideas-to-enterprise-innovation",
    "/insights/mom-4-manufacturing-operating-model",
    "/insights/value-chain-health-index",
    "/insights/margin-recovery-imperative",
    "/insights/pharma-excellence-beyond-compliance",
    "/insights/economics-of-patient-flow",
    "/insights/gcc-beyond-cost-arbitrage",
    "/insights/claims-profitability-equation",
    "/insights/aerospace-programme-excellence",
    "/insights/intelligent-institution",
    "/insights/economics-of-energy-transition",
    "/insights/high-performance-hospital",
    "/insights/healthcare-working-capital",
    "/insights/intelligent-healthcare-enterprise",
    "/insights/intelligent-pharma-enterprise",
    "/insights/when-growth-exposes-the-gaps",
    "/insights/automated-to-adaptive-factories",
    "/insights/cement-competitiveness-equation",
    "/insights/adaptive-manufacturing-enterprise",
    "/advisory-board",
    "/advisory-board/sandeep-kumar-srivastava",
    "/advisory-board/anil-kumar-dwivedi",
    "/advisory-board/anand-prakash",
    "/privacy-policy",
    "/terms-of-use",
  ];

  return [
    ...livePages.filter((page) => page.route !== "/industries" && page.route !== "/products" && page.route !== "/services").map((page) => ({
    url: `${siteUrl}${page.route}`,
    lastModified: new Date("2026-07-27"),
    changeFrequency: page.route === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: page.route === "/" ? 1 : 0.7,
    })),
    ...docxRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date("2026-07-27"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

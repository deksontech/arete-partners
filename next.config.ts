import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import path from "node:path";

// CSS-module class names: make the production build (next build --webpack) produce the same shape as
// the dev server (Turbopack): "<File>-module__<hash>__<class>", e.g. "Header-module__a1b2c3__panel".
// globals.css overrides match module classes by that shape ([class$="__panel"], [class*="career-module"]...).
// Without this, webpack names them "Header_panel__xyz12" and those overrides silently stop working on the live site.
function sameNamesAsDev(context: { resourcePath: string; rootContext: string }, _template: string, localName: string) {
  const file = path.basename(context.resourcePath).replace(/\.module\.(css|scss|sass)$/, "-module").replace(/[^a-zA-Z0-9_-]/g, "_");
  const relative = path.relative(context.rootContext, context.resourcePath).split(path.sep).join("/");
  const hash = createHash("md5").update(relative).digest("hex").slice(0, 6);
  return `${file}__${hash}__${localName}`;
}

type LoaderEntry = { loader?: string; options?: { modules?: { getLocalIdent?: unknown } | boolean } };
type Rule = { oneOf?: Rule[]; rules?: Rule[]; use?: unknown };
function useDevClassNames(rules: unknown[] | undefined) {
  for (const raw of rules ?? []) {
    if (!raw || typeof raw !== "object") continue;
    const rule = raw as Rule;
    if (rule.oneOf) useDevClassNames(rule.oneOf);
    if (rule.rules) useDevClassNames(rule.rules);
    if (!Array.isArray(rule.use)) continue;
    for (const entry of rule.use as LoaderEntry[]) {
      const modules = entry && typeof entry === "object" ? entry.options?.modules : undefined;
      if (typeof entry?.loader === "string" && entry.loader.includes("css-loader") && modules && typeof modules === "object") {
        modules.getLocalIdent = sameNamesAsDev;
      }
    }
  }
}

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
  webpack(config) {
    useDevClassNames(config.module?.rules);
    return config;
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

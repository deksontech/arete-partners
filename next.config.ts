import type { NextConfig } from "next";
import { redirects as redirectMap } from "./src/content/site";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return redirectMap;
  },
};

export default nextConfig;

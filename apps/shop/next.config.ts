import type { NextConfig } from "next";
import { withYak } from "@yak/react/withYak";

// The "js-max" settings: fewer, larger JS chunks on Turbopack.
const jsMaxChunking: NextConfig["experimental"] = {
  turbopackChunking: {
    maxChunkCountPerGroup: 8,
    minChunkSize: 400_000,
    requestCost: 2_000_000,
    maxMergeChunkSize: 1_000_000,
  },
};

// The "css-graph" setting: Turbopack's graph-based CSS chunking.
const cssGraphChunking: NextConfig["experimental"] = { cssChunking: "graph" };

function experimental(): NextConfig["experimental"] {
  if (process.env.TURBOPACK_JS_MAX) return jsMaxChunking;
  if (process.env.TURBOPACK_CSS_GRAPH) return cssGraphChunking;
  return {};
}

const nextConfig: NextConfig = {
  // Each build writes to its own folder so the builds can sit side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  transpilePackages: [
    "@example/account",
    "@example/auth",
    "@example/campaigns",
    "@example/cart",
    "@example/checkout",
    "@example/data",
    "@example/editorial",
    "@example/home",
    "@example/layout",
    "@example/pdp",
    "@example/product",
    "@example/reviews",
    "@example/search",
    "@example/service",
    "@example/shared",
    "@example/theme",
    "@example/ui",
  ],
  experimental: experimental(),
};

export default withYak(nextConfig);

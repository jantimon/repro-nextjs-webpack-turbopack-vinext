import type { NextConfig } from "next";
import { withYak } from "@yak/react/withYak";

// The "js-max" settings: fewer, larger JS chunks on Turbopack.
const jsMaxChunking = {
  turbopackChunking: {
    maxChunkCountPerGroup: 8,
    minChunkSize: 400_000,
    requestCost: 2_000_000,
    maxMergeChunkSize: 1_000_000,
  },
} satisfies NextConfig["experimental"];

// The "css-graph" setting: Turbopack's graph-based CSS chunking.
const cssGraphChunking = { cssChunking: "graph" } satisfies NextConfig["experimental"];

function experimental() {
  if (process.env.TURBOPACK_JS_MAX) return jsMaxChunking;
  if (process.env.TURBOPACK_CSS_GRAPH) return cssGraphChunking;
  return {};
}

// vite.config.ts hands this object to vinext: vinext must not see withYak's webpack hook.
export const nextConfig = {
  // Each build writes to its own folder so the builds can sit side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Only the "css-first" build reads pages/_document.ts.
  pageExtensions: process.env.WEBPACK_CSS_FIRST ? ["tsx", "ts"] : ["tsx"],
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
} satisfies NextConfig;

// withYak changes the object it gets, so give it a copy.
export default withYak({ ...nextConfig });

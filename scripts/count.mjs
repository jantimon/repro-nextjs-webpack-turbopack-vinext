// Prints, per build and page, the JS and CSS files the browser loads at start
// and their size. "At start" = the files build-manifest.json lists for /_app
// plus the page (what the HTML links to). Polyfills are left out: modern
// browsers skip them.
//
// Usage: node scripts/count.mjs [distDir …]   (default: the builds in apps/shop)

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

const pages = [
  "/",
  "/product/[slug]",
  "/list/[category]",
  "/search",
  "/cart",
  "/404",
  "/account",
  "/account/addresses",
  "/account/orders",
  "/account/orders/[id]",
  "/account/register",
  "/account/reviews",
  "/account/settings",
  "/account/sign-in",
  "/brand/[slug]",
  "/checkout",
  "/checkout/confirmation",
  "/checkout/delivery",
  "/checkout/payment",
  "/checkout/review",
  "/club",
  "/compare",
  "/deals",
  "/gift-cards",
  "/guides",
  "/guides/[slug]",
  "/help",
  "/help/[topic]",
  "/new",
  "/product/[slug]/accessories",
  "/product/[slug]/questions",
  "/product/[slug]/reviews",
  "/product/[slug]/specs",
  "/stores",
  "/stores/[id]",
  "/stories/[id]",
  "/wishlist",
];

const distDirs =
  process.argv.length > 2
    ? process.argv.slice(2)
    : [".next-webpack", ".next-turbopack", ".next-turbopack-js-max", ".next-turbopack-css-graph"]
        .map((name) => join("apps/shop", name))
        .filter((name) => existsSync(join(name, "build-manifest.json")));

function brotliSize(buffer) {
  return brotliCompressSync(buffer, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
}

function kb(bytes) {
  return (bytes / 1024).toFixed(1);
}

for (const distDir of distDirs) {
  const manifest = JSON.parse(readFileSync(join(distDir, "build-manifest.json"), "utf8"));
  const rows = [];
  for (const page of ["/_app", ...pages]) {
    if (!manifest.pages[page]) {
      console.warn(`${distDir}: ${page} is not in build-manifest.json`);
      continue;
    }
    const files = new Set(
      page === "/_app"
        ? manifest.pages["/_app"]
        : [...manifest.pages["/_app"], ...manifest.pages[page]],
    );
    const totals = { js: 0, css: 0, jsBytes: 0, cssBytes: 0, jsBrotli: 0, cssBrotli: 0 };
    for (const file of files) {
      const kind = file.endsWith(".css") ? "css" : "js";
      const content = readFileSync(join(distDir, file));
      totals[kind] += 1;
      totals[`${kind}Bytes`] += content.length;
      totals[`${kind}Brotli`] += brotliSize(content);
    }
    rows.push({
      page: page === "/_app" ? "_app alone" : page,
      "JS files": totals.js,
      "CSS files": totals.css,
      "JS KB": kb(totals.jsBytes),
      "CSS KB": kb(totals.cssBytes),
      "JS KB br": kb(totals.jsBrotli),
      "CSS KB br": kb(totals.cssBrotli),
    });
  }
  console.log(`\n${distDir}`);
  console.table(rows);
}

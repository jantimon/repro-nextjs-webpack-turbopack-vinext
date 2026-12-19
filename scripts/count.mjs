// Prints, per build and page, the JS and CSS files the browser loads at start
// and their size.
// - Next.js: the files build-manifest.json lists for /_app plus the page (what
//   the HTML links to). Polyfills are left out: modern browsers skip them.
// - vinext: the client entry, _app and the page, with their static imports and
//   CSS, from the Vite manifest (.vite/manifest.json).
//
// Usage: node scripts/count.mjs [distDir …]   (default: the builds in apps/shop)

import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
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

const builds = {
  ".next-webpack": "build:webpack",
  ".next-webpack-css-first": "build:webpack:css-first",
  ".next-turbopack": "build:turbopack",
  ".next-turbopack-js-max": "build:turbopack:js-max",
  ".next-turbopack-css-graph": "build:turbopack:css-graph",
  "dist-vinext": "build:vinext",
};
const distDirs =
  process.argv.length > 2
    ? process.argv.slice(2)
    : Object.keys(builds).map((name) => join("apps/shop", name));

// Next.js: page → files, read from build-manifest.json.
function nextFiles(distDir) {
  const manifest = JSON.parse(readFileSync(join(distDir, "build-manifest.json"), "utf8"));
  const app = manifest.pages["/_app"];
  const files = { "/_app": app };
  for (const page of pages) {
    if (manifest.pages[page]) files[page] = [...app, ...manifest.pages[page]];
  }
  return { root: distDir, files };
}

// vinext: page → files, read from the Vite manifest by following static imports.
function vinextFiles(distDir) {
  const root = join(distDir, "client");
  const manifest = JSON.parse(readFileSync(join(root, ".vite/manifest.json"), "utf8"));
  const collect = (keys) => {
    const seen = new Set();
    const visit = (key) => {
      if (seen.has(key)) return;
      seen.add(key);
      manifest[key].imports?.forEach(visit);
    };
    keys.forEach(visit);
    return [...seen].flatMap((key) => [manifest[key].file, ...(manifest[key].css ?? [])]);
  };
  const entry = Object.keys(manifest).find((key) => manifest[key].isEntry);
  const start = [entry, "pages/_app.tsx"];
  const files = { "/_app": collect(start) };
  for (const page of pages) {
    const source = `pages${page === "/" ? "/index" : page}.tsx`;
    const key = manifest[source] ? source : source.replace(/\.tsx$/, "/index.tsx");
    if (manifest[key]) files[page] = collect([...start, key]);
  }
  return { root, files };
}

function brotliSize(buffer) {
  return brotliCompressSync(buffer, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
}

function kb(bytes) {
  return (bytes / 1024).toFixed(1);
}

let missing = false;
for (const distDir of distDirs) {
  const isVinext = existsSync(join(distDir, "client/.vite/manifest.json"));
  if (!isVinext && !existsSync(join(distDir, "build-manifest.json"))) {
    const script = builds[basename(distDir)];
    console.error(`\n${distDir}: not built${script ? `, run \`pnpm ${script}\`` : ""}`);
    missing = true;
    continue;
  }
  const { root, files: filesByPage } = isVinext ? vinextFiles(distDir) : nextFiles(distDir);
  const rows = [];
  for (const page of ["/_app", ...pages]) {
    if (!filesByPage[page]) {
      console.warn(`${distDir}: ${page} is not in the build`);
      continue;
    }
    const totals = { js: 0, css: 0, jsBytes: 0, cssBytes: 0, jsBrotli: 0, cssBrotli: 0 };
    for (const file of new Set(filesByPage[page])) {
      const kind = file.endsWith(".css") ? "css" : "js";
      const content = readFileSync(join(root, file));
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
if (missing) process.exitCode = 1;

// Times the product page of each build on an emulated phone over a throttled 4G link and prints
// the medians. Per page load: Chromium (iPhone 13 profile, empty cache) opens the page and taps
// the "Stores" button every 100 ms until its dialog opens. Times are ms after the HTML's first byte.
//
// Usage: pnpm bench [--runs 30] [distDir …], e.g. `pnpm bench --runs 10 .next-webpack`
// Each build is served by its own `next start` (or `vinext start`) behind cdn.mjs; the browser
// reaches all of them through one shaper.mjs. The builds take turns; run 0 is a warm-up and is
// left out.

import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, devices } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shop = join(root, "apps/shop");
const bin = (name) => join(shop, "node_modules/.bin", name);
const host = ["--hostname", "127.0.0.1"];
const next = (dist, port) => [
  bin("next"),
  ["start", "--port", port, ...host],
  { NEXT_DIST_DIR: dist },
];
const vinext = (dist, port) => [
  bin("vinext"),
  ["start", "--outDir", dist, "--port", port, ...host],
  {},
];

const BUILDS = [
  { name: "webpack", dist: ".next-webpack", script: "build:webpack", start: next },
  {
    name: "webpack css-first",
    dist: ".next-webpack-css-first",
    script: "build:webpack:css-first",
    start: next,
  },
  { name: "Turbopack", dist: ".next-turbopack", script: "build:turbopack", start: next },
  {
    name: "Turbopack js-max",
    dist: ".next-turbopack-js-max",
    script: "build:turbopack:js-max",
    start: next,
  },
  {
    name: "Turbopack css-graph",
    dist: ".next-turbopack-css-graph",
    script: "build:turbopack:css-graph",
    start: next,
  },
  { name: "vinext", dist: "dist-vinext", script: "build:vinext", start: vinext },
];

const NETWORK = { rttMs: 60, downKbit: 9_000, upKbit: 1_500 };
const PAGE = "/product/tarnwick-ridge-2-tent";
const TAP_INTERVAL_MS = 100;
const SHAPER_PORT = 4300;
const serverPort = (index) => 4101 + index;
const cdnPort = (index) => 4201 + index;

const args = process.argv.slice(2);
const runsFlag = args.indexOf("--runs");
const runs = runsFlag === -1 ? 30 : Number(args[runsFlag + 1]);
const names =
  runsFlag === -1 ? args : args.filter((_, index) => index !== runsFlag && index !== runsFlag + 1);
const builds = names.length ? BUILDS.filter((build) => names.includes(build.dist)) : BUILDS;

const missing = builds.filter((build) => !existsSync(join(shop, build.dist)));
if (missing.length) {
  for (const build of missing)
    console.error(`${build.name} is not built, run \`pnpm ${build.script}\``);
  process.exit(1);
}

const children = [];
function start(command, args, env = {}) {
  const child = spawn(command, args, {
    cwd: shop,
    env: { ...process.env, ...env },
    stdio: ["ignore", "ignore", "inherit"],
  });
  children.push(child);
  return child;
}
function stopAll() {
  for (const child of children) child.kill();
}
process.on("exit", stopAll);
process.on("SIGINT", () => process.exit(130));
process.on("SIGTERM", () => process.exit(143));

async function waitForOk(url) {
  for (let attempt = 0; attempt < 120; attempt++) {
    const status = await fetch(url).then(
      (response) => response.status,
      () => 0,
    );
    if (status === 200) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`${url} did not answer`);
}

const certDir = mkdtempSync(join(tmpdir(), "bench-cert-"));
const cert = join(certDir, "cert.pem");
const key = join(certDir, "key.pem");
execFileSync(
  "openssl",
  [
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-nodes",
    "-days",
    "1",
    "-subj",
    "/CN=localhost",
    "-keyout",
    key,
    "-out",
    cert,
  ],
  { stdio: "ignore" },
);

builds.forEach((build, index) => {
  const [command, args, env] = build.start(build.dist, String(serverPort(index)));
  start(command, args, { NODE_ENV: "production", ...env });
});
start(process.execPath, [
  join(root, "bench/cdn.mjs"),
  ...builds.map((_, index) => `${cdnPort(index)}=${serverPort(index)}`),
]);
const { rttMs, downKbit, upKbit } = NETWORK;
start(process.execPath, [
  join(root, "bench/shaper.mjs"),
  String(SHAPER_PORT),
  cert,
  key,
  String(rttMs),
  String(downKbit),
  String(upKbit),
]);
for (const [index] of builds.entries()) {
  for (let warm = 0; warm < 3; warm++) await waitForOk(`http://127.0.0.1:${cdnPort(index)}${PAGE}`);
}

// Runs in the page: keeps the Stores button in view, reports where it is, and notes when its dialog opens.
function watchStoresButton() {
  const visible = (element) => {
    const box = element.getBoundingClientRect();
    return box.width > 0 && box.height > 0;
  };
  const BUTTON = 'button[type="button"]:not([aria-controls])';
  const findButton = () =>
    [...document.querySelectorAll(BUTTON)].find(
      (button) => (button.textContent ?? "").trim() === "Stores" && visible(button),
    );
  const dialogOpen = () =>
    [...document.querySelectorAll('[role="dialog"], dialog[open]')].some(
      (dialog) =>
        visible(dialog) &&
        [...dialog.querySelectorAll("h1, h2, h3")].some((heading) =>
          /in our stores$/.test(heading.textContent.trim()),
        ),
    );
  // A tap that misses the button while the layout still moves must not follow a link.
  addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element && event.target.closest(BUTTON))) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  let last = "";
  const check = () => {
    if (window.benchDialogAt) return;
    if (dialogOpen()) {
      window.benchDialogAt = performance.now();
      window.benchDialogOpened();
      return;
    }
    const button = findButton();
    if (!button) return;
    let box = button.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      button.scrollIntoView({ block: "center" });
      box = button.getBoundingClientRect();
    }
    const point = {
      x: Math.round(box.left + Math.min(box.width / 2, 40)),
      y: Math.round(box.top + box.height / 2),
    };
    if (`${point.x},${point.y}` !== last) {
      last = `${point.x},${point.y}`;
      window.benchButtonAt(point);
    }
  };
  new MutationObserver(check).observe(document, {
    subtree: true,
    childList: true,
    attributes: true,
  });
  const everyFrame = () => {
    check();
    if (!window.benchDialogAt) requestAnimationFrame(everyFrame);
  };
  requestAnimationFrame(everyFrame);
}

const withTimeout = (promise, ms, message) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms).unref()),
  ]);

async function loadAndTap(browser, index, run) {
  const context = await browser.newContext({
    ...devices["iPhone 13"],
    ignoreHTTPSErrors: true,
    proxy: { server: `http://127.0.0.1:${SHAPER_PORT}`, bypass: "<-loopback>" },
  });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.clearBrowserCache");
    let button = null;
    let buttonFound;
    const buttonShown = new Promise((resolve) => (buttonFound = resolve));
    let dialogOpened = false;
    await page.exposeFunction("benchButtonAt", (point) => {
      button = point;
      buttonFound();
    });
    await page.exposeFunction("benchDialogOpened", () => (dialogOpened = true));
    await page.addInitScript(watchStoresButton);

    const navigation = page.goto(`https://localhost:${cdnPort(index)}${PAGE}`, {
      waitUntil: "commit",
      timeout: 60_000,
    });
    await withTimeout(buttonShown, 60_000, "Stores button never appeared");
    // Same offset for every build in a run, spread over the tap interval across runs.
    await new Promise((resolve) => setTimeout(resolve, (run * 37) % TAP_INTERVAL_MS));
    const tapsStarted = Date.now();
    while (!dialogOpened) {
      if (Date.now() - tapsStarted > 60_000) throw new Error("dialog never opened");
      void cdp
        .send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [button] })
        .catch(() => {});
      void cdp
        .send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
        .catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, TAP_INTERVAL_MS));
    }
    await navigation;
    await page.waitForFunction(() => performance.getEntriesByName("app-hydrated").length, null, {
      timeout: 10_000,
    });
    return await page.evaluate(() => {
      const firstByte = performance.getEntriesByType("navigation")[0].responseStart;
      const after = (time) => time - firstByte;
      return {
        firstByte,
        fcp: after(performance.getEntriesByName("first-contentful-paint")[0].startTime),
        hydrated: after(performance.getEntriesByName("app-hydrated")[0].startTime),
        tap: after(window.benchDialogAt),
      };
    });
  } finally {
    await context.close();
  }
}

const browser = await chromium.launch({
  channel: "chromium",
  args: ["--ignore-certificate-errors"],
});
const results = builds.map(() => []);
for (let run = 0; run <= runs; run++) {
  // Each build goes first equally often.
  const order = builds.map((_, index) => (index + run) % builds.length);
  for (const index of order) {
    for (let attempt = 1; ; attempt++) {
      try {
        const row = await loadAndTap(browser, index, run);
        if (row.firstByte < rttMs)
          throw new Error(`first byte after ${Math.round(row.firstByte)} ms: not throttled`);
        if (run > 0) results[index].push(row);
        break;
      } catch (error) {
        if (attempt === 3) throw error;
        console.error(`${builds[index].name}, run ${run}: ${error.message}, retrying`);
      }
    }
  }
  process.stderr.write(`\rrun ${run} of ${runs} done`);
}
process.stderr.write("\n");
await browser.close();

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const medians = results.map((rows) => ({
  fcp: median(rows.map((row) => row.fcp)),
  hydrated: median(rows.map((row) => row.hydrated)),
  tap: median(rows.map((row) => row.tap)),
}));
const cell = (value, base) => {
  const gap = Math.round(value) - Math.round(base);
  return `${Math.round(value)} ms${value === base ? "" : ` (${gap >= 0 ? "+" : ""}${gap})`}`;
};
console.log(
  `\n${PAGE}, iPhone 13, ${rttMs} ms RTT, ${downKbit / 1000} Mbit/s down, ${upKbit / 1000} Mbit/s up, median of ${runs} runs, ms after the HTML's first byte\n`,
);
console.table(
  Object.fromEntries(
    builds.map((build, index) => [
      build.name,
      {
        "First paint (FCP)": cell(medians[index].fcp, medians[0].fcp),
        "Page ready (app-hydrated)": cell(medians[index].hydrated, medians[0].hydrated),
        "First working tap": cell(medians[index].tap, medians[0].tap),
      },
    ]),
  ),
);
process.exit();

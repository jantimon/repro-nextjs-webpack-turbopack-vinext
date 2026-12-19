# Same Next.js Pages Router app: 4 stylesheets with webpack, 164 with Turbopack, 107 with vinext

On 4G, webpack starts the product page with 4 stylesheets and is hydrated at 421 ms; Turbopack loads 164 stylesheets, paints 44 ms earlier and is hydrated 78 ms later; vinext loads 107, paints 45 ms earlier and is hydrated 63 ms later.

<img src="docs/hero.svg" width="880" alt="Product page in Chrome, emulated: iPhone 13 profile, 4G, one filmstrip per build. Turbopack and vinext paint first: first paint at 252 and 251 ms after first byte, webpack at 296 ms. webpack is hydrated at 421 ms, Turbopack at 499 ms (78 ms later), vinext at 484 ms (63 ms later). Files at start: webpack 20 JS and 4 CSS, Turbopack 15 JS and 164 CSS, vinext 129 JS and 107 CSS.">

## Chrome, emulated: iPhone 13 profile, throttled 4G

| Build                                                       | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |     Hydrated | First working tap |
| ----------------------------------------------------------- | ----------------------: | ---------------------------: | ----------------: | -----------: | ----------------: |
| webpack                                                     |                  20 / 4 |                      14.6 KB |            296 ms |       421 ms |            446 ms |
| Turbopack                                                   |                15 / 164 |                      36.7 KB |            252 ms | 499 ms (+78) |      525 ms (+79) |
| Turbopack, fewer JS files (`build:turbopack:js-max`)        |                 5 / 164 |                      36.7 KB |            250 ms | 497 ms (+76) |      519 ms (+73) |
| Turbopack, graph CSS chunking (`build:turbopack:css-graph`) |                15 / 173 |                      37.4 KB |            254 ms | 504 ms (+83) |      527 ms (+81) |
| vinext                                                      |               129 / 107 |                      30.0 KB |            251 ms | 484 ms (+63) |      518 ms (+72) |

`/product/tarnwick-ridge-2-tent`, 4G (60 ms RTT, 9 Mbit/s down, 1.5 Mbit/s up), HTTP/2, median of 30 runs, ms after the HTML's first byte. Next.js 16.4.6, vinext 1.4.9, React 19.3.1, `@yak/react` 10.2.3.

## Real devices on [BrowserStack](https://www.browserstack.com/open-source) (open source program)

### iPhone 13, iOS 18.4.1, Safari 18.4

| Build     | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| --------- | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| webpack   |                  20 / 4 |                      14.6 KB |            482 ms |        1064 ms |                 – |
| Turbopack |                15 / 164 |                      36.7 KB |            730 ms | 1234 ms (+170) |                 – |

### Moto G71, Android 11, Chrome 152

| Build     | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| --------- | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| webpack   |                  20 / 4 |                      14.6 KB |           1972 ms |        2377 ms |                 – |
| Turbopack |                15 / 164 |                      36.7 KB |           1256 ms | 2582 ms (+205) |                 – |

Median of 10 runs, through BrowserStack's tunnel (170–350 ms round trip) to the same server.

## Reproduce on branch `vinext`

```sh
git switch vinext && pnpm i && pnpm exec playwright install chromium
pnpm build:webpack && pnpm build:turbopack && pnpm build:turbopack:js-max && pnpm build:turbopack:css-graph && pnpm build:vinext
pnpm count   # files at start and Brotli CSS, per build and page
pnpm bench   # the timing table above; `pnpm bench --runs 10` for a quicker run
```

<details>
<summary>How it was measured</summary>

- `pnpm bench`: Chromium through Playwright, iPhone 13 profile, empty cache; the builds take turns, run 0 is left out.
- Each build runs `next start` or `vinext start` behind a proxy that serves static files Brotli-compressed from memory, reached over HTTP/2 through a link shaper that throttles each connection (`bench/`).
- Hydrated: `performance.mark("app-hydrated")` in a `useEffect` in `apps/shop/pages/_app.tsx`. First working tap: the "Stores" button opens its dialog (tapped every 100 ms).
- Files at start: the JS and CSS files the HTML links to, as `pnpm count` prints them. FCP and LCP are the same paint on this page.

</details>

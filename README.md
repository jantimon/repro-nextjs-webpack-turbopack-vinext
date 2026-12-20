# How fast are webpack, Turbopack and vinext in practice?

We compared webpack, Turbopack and [vinext](https://github.com/jantimon/repro-nextjs-webpack-turbopack-vinext/tree/vinext) to see how the choice of bundler affects the experience of **end users** of Next.js sites.

<img src="hero.svg" width="880" alt="Product page in Chrome, emulated: iPhone 13 profile, 4G, one filmstrip per build. Turbopack paints first: first paint at 246 ms after first byte, webpack at 259 ms, vinext at 272 ms. webpack is hydrated at 340 ms, Turbopack at 472 ms (132 ms later), vinext at 454 ms (114 ms later). Files at start: webpack 20 JS and 4 CSS, Turbopack 15 JS and 164 CSS, vinext 129 JS and 107 CSS.">

## Chrome, emulated: iPhone 13 profile, throttled 4G

| Build                                                       | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |      Hydrated | First working tap |
| ----------------------------------------------------------- | ----------------------: | ---------------------------: | ----------------: | ------------: | ----------------: |
| <img src="bench/logos/webpack.svg" height="16" alt=""> webpack |                  20 / 4 |                      14.6 KB |            259 ms |        340 ms |            373 ms |
| <img src="bench/logos/turbopack.svg" height="16" alt=""> Turbopack |                15 / 164 |                      36.7 KB |            246 ms | 472 ms (+132) |     500 ms (+127) |
| <img src="bench/logos/turbopack.svg" height="16" alt=""> Turbopack, fewer JS files (`build:turbopack:js-max`) |                 5 / 164 |                      36.7 KB |            242 ms | 455 ms (+115) |     483 ms (+110) |
| <img src="bench/logos/turbopack.svg" height="16" alt=""> Turbopack, graph CSS chunking (`build:turbopack:css-graph`) |                15 / 173 |                      37.4 KB |            248 ms | 475 ms (+135) |     499 ms (+126) |
| <img src="bench/logos/vinext.svg" height="16" alt=""> [vinext](https://github.com/jantimon/repro-nextjs-webpack-turbopack-vinext/tree/vinext) |               129 / 107 |                      30.0 KB |            272 ms | 454 ms (+114) |     487 ms (+114) |

`/product/tarnwick-ridge-2-tent`, 4G (60 ms RTT, 9 Mbit/s down, 1.5 Mbit/s up), HTTP/2, median of 30 runs, ms after the HTML's first byte. Next.js 16.4.6, vinext 1.4.9, React 19.3.1, `@yak/react` 10.2.3.

## Real devices on [BrowserStack](https://www.browserstack.com/open-source) (open source program)

### iPhone 13, iOS 18.3.1, Safari 18.3

| Build     | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| --------- | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| <img src="bench/logos/webpack.svg" height="16" alt=""> webpack |                  20 / 4 |                      14.6 KB |            594 ms |        1006 ms |                 – |
| <img src="bench/logos/turbopack.svg" height="16" alt=""> Turbopack |                15 / 164 |                      36.7 KB |           1175 ms | 1262 ms (+256) |                 – |
| <img src="bench/logos/vinext.svg" height="16" alt=""> [vinext](https://github.com/jantimon/repro-nextjs-webpack-turbopack-vinext/tree/vinext) |               129 / 107 |                      30.0 KB |            631 ms | 1382 ms (+376) |                 – |

### Moto G71, Android 11, Chrome 152

| Build     | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| --------- | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| <img src="bench/logos/webpack.svg" height="16" alt=""> webpack |                  20 / 4 |                      14.6 KB |            906 ms |        1306 ms |                 – |
| <img src="bench/logos/turbopack.svg" height="16" alt=""> Turbopack |                15 / 164 |                      36.7 KB |            838 ms | 1662 ms (+356) |                 – |
| <img src="bench/logos/vinext.svg" height="16" alt=""> [vinext](https://github.com/jantimon/repro-nextjs-webpack-turbopack-vinext/tree/vinext) |               129 / 107 |                      30.0 KB |           1400 ms | 1677 ms (+371) |                 – |

Median of 10 runs, through BrowserStack's tunnel (130–160 ms round trip) to the same server.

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

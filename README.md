# How fast are webpack, Turbopack and vinext in practice?

We compared webpack, Turbopack and vinext to see how the choice of bundler affects the experience of **end users** of Next.js sites.

<img src="docs/hero.svg" width="880" alt="Product page in Chrome, emulated: iPhone 13 profile, 4G, one filmstrip per build. First paint after first byte: webpack 264 ms, webpack CSS first 179 ms, Turbopack 251 ms, vinext 268 ms. webpack is hydrated at 349 ms, webpack CSS first at 401 ms (52 ms later), Turbopack at 479 ms (130 ms later), vinext at 460 ms (111 ms later). Files at start: webpack and webpack CSS first 20 JS and 4 CSS, Turbopack 15 JS and 164 CSS, vinext 129 JS and 107 CSS.">

## Chrome, emulated: iPhone 13 profile, throttled 4G

| Build                                                       | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |      Hydrated | First working tap |
| ----------------------------------------------------------- | ----------------------: | ---------------------------: | ----------------: | ------------: | ----------------: |
| webpack                                                     |                  20 / 4 |                      14.6 KB |            264 ms |        349 ms |            375 ms |
| webpack, CSS first (`build:webpack:css-first`)              |                  20 / 4 |                      14.6 KB |            179 ms |  401 ms (+52) |      425 ms (+50) |
| Turbopack                                                   |                15 / 164 |                      36.7 KB |            251 ms | 479 ms (+130) |     502 ms (+127) |
| Turbopack, fewer JS files (`build:turbopack:js-max`)        |                 5 / 164 |                      36.7 KB |            252 ms | 469 ms (+120) |     493 ms (+118) |
| Turbopack, graph CSS chunking (`build:turbopack:css-graph`) |                15 / 173 |                      37.4 KB |            255 ms | 483 ms (+134) |     502 ms (+127) |
| vinext                                                      |               129 / 107 |                      30.0 KB |            268 ms | 460 ms (+111) |     500 ms (+125) |

webpack, CSS first adds one inline script after the stylesheets, so Chrome loads the CSS before the JavaScript, as Turbopack's output does.

`/product/tarnwick-ridge-2-tent`, 4G (60 ms RTT, 9 Mbit/s down, 1.5 Mbit/s up), HTTP/2, median of 30 runs, ms after the HTML's first byte. Next.js 16.4.6, vinext 1.4.9, React 19.3.1, `@yak/react` 10.2.3.

## Real devices on [BrowserStack](https://www.browserstack.com/open-source) (open source program)

### iPhone 13, iOS 18.3.1, Safari 18.3

| Build              | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| ------------------ | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| webpack            |                  20 / 4 |                      14.6 KB |            570 ms |         944 ms |                 – |
| webpack, CSS first |                  20 / 4 |                      14.6 KB |            592 ms |   972 ms (+28) |                 – |
| Turbopack          |                15 / 164 |                      36.7 KB |            796 ms | 1218 ms (+274) |                 – |

### Moto G71, Android 11, Chrome 152

| Build              | JS / CSS files at start | Render-blocking CSS (Brotli) | First paint (FCP) |       Hydrated | First working tap |
| ------------------ | ----------------------: | ---------------------------: | ----------------: | -------------: | ----------------: |
| webpack            |                  20 / 4 |                      14.6 KB |           1929 ms |        2278 ms |                 – |
| webpack, CSS first |                  20 / 4 |                      14.6 KB |            719 ms |  2347 ms (+69) |                 – |
| Turbopack          |                15 / 164 |                      36.7 KB |           1249 ms | 2538 ms (+260) |                 – |

Median of 10 runs, through BrowserStack's tunnel (150–330 ms round trip) to the same server.

## Reproduce on branch `webpack-css-first`

```sh
git switch webpack-css-first && pnpm i && pnpm exec playwright install chromium
pnpm build:webpack && pnpm build:webpack:css-first && pnpm build:turbopack && pnpm build:turbopack:js-max && pnpm build:turbopack:css-graph && pnpm build:vinext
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

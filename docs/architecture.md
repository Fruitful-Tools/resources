# Architecture

[resources.fruitful-tools.com](https://resources.fruitful-tools.com/) serves static HTML and assets from `dist/` through Cloudflare Workers Static Assets. Astro 7 renders the pages at build time. TypeScript handles small interactions, Tailwind CSS and scoped styles handle layout, and a React 19 island powers the graph.

| Traditional Chinese    | English                   | Page                                                                                                  |
| ---------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `/`                    | `/en/`                    | Featured Chronicle, Bible Reading, Prayer, Scribal Tradition, SIM Weekly Prayer, and the Creed reveal |
| `/chronicle/`          | `/en/chronicle/`          | The same dataset with localized timelines, details, controls and sharing                              |
| `/bible-reading/`      | `/en/bible-reading/`      | 2026 weekday reading plan in week, month and year views, with guide and study resources               |
| `/bible-reading/2025/` | `/en/bible-reading/2025/` | 2025 reading calendars and design images in year and month views                                      |
| `/scribal-tradition/`  | `/en/scribal-tradition/`  | Bilingual course notes on the transmission of the Greek New Testament                                 |

The path determines the language, even if an old `lang` parameter is present. Each page has a self canonical, reciprocal `zh-TW`, `en` and `x-default` links, Open Graph and Twitter metadata, a visible heading and structured data. Analytics loads only through the consent gate described below. The language link preserves the query and fragment in the browser.

## Analytics consent

[BaseLayout](../src/layouts/BaseLayout.astro) renders [AnalyticsConsent](../src/components/AnalyticsConsent.astro) on every page when `NEXT_PUBLIC_GA_ID` holds a valid GA4 measurement ID at build time. The notice does not load gtag before the visitor accepts. The gate honors Global Privacy Control and Do Not Track, stores the decision in `localStorage` under `site-analytics-consent`, removes query strings and fragments from reported page locations and referrers, and exposes a persistent Analytics settings control to change the decision. Loaders disable Google Signals and ad personalization and set `cookie_flags: 'SameSite=Lax;Secure'`. Builds without a measurement ID include no consent markup or analytics code.

## Resource discovery

1. [The collection](../src/content.config.ts) loads one `resource.yaml` per folder. [The schema](../src/lib/manifest.ts) validates fields and locale completeness. [The catalog](../src/lib/catalog.ts) checks IDs, routes, feature placement and destinations.
2. [The Astro integration](../src/integrations/resource-pipeline.ts) resolves local entry components, optional route modules and covers. It creates isolated page entry points for each published hosted resource and locale. Drafts stay out of the catalog, routes and deployed asset directories. Public Git history remains visible.
3. The home views, JSON-LD and `/llms.txt` use the same localized cards. Only the homes and hosted pages appear in `/sitemap.xml`. `/robots.txt` points to the canonical sitemap. External cards use HTTPS links in new tabs with `noopener noreferrer`. They have no local landing page.
4. Embedded and standalone resources share the directory shell. Immersive resources receive shared metadata, own their navigation and link back to the appropriate directory. See [adding a resource](adding-a-resource.md).

Wrangler uses `auto-trailing-slash` and `404-page` handling. Unknown routes return HTTP 404 with bilingual navigation and `noindex`. There is no server handler, SPA fallback or runtime secret. Hostnames and redirects are managed separately.

## Chronicle

The [Chronicle app](../src/resources/chronicle) uses a full-width parchment layout. Astro renders three horizontally scrollable timelines and record dialogs in the initial HTML. Native dialog commands work in supporting browsers, with a script fallback on older browsers. Small scripts collapse sections and keep the date scale aligned during mouse drag, keyboard, touch and arrow navigation. The back arrow returns to the localized `#tools-section`.

Selecting the graph reveals the `client:visible` island. The canvas module loads once it has a measurable container. The simulation works on copies so it cannot replace stored edge endpoints with objects. Filters update both the graph and its text list. Node names follow the original English labels in both editions. Reduced motion skips the animated layout.

An explicit `?view=graph` or `?view=scroll` takes priority over the saved `chronicle.view` preference. The default is the timeline. Blocked storage leaves the URL controls usable. Shared links specify the view so the recipient's saved preference cannot change it. Position, filters and open dialogs stay local to the page.

## Scribal Tradition

The [Scribal Tradition notes](../src/resources/scribal-tradition) are a standalone document resource. The shared shell supplies breadcrumbs, heading, description, reader controls and the language switch. The entry component renders the six sections and conclusion as static Astro from typed zh-TW and English content modules. Each of the thirteen collapsible sections is a native `<details>`, so reading needs no client script. The resource has no cover or custom social preview and uses the localized directory share card. Its return link goes to the localized `#tools-section`.

## Bible Reading

The [Bible Reading app](../src/resources/bible-reading) is an immersive hosted resource. Its root serves the newest plan and the year tabs link to `/bible-reading/<year>/` for older years. [Its routes](../src/resources/bible-reading/routes.ts) add the meditation guide, the books index and one study page for each of the 27 New Testament books.

Data modules under `data/` hold the converted reading plan, Lent weeks, study resources, meditation guide and 2025 archive in both locales. The 2025 archive references twelve pairs of WebP calendar and design images under `assets/2025/`. The plan page renders the year, twelve month and fifty-three week sections in static HTML; only the year view is visible without JavaScript. A small script applies `?view=week|month|year&date=YYYY-MM-DD`, keeps the URL in history, marks today's reading and opens the reading and Lent dialogs. A week view accepts any date whose Monday falls within the plan's first and last weeks, so `2025-12-29` resolves to week one under any clock. The 2025 archive page renders its year grid and hidden month pairs in static HTML, always lands on the year view, and lets its script apply `?view=month&date=YYYY-MM-01` or `?view=year`. The guide uses native `<details>` and step dialogs. The Chinese book pages add one native-audio playlist player per series; English book pages list videos only. The shell holds the year and section tabs, shared reader controls and the return link to `#tools-section`. Custom 1200 × 630 previews live in `public/assets/bible-reading/`.

## Account control

Each directory and hosted resource page starts with a usable link to [Fruitful Login](https://login.fruitful-tools.com/login). [AccountLink](../src/components/AccountLink.astro) calls [the session helper](../src/lib/account.ts) on load and when restored from the browser's back-forward cache. The browser sends `GET https://login.fruitful-tools.com/api/v1/me` with `credentials: 'include'`. Login owns the session cookie.

| Result                                                                     | Visible label                                                  | Destination on the login service |
| -------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------- |
| Pending, five-second timeout, invalid response, service or network failure | 帳號 / Account                                                 | `/login`                         |
| HTTP 401                                                                   | 登入 / Sign in                                                 | `/login`                         |
| HTTP 200 with an account                                                   | Display name as plain text, falling back to 已登入 / Signed in | `/account`, including sign-out   |

The static login link returns to the production locale path. JavaScript includes the current query and fragment in the encoded `return_to` and refreshes it after view or hash changes. The return origin is always `https://resources.fruitful-tools.com`. Local preview may lack cross-origin access. The hint never gates reading, uses no local login backend and stores no account data.

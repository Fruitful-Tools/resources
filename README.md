# Fruitful Tools Resources · 多果數位

[resources.fruitful-tools.com](https://resources.fruitful-tools.com/) is a public, bilingual directory for Bible study and prayer. The featured **先知列王圖解 / Prophets & Kings Chronicle** lets readers explore synchronized timelines and a relationship graph. The hosted **讀經計劃 / Bible Reading** app shows the 2026 weekday reading plan by week, month or year, with Lent meditations, a meditation guide and New Testament study resources, and keeps the 2025 calendars and designs at `/bible-reading/2025/`. The hosted course notes **新約希臘文聖經的變遷 / Transmission of the Greek New Testament** explain the history of the Greek New Testament text in collapsible sections. [Prayer](https://prayer.fruitful-tools.com/) and [SIM Weekly Prayer](https://prayer.simtaiwan.org/) open on their own sites.

| Edition  | Directory | Chronicle        | Bible Reading        | Scribal Tradition        |
| -------- | --------- | ---------------- | -------------------- | ------------------------ |
| 繁體中文 | `/`       | `/chronicle/`    | `/bible-reading/`    | `/scribal-tradition/`    |
| English  | `/en/`    | `/en/chronicle/` | `/en/bible-reading/` | `/en/scribal-tradition/` |

Add `?view=graph` to a Chronicle URL for the relationship graph. Bible Reading accepts `?view=week`, `?view=month` or `?view=year` with an optional `date=YYYY-MM-DD`; the 2025 page accepts `?view=month` or `?view=year`. Its guide lives at `/bible-reading/meditation-guide/` and its study resources at `/bible-reading/books/`. Both editions work without signing in. The account link uses [Fruitful Login](https://login.fruitful-tools.com/) for sign-in, account management and sign-out.

## Local development

Use Node.js `24.18.0` and npm `11.16.0`.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Run `npm run validate` before committing. It checks the code, builds an isolated sample widget and the production site, and exercises both with Playwright. Run `npm run preview` separately to serve the built `dist/` on [127.0.0.1:8787](http://127.0.0.1:8787/).

## How the site works

Astro builds static HTML from [resource manifests](src/resources). The directory and timeline render without waiting for React. The graph loads on demand. The existing GitHub Actions workflow validates pull requests and publishes merged changes on `main` to Cloudflare Workers Static Assets.

- [Architecture and session behavior](docs/architecture.md)
- [Visual identity, brand kit and design skills](docs/brand.md)
- [Development and dependencies](docs/development.md)
- [Adding a hosted resource or external link](docs/adding-a-resource.md)
- [Tests, Chronicle data verification and review](docs/testing.md)
- [Publishing and recovery](docs/publishing.md)

See the [MIT license](LICENSE), [content and brand boundaries](CONTENT-LICENSE.md) and [third-party notices](THIRD-PARTY-NOTICES.md) before reusing material.

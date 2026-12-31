# Testing

Run `npm run validate` after [setup](development.md). It stops at the first failure and covers linting, formatting, strict types, unit tests, one production build and browser tests on desktop and mobile. CI installs Chromium before running the same command. Never publish output from a failed build.

| Command                | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run lint`         | ESLint over app, tests and config, including accessibility rules |
| `npm run format:check` | Read-only Prettier check                                         |
| `npm run typecheck`    | Strict TypeScript over `src/`, `tests/` and config               |
| `npm test`             | Vitest checks for content, crawler files and deployment contract |
| `npm run build`        | One deterministic Vite production build into `dist/`             |
| `npm run test:e2e`     | Playwright against the built `dist/` served by local Wrangler    |

## Vitest coverage

`tests/unit/site.test.ts` checks that:

- the tool catalog has all eight exact HTTPS destinations in order and both languages provide title, description and button text;
- `index.html` has `<html lang="zh-TW">`, a visible `h1` and one production canonical before the module script, plus matching title, description, Open Graph and Twitter metadata;
- crawler HTML includes every tool, both languages' descriptions and creed text, and JSON-LD identifies the production origin and all eight tools;
- `robots.txt`, `sitemap.xml`, `llms.txt` and the standalone `404.html` use the production hostname and avoid plaintext HTTP;
- `wrangler.json` matches the expected static Worker configuration with no routes or entry point, and `checks.json` stays within the workflow schema;
- `package.json` pins Node 24.18.0 and npm 11.16.0, exposes the expected scripts and has no second lockfile;
- `.github/workflows/ci.yml` is the only workflow, pins the reusable suite three times to one reviewed SHA and keeps pull-request validation separate from credentialed publishing;
- public docs and assets contain no private workspace paths or legacy-origin references.

## Playwright coverage

Playwright uses `Desktop Chrome` and `Pixel 5` projects against `npm run preview`, which serves `dist/` through local Wrangler. Requests to origins other than `http://127.0.0.1:8787` are aborted, so fonts and external tool sites are not contacted.

- Pre-hydration check with JavaScript disabled: `200` HTML, Traditional Chinese language, visible `h1` and canonical, title metadata and all eight visible HTTPS links from the static fallback.
- Hydrated homepage: one canonical, one description, one `h1`, exact Chinese titles and links, `target="_blank"` with `rel="noopener noreferrer"`, JSON-LD origin and tool list, CSS applied and no local request or page errors.
- Language switch by keyboard: `zh-TW` to `en` and back updates the document language, title, description, Open Graph locale and tool headings while keeping the canonical and links unchanged.
- Keyboard journeys: skip link focus, hero button scrolling and focusing `#tools-section`, creed reveal with `Enter` and collapse with `Space`, `aria-expanded`, `aria-controls` and `aria-hidden`.
- Static files match `public/` byte for byte with correct MIME types, every `checks.json` entry passes, and missing paths including query variants return HTTP `404` with the standalone error page and `noindex, follow`.

Full-page screenshots are written to `test-results/*/*.png` (including `zh-home.png`, `en-home.png`, `tools-section.png`, `creed-expanded.png` and `pre-hydration.png`). Playwright clears `test-results/` on each run.

## Build reproducibility

After `npm ci`, run `npm run build` twice and compare the SHA-256 digests of every file under `dist/`; content-addressed asset names and file bytes should be identical. The workflow builds once per validation run and then serves that immutable output.

## Known gaps

- Browser tests block external requests, so live HTTPS reachability of the eight linked tools is not asserted by `npm run validate`. It was checked separately with HTTP requests returning `200` for all eight HTTPS URLs.
- Automated tests cover keyboard behavior and DOM accessibility semantics but not real screen-reader output, contrast measurement or physical mobile devices.
- The English view shares the `/` URL because language switching is client-side; no separate English route is tested or indexed.
- No analytics loader exists to test.

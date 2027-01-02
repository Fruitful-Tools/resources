# Testing

Follow the [local setup](development.md) and run `npm run validate`. Keep ports 8787 and 8791 free. Validation stops at the first failure and runs `lint`, `format:check`, `typecheck`, `build:fixture`, `build`, `test` and `test:e2e` in that order.

| Command                                   | Checks                                                                                                                                                                                                                        |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint` and `npm run format:check` | ESLint with warnings treated as errors and a read-only Prettier pass                                                                                                                                                          |
| `npm run typecheck`                       | Astro check over templates, tests and root TypeScript files with warnings treated as errors                                                                                                                                   |
| `npm test`                                | Catalog, routing, widget language, analytics helpers and consent state, fallback glyph coverage, account handling, Chronicle parity, Scribal Tradition locale parity, Bible Reading data and routes and release configuration |
| `npm run build:fixture`                   | Isolated bilingual Word Counter under `.local/fixtures/dist/` and its consent-gated GA build under `.local/fixtures/ga-dist/`                                                                                                 |
| `npm run build`                           | Production output in `dist/`                                                                                                                                                                                                  |
| `npm run test:e2e`                        | Desktop Chrome and Pixel 5 emulation against the two builds served by local Wrangler                                                                                                                                          |

`astro check` covers the tests and root TypeScript files, so `tsc --noEmit` is not run separately. Run both builds before invoking Playwright alone. The fixtures appear only on ports 8791 and 8792. Their tests follow the generated card, use the sandboxed counter, change language and check the translated widget. The GA fixture tests acceptance, refusal, reopening settings, Escape dismissal of a reopened notice, GPC and DNT, localized copy and sanitized page views. The production build returns a real 404 for the fixture URL and omits consent markup and analytics code unless a measurement ID was built in. On CI, Playwright retries a failed test once and keeps a trace for it under `test-results/`.

## Local hooks

The lefthook postinstall installs optional hooks during a normal `npm ci` outside CI; `CI=true npm ci` or `npm ci --ignore-scripts` skips installation, and `npm run hooks:install` installs them explicitly into the shared Git directory, which applies to every linked worktree. Run the pre-commit jobs with `npm run hooks:run`. Pre-commit runs ESLint with `--fix` and then Prettier on staged code files, and Prettier on other staged text files. Pre-push runs `npm run typecheck` and `npm test`; the unit tests do not need `dist/`. Both hooks skip merge and rebase. Set `LEFTHOOK=0` to skip hook execution for one command. Local hooks do not build or run Playwright; `npm run validate` and CI remain the gate, and CI installs dependencies with `CI=true` and runs validate with `LEFTHOOK=0`.

## Chronicle parity

The import baseline is Fruitful Tools’ `bible-chronicles` revision `f34d3f185702ce74c7fe09c6d72a1967a6c8047c`. The data and translation declaration match that revision. Fruitful supplies its own icons and social images. Recheck the committed data offline with the following command.

```sh
npm test -- tests/unit/chronicle.test.ts
```

[The parity tests](../tests/unit/chronicle.test.ts) compare Git blob IDs for `timelineData.ts`, `graphData.ts` and `bible_graph_data_final.json`. They also check the SHA-256 digest of the exact `const translations:` declaration from `LanguageContext.tsx`, excluding only the new module wrapper. The TypeScript files contain records and relationships beyond the JSON. Keep their original whitespace and unused helper intact. Investigate any mismatch against the approved source before changing these expectations.

Each edition lays out 43 kings, 33 prophets and 10 periods. With all relationships enabled and isolated nodes visible, the graph includes 99 nodes and 579 relationships. The tests cover row packing, filtering, duplicate edges and simulation copies.

Run `npm run brand:check` to verify the [brand masters and exports](brand.md), browser icon frames, phone icons, artwork, palette and project skills. Playwright also checks the metadata and layout with a long account name at five widths.

## Bible Reading data

[The Bible Reading unit tests](../tests/unit/bible-reading.test.ts) check the 261 weekday readings including the December 31 rest day, the five 2026 Lent weeks, twelve month and fifty-three week sections, the 2025 archive months and their calendar and design assets, localized runtime data, 66 videos per locale, 27 Chinese audio series with 393 lessons, both meditation methods and the published routes. The browser tests cover the query views, first-week date resolution, today's card and pills with a fixed clock, the 2025 year and month archive views with their image credits, dialog focus return, the audio player, the 320px reflow and the no-JavaScript year views.

## Browser review

- Check the initial HTML, canonical and alternate links, structured data, social previews, sitemap, crawler files, release probes, missing paths and slash normalization. With JavaScript disabled, follow all local navigation, inspect the five cards and two direct destinations, open the creed, read the timelines and check the Bible Reading year views, including the 2025 archive.
- Exercise keyboard focus at the skip link and `#tools-section`, collapse and expand a timeline, scroll by arrows, drag and swipe, read the three types of dialog, and check focus on close. Switch languages, pan and zoom the graph, change filters, compare the relationship list and share each view. Check clipboard fallback and blocked preference storage.
- Browser requests to the session API are mocked. Test pending, signed-out, restored, signed-in and unavailable states, safe name rendering, a localized login return with query and fragment, and account navigation. No live sign-in is part of CI.
- Axe checks the two homes, both views of both Chronicle editions, both Scribal Tradition editions and the Bible Reading plan views, 2025 archive year and month views, guide, book index and Matthew page using WCAG A and AA tags through 2.2 and best-practice rules. Inspect desktop and mobile PNGs under `test-results/` after each run. GitHub retains them separately from the release in the checks artifact for three days.
- Interactive targets outside running text are at least 24×24 CSS px. The Chronicle graph filter checkboxes keep their 16 px control inside a wrapping label that is at least 24 px high and toggles them.
- On a cold page load compare the network panel for a directory page, a timeline and a graph. The graph scripts and React client should first load when the graph is selected. Include document, fonts and media when reporting decoded bytes.

Automation cannot establish screen-reader conformance or physical-device behavior. Check focus visibility, zoom, touch, announcement order and contrast during review. Verify live outbound links, the actual login service, the alias and HTTPS responses separately as described in [publishing](publishing.md).

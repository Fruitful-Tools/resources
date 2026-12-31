# Adding a resource

The directory currently lists eight tools. Add a new one in this order so the interactive app, crawler HTML and contract tests stay consistent.

1. **Catalog.** Add the tool id and entry to `TOOLS` in `src/content/tools.ts`. Use an HTTPS destination with a trailing slash, an emoji icon, and one of the existing `ToolColorScheme` values. Keep the existing order unless the page layout is intentionally changing.
2. **Interface copy.** Add `tools.<id>.title`, `tools.<id>.description` and `tools.<id>.buttonText` for both `zh-TW` and `en` in `src/i18n/index.ts`.
3. **Pre-hydration HTML.** Add a matching card to the static fallback list in `index.html` with the same HTTPS `href`, `target="_blank"`, `rel="noopener noreferrer"`, both language descriptions marked with `lang`, and styling consistent with the existing cards.
4. **Structured and crawler data.** Add a `SoftwareApplication` entry for the tool to the JSON-LD graph in `index.html` and a link line to `public/llms.txt`. Update the sitemap only if a new canonical page is added; the directory is one page.
5. **Tests.** Add the id and exact URL to `EXPECTED_TOOLS` in `tests/unit/site.test.ts`. The remaining unit and browser tests derive counts, titles and links from `TOOLS`. Confirm the static fallback copy check passes.
6. **Review.** Check the tool's visibility, ownership and linking rights. Do not add third-party images or logos without permission and attribution.
7. **Validate.** Run `npm run format`, then `npm run validate` and review the screenshots under `test-results/`.

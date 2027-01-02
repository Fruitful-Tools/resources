---
name: fruitful-design
description: Build or review the bilingual Fruitful Resources directory, resource cards, reading pages and account controls. Use for layout, typography, responsive UI and new catalog entries.
---

# Fruitful Resources design

Start at the repository root. Read [the design guide](../../../docs/brand.md) and inspect the matching component before changing a page. For a new entry, also read [the author guide](../../../docs/adding-a-resource.md).

| Request                  | Reuse                                                                                                                  | Keep intact                                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Add a link like Prayer   | `src/resources/prayer/resource.yaml` and `ResourceCard.astro`                                                          | Direct HTTPS destination, two locales, external arrow and new-tab notice                                                    |
| Add a hosted tool        | `tests/fixtures/resources/word-counter/` for an embed or `src/resources/chronicle/index.astro` for an immersive reader | Manifest drives discovery. An immersive page owns its heading, skip link, shared reader controls and localized return link. |
| Change the directory     | `EditorialShell.astro`, `HomeView.astro` and `src/styles/site.css`                                                     | One featured app, clear bilingual navigation, creed reveal and `#tools-section`                                             |
| Change reader navigation | `ReaderControls.astro` and `AccountLink.astro`                                                                         | One public session hint beside the locale switch. Preserve path, view and fragment.                                         |

Use the shared `--ft-*` tokens. Frame the featured artwork with a solid arch. Keep the directory on paper with forest text and citrus accents. Keep Chronicle's parchment and category colors scoped to the reader. Use flat fills throughout. Preserve the original mark, historical data and translations. For actual logo or social exports use `$fruitful-brand`.

## Before handoff

1. Run `npm run brand:check`. If new Chinese text needs glyphs, run `npm run build` and `npm run fonts:subset`. Rebuild changed social artwork with `npm run brand:generate`.
2. Run `npm run validate` with preview servers stopped. Inspect one desktop and one mobile PNG from `test-results/`. Check wrapping, focus, card hierarchy and the account link. For a reader change also check a direct graph URL and the return link.
3. Report the affected routes, checks and any visual gaps. Follow [the release guide](../../../docs/publishing.md) and the owner's current instructions.

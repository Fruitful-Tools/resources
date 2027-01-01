# Repository guidance

This repository serves the bilingual Fruitful Tools directory, Chronicle, Bible Reading and Scribal Tradition at [resources.fruitful-tools.com](https://resources.fruitful-tools.com/). Keep the public pages useful without a session. Preserve the Fruitful identity, Apostles’ Creed reveal, `#tools-section`, real missing-page responses and language-specific URLs.

## Design work

- For pages, cards, readers or navigation use [fruitful-design](.claude/skills/fruitful-design/SKILL.md). For icons, logos, social previews or brand exports use [fruitful-brand](.claude/skills/fruitful-brand/SKILL.md). Codex discovers both under `.agents/skills/`. Edit their canonical files in `.claude/skills/`.
- Follow [the visual guide](docs/brand.md). Reuse the cross in the open vine, shared colors and type. Use solid fills throughout, including artwork and masks. Run `npm run brand:check` and inspect desktop and mobile samples before handing off a visual change.

## Making changes

- Use [the author guide](docs/adding-a-resource.md). Edit a resource under `src/resources/<id>/`. A published manifest needs complete `zh-TW` and `en` copy. Hosted resources have a local entry component. External resources have a direct HTTPS destination. Derive cards, metadata, discovery files and routes from the same catalog.
- Keep Traditional Chinese at `/`, English at `/en/`, and a trailing slash on directory pages. Link editions with real anchors. Load analytics only through the consent gate and keep its GPC, DNT, URL sanitization and reopen checks in tests.
- Treat `src/resources/chronicle/data/` as a frozen import. Preserve every record, translation and relationship, including duplicates. Keep presentation and graph simulation changes outside these files. See [parity tests](docs/testing.md#chronicle-parity).
- Keep the shared account and language controls together. Use the hosted login service, preserve the return URL and keep the status check independent of page access. Never store or log account responses, credentials or tokens.
- Keep skip links, keyboard access, visible focus, reduced motion, labelled controls, mobile reflow and a clear route back from each app. Load the graph only when selected.

## Validation and release

Use Node `24.18.0`, npm `11.16.0`, `npm ci` and the single `package-lock.json`. Install Chromium with `npx playwright install chromium`. Run `npm run format` for formatting fixes and `npm run validate` before committing. `npm run lint` and `npm run typecheck` fail on warnings; `npm run typecheck` uses Astro check alone because it covers the templates, tests and root TypeScript files. Local Git hooks are optional: lefthook's postinstall installs them on a normal `npm ci` outside CI, so use `CI=true npm ci` or `npm ci --ignore-scripts` to skip installation, and `npm run hooks:install` writes them into the shared Git directory for every linked worktree. `npm run hooks:run` runs the pre-commit jobs and `LEFTHOOK=0` skips hook execution for one command. CI installs with `CI=true` and runs validate with `LEFTHOOK=0`. Review desktop and mobile screenshots in ignored `test-results/`. Keep local evidence under ignored `.local/` and keep local paths, generated builds and credentials out of Git.

Open a pull request. [CI](.github/workflows/ci.yml) is the only validation, publishing and rollback entry point for Worker `fruitful-tools-resources`. Pull requests run read-only validation without deployment secrets. The owner or an explicitly authorized delegate merges to `main` to release one verified build. Keep the five reusable workflow references pinned together. Leave secrets, branch protection, hostnames and redirects to the owner. Do not deploy directly or add another writer.

See [architecture](docs/architecture.md), [development](docs/development.md), [testing](docs/testing.md) and [publishing](docs/publishing.md).

## Shared practices

Work directly in `Fruitful-Tools/resources`. Use [development](.agents/skills/publishing-development/SKILL.md) for implementation and tests, [Git](.agents/skills/publishing-git/SKILL.md) for commits and PRs, [release](.agents/skills/publishing-release/SKILL.md) for CI and recovery, and [analytics](.agents/skills/publishing-analytics/SKILL.md) for Search Console, GA4 and consent verification. Local product rules take precedence. The committed skills work offline. Review upgrades with their links and `skills-lock.json`. `npm run validate` checks them locally before the project checks.

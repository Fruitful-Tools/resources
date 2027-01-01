# Local development

Use Node.js `24.18.0` and npm `11.16.0`, pinned in `.nvmrc` and `package.json`. Check with `node --version` and `npm --version`.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Restart Astro after adding, moving or deleting a resource folder or changing its route definitions. The build scans these files at startup. The pages are public. No login or Cloudflare credentials are needed for local work.

## Local Git hooks

Git hooks are optional and never replace CI. The lefthook package's postinstall installs them during a normal `npm ci` outside CI. Install or refresh them explicitly with `npm run hooks:install`, or prevent installation with `CI=true npm ci` or `npm ci --ignore-scripts`:

```sh
npm run hooks:install
npm run hooks:run
```

`npm run hooks:install` writes the hooks into the repository's shared Git directory, so in a linked worktree they apply to every worktree of the repository. Pre-commit runs ESLint with `--fix` and then Prettier on staged code files, and Prettier on other staged text files, through lint-staged, skipping merge and rebase. Pre-push runs `npm run typecheck` and `npm test` and skips merge and rebase; the unit tests do not need `dist/`. `npm run hooks:run` runs the pre-commit jobs on staged files without committing. Set `LEFTHOOK=0` to skip hook execution for one command. CI installs dependencies with `CI=true` and runs `npm run validate` with `LEFTHOOK=0`, so hooks are neither installed nor run there; builds, fixture builds and Playwright stay in `npm run validate` and CI.

## Production-like preview

```sh
npm run build
npm run preview
```

Astro writes `dist/` from checked-in source, public assets and dependencies. Wrangler serves that build on [127.0.0.1:8787](http://127.0.0.1:8787/) with the site's actual trailing-slash and 404 behavior. Rebuild after edits. The login service only accepts approved browser origins, so a neutral account link on loopback is expected. Use the mocked [browser tests](testing.md) to exercise account states.

`NEXT_PUBLIC_GA_ID` is a public build input. Leave it unset for ordinary development. When set to a valid GA4 measurement ID, every page renders the consent notice and loads gtag only after acceptance. The gate honors Global Privacy Control and Do Not Track, stores the choice in `localStorage` under `site-analytics-consent`, removes query strings and fragments from reported URLs, and provides the Analytics settings control. `scripts/build-fixture.mjs` also builds a synthetic GA fixture for tests.

## Before a pull request

Stop preview servers to free ports 8787 and 8791. Run `npm run format`, inspect the diff and run `npm run validate`. Validation stops at the first failure and runs, in order: `lint` (`eslint . --max-warnings 0`), `format:check`, `typecheck` (`astro check --minimumFailingSeverity warning`), `build:fixture`, `build`, `test` (Vitest) and `test:e2e` (Playwright). Both lint and typecheck fail on warnings. `astro check` covers the Astro templates, the tests and the root TypeScript files, so `tsc --noEmit` is not run separately. The parity-protected Chronicle imports retain their upstream formatting.

`tsconfig.json` extends `astro/tsconfigs/strict` without `noUncheckedIndexedAccess`. Enabling it reports 17 errors in the frozen Chronicle imports and existing code, so it stays off.

`scripts/build-fixture.mjs` sets `RESOURCES_DIR`, `ASTRO_PUBLIC_DIR` and `ASTRO_OUT_DIR` for the isolated Word Counter builds. Leave these unset for normal development and production builds. The fixtures write to `.local/fixtures/dist/` and `.local/fixtures/ga-dist/`. Generated routes, scratch evidence, caches, screenshots and Wrangler state stay untracked.

## Dependencies

Use npm and keep exact versions and one lockfile. Review `package.json`, the lockfile and applicable license notices together. Run `npm ci`, `npm audit` and `npm run validate` after a change. Keep grouped routine updates separate from major upgrades and security fixes. Update Astro and its integrations together when their peer requirements change. Dependabot ignores major updates of `typescript` because `@astrojs/check` 0.9.12 accepts TypeScript 5 and 6 only.

## Traditional Chinese fallback fonts

The site prefers installed Chinese fonts. Small local Noto subsets supply missing glyphs on other devices. The language link, interface, Chronicle descriptions and three timeline symbols have separate files. The browser loads only what it needs.

The directory's heading and card titles use a small Noto Serif TC subset. When copy introduces new characters, run `npm run build`, then `npm run fonts:subset` and review the changed assets. This optional command downloads three pinned, digest-checked fonts from Google Fonts on GitHub. It processes the text locally. Ordinary builds use the checked-in subsets offline. Regenerate [brand assets](brand.md) after lettering changes. Rebuild and inspect the Chinese screenshots on a machine without system CJK fonts, such as the GitHub validation runner.

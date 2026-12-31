# Local development

Use Node.js `24.18.0` and npm `11.16.0` as pinned in `.nvmrc`, `package.json` (`engines`, `volta`, `packageManager`) and CI. Confirm the versions with `node -v` and `npm -v`.

```sh
npm ci
npx playwright install chromium
npm run dev
```

`npm run dev` starts Vite on loopback at [http://127.0.0.1:8080](http://127.0.0.1:8080). Use the up-to-date Chromium installed for Playwright 1.66.1; a cached browser from the same Playwright release is reused.

## Build and preview

```sh
npm run build
npm run preview
```

`npm run build` writes deterministic production output to `dist/`. The build has no environment variables or external inputs: public inputs are the checked-in source, `index.html`, `public/` and the lockfile. Running the build twice on the same commit produces the same content-addressed asset filenames.

`npm run preview` serves `dist/` with local Wrangler at [http://127.0.0.1:8787](http://127.0.0.1:8787). It needs no Cloudflare account and matches production routing, including `404.html` responses. Rebuild before previewing source changes and stop preview before running Playwright. Wrangler keeps local state in ignored `.wrangler/`.

## Checks and formatting

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run test:e2e
npm run validate
```

`npm run validate` runs every check in sequence with one build: ESLint, Prettier check, strict TypeScript, Vitest, Vite build and Playwright. Run `npm run test:e2e` only after a successful build. See [testing](testing.md) for coverage details.

Use `npm run format` to rewrite files with Prettier, then review the diff. `public/` and lockfiles are excluded from formatting.

## Configuration

- `vite.config.ts` sets the `@` alias to `src/` and binds the dev server to `127.0.0.1`.
- `tsconfig.json` enables strict TypeScript, unused checks and bundler resolution for app, test and config files.
- `eslint.config.js` combines JavaScript and TypeScript recommended rules with React Hooks, React Refresh, `jsx-a11y` and Prettier compatibility. `src/` uses browser globals; tests and config files use Node globals.
- `vitest.config.ts` runs Node-based unit tests from `tests/unit/`.
- `playwright.config.ts` starts `npm run preview` on `127.0.0.1:8787` and runs Desktop Chrome and Pixel 5 projects.
- `wrangler.json` contains only the Worker name, compatibility date, disabled public URLs and static asset directory configuration.

## Dependency hygiene

Dependencies are pinned to exact versions in `package.json` and locked in `package-lock.json`; `bun.lock` is not used. Update with npm tooling, review `git diff package-lock.json`, and run `npm audit` plus `npm run validate`. Keep grouped routine updates separate from security or major updates. Do not commit credentials, account identifiers or personal paths.

Local scratch evidence, such as baseline captures, belongs under the ignored `.local/` directory. Browser evidence from Playwright is written under ignored `test-results/`.

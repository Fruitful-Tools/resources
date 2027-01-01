# Local development

Use Node.js `24.18.0` and npm `11.16.0`, pinned in `.nvmrc` and `package.json`. Check with `node --version` and `npm --version`.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Restart Astro after adding, moving or deleting a resource folder or changing its route definitions. The build scans these files at startup. The pages are public. No login or Cloudflare credentials are needed for local work.

## Production-like preview

```sh
npm run build
npm run preview
```

Astro writes `dist/` from checked-in source, public assets and dependencies. Wrangler serves that build on [127.0.0.1:8787](http://127.0.0.1:8787/) with the site's actual trailing-slash and 404 behavior. Rebuild after edits. The login service only accepts approved browser origins, so a neutral account link on loopback is expected. Use the mocked [browser tests](testing.md) to exercise account states.

## Before a pull request

Stop preview servers to free ports 8787 and 8791. Run `npm run format`, inspect the diff and run `npm run validate`. This runs ESLint, Prettier, Astro and strict TypeScript checks, Vitest, a separate fixture build, the production build and Playwright. The parity-protected Chronicle imports retain their upstream formatting.

`scripts/build-fixture.mjs` sets `RESOURCES_DIR`, `ASTRO_PUBLIC_DIR` and `ASTRO_OUT_DIR` for the isolated Word Counter build. Leave these unset for normal development and production builds. The fixture writes to `.local/fixtures/dist/`. Generated routes, scratch evidence, caches, screenshots and Wrangler state stay untracked.

## Dependencies

Use npm and keep exact versions and one lockfile. Review `package.json`, the lockfile and applicable license notices together. Run `npm ci`, `npm audit` and `npm run validate` after a change. Keep grouped routine updates separate from major upgrades and security fixes. Update Astro and its integrations together when their peer requirements change.

## Traditional Chinese fallback fonts

The site prefers installed Chinese fonts. Small local Noto subsets supply missing glyphs on other devices. The language link, interface, Chronicle descriptions and three timeline symbols have separate files. The browser loads only what it needs.

The directory's heading and card titles use a small Noto Serif TC subset. When copy introduces new characters, run `npm run build`, then `npm run fonts:subset` and review the changed assets. This optional command downloads three pinned, digest-checked fonts from Google Fonts on GitHub. It processes the text locally. Ordinary builds use the checked-in subsets offline. Regenerate [brand assets](brand.md) after lettering changes. Rebuild and inspect the Chinese screenshots on a machine without system CJK fonts, such as the GitHub validation runner.

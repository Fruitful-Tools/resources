# Repository guidance

This repository is the production source for the Fruitful Tools directory served at [resources.fruitful-tools.com](https://resources.fruitful-tools.com/). Preserve the current branding, the React and Vite stack, the two-language toggle, the eight external tool destinations and the `#tools-section` anchor when changing it.

## What to edit

- Add or change tool destinations in `src/content/tools.ts`. Every destination must use HTTPS and match the copy checked by `tests/unit/site.test.ts`.
- Edit Chinese and English interface copy in `src/i18n/index.ts`. Add matching crawler copy and links to the static fallback in `index.html`, the JSON-LD graph there, and `public/llms.txt`.
- Keep the production origin in `src/content/site.ts`, `index.html` and `public/` in sync. Do not add another canonical URL or another site origin.
- Keep `index.html` useful before hydration: a visible `h1`, exactly one production canonical, the metadata, and working links without JavaScript. The React app replaces that fallback on mount.
- Treat `public/404.html` as the real missing-page response. Do not replace the Worker's `404-page` handling with a 200 SPA fallback.

## Quality rules

- Keep keyboard access, visible focus, the skip link, `aria-expanded` on the creed reveal, labelled language and tool controls, and reduced-motion support.
- Use the pinned Node 24.18.0 and npm 11.16.0 toolchain in `.nvmrc` and `package.json`. Install with `npm ci`. Keep `package-lock.json` as the only lockfile and use npm scripts for dependency changes.
- Run `npm run validate` before committing. It runs ESLint, the Prettier check, strict TypeScript, Vitest, one production build and Playwright on desktop and mobile against the built output served by local Wrangler. Use `npm run format` for formatting fixes.
- Keep generated output, screenshots, credentials and local paths out of source control. Browser evidence belongs under ignored `test-results/`; local scratch evidence belongs under ignored `.local/`.

## Publishing boundary

`.github/workflows/ci.yml` is the only validation, publishing and rollback entry point for Worker `fruitful-tools-resources`. Pull requests run read-only validation with no deployment secrets. Pushes to `main` run the pinned reusable workflow and deploy one immutable build. Do not add direct `wrangler deploy` commands, alternate deployment workflows, or external editors or hosting integrations that write to `main` or deploy the Worker. Repository owners manage branch protection, secrets, DNS and production rollout outside this checkout.

See [architecture](docs/architecture.md), [development](docs/development.md), [testing](docs/testing.md), [publishing](docs/publishing.md) and [adding a resource](docs/adding-a-resource.md).

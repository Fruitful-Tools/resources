# Fruitful Tools Resources

Production source for the [Fruitful Tools directory](https://resources.fruitful-tools.com/), a bilingual Chinese and English page linking to eight tools for churches and faith communities.

The site is a React 18 single-page application built with Vite 8, TypeScript and Tailwind CSS 4. It serves static assets from Cloudflare Workers Static Assets, with a visible pre-hydration `h1`, canonical metadata and a genuine `404.html` response.

## Quick start

Use Node.js `24.18.0` and npm `11.16.0` as pinned in `.nvmrc` and `package.json`.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080).

```sh
npm run build
npm run preview
npm run validate
```

`npm run build` writes production assets to `dist/`. `npm run preview` serves the built output locally with Wrangler at [http://127.0.0.1:8787](http://127.0.0.1:8787), including real `404` responses. `npm run validate` runs linting, formatting, type checks, unit tests, one production build and browser tests on desktop and mobile.

## Documentation

- [Architecture](docs/architecture.md): routes, pre-hydration HTML, content model and Worker configuration.
- [Development](docs/development.md): local setup, scripts, toolchain pins and dependency updates.
- [Testing](docs/testing.md): validation matrix, browser coverage and evidence.
- [Publishing](docs/publishing.md): release workflow, secrets, verification and recovery.
- [Adding a resource](docs/adding-a-resource.md): checklist for a new tool card and crawler references.

## Licensing

Source code and configuration use the [MIT License](LICENSE). Branding, site copy and linked services have separate boundaries described in [CONTENT-LICENSE.md](CONTENT-LICENSE.md) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

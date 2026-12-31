# Architecture

The directory at [resources.fruitful-tools.com](https://resources.fruitful-tools.com/) is a static React application built by Vite and served from Cloudflare Workers Static Assets. There is no Worker script, server-side rendering, database or runtime secret.

## Routes and responses

| Path                                       | Response                                                                                                                           |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                        | Static `dist/index.html` with metadata, a visible pre-hydration `h1` and the directory content, then the React app after hydration |
| Unknown paths                              | Static `dist/404.html` with HTTP `404` and `noindex, follow`; no SPA 200 fallback                                                  |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | Static crawler files from `public/`                                                                                                |
| `/favicon.ico`, `/og-image.png`            | Static brand assets from `public/`                                                                                                 |
| `/assets/*`                                | Fingerprinted Vite CSS and JavaScript bundles                                                                                      |

Wrangler serves `dist/` with `html_handling: "auto-trailing-slash"` and `not_found_handling: "404-page"`. `workers_dev` and `preview_urls` are disabled and the configuration defines no routes or Worker entry point. DNS and custom-domain binding remain operator tasks outside this repository.

## Pre-hydration HTML and identity

`index.html` holds the default Traditional Chinese metadata, the production canonical `https://resources.fruitful-tools.com/`, Open Graph and Twitter tags, Google Search Console verification and a JSON-LD graph. The graph identifies the organization and website by absolute production URLs and lists all eight tools as `SoftwareApplication` entries.

Inside `#root`, a visible `data-prerender` fallback renders the hero, all eight HTTPS tool links, the creed text and the footer in both languages. It uses the built stylesheet so it is readable when JavaScript is slow or unavailable. React mounts into the same root with `createRoot`, which replaces the fallback with the interactive app. The fallback therefore carries no hydration contract; tests guard its copy, links and branding.

The app keeps a single canonical link and a single metadata set. `useDocumentMetadata` updates `document.documentElement.lang`, the title, description and social text when the visitor switches between Traditional Chinese (`zh-TW`, the default) and English (`en`). English is a client-side language view on `/`; there is no separate `/en/` URL, so the canonical remains the homepage for both views.

## Content and interactions

- `src/content/tools.ts` is the ordered catalog of eight tools. Each entry holds its icon, HTTPS destination and color scheme. `src/components/ToolsSection.tsx` renders them with copy from `src/i18n/index.ts`, and `ToolCard.tsx` renders a real anchor with `target="_blank"` and `rel="noopener noreferrer"`.
- `src/content/site.ts` holds the production origin, canonical URL, social image URL and per-language metadata shared with the app.
- `HeroSection` exposes a keyboard-operable button that scrolls to `#tools-section` and moves focus there, honoring `prefers-reduced-motion`. `InteractiveDots` provides decorative pointer-responsive dots marked `aria-hidden`.
- `ApostlesCreedSection` uses a single labelled button with `aria-expanded` and `aria-controls` to reveal or hide the creed. The revealed text is marked `aria-hidden` while collapsed.
- A skip link precedes the app chrome, the language switcher has a localized `aria-label`, and the creed and language controls keep visible focus styles. A global reduced-motion rule shortens animations and transitions.

The site is bilingual in both directions, but crawler-visible copy at the default URL is Traditional Chinese with English text marked by `lang="en"`.

## SEO and metadata

- `public/robots.txt` allows crawlers and points to `https://resources.fruitful-tools.com/sitemap.xml`.
- `public/sitemap.xml` lists only the canonical homepage.
- `public/llms.txt` summarizes the directory and lists the homepage and all eight tools with HTTPS URLs.
- `public/og-image.png` is the 1920×964 social image referenced by Open Graph and Twitter tags.
- `public/404.html` is standalone with inline styles, a visible `h1`, a home link and `noindex, follow`.
- No analytics or measurement script is configured. If one is added, keep it off for test and preview builds and avoid sending personal data.

## Dependencies and build

Vite 8, `@vitejs/plugin-react-swc` and `@tailwindcss/vite` build the client bundle. Tailwind CSS 4 reads `src/index.css`; there is no PostCSS config or Tailwind config file. The dependency set is limited to the React runtime and the tooling used by lint, format, type check, unit tests, browser tests and local Wrangler. See [development](development.md) for version pins and update rules.

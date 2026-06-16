## Goal

Make the homepage body visible to AI crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot) that do not execute JavaScript, without leaving Lovable hosting.

## Why not the puppeteer pipeline from the other project

That pipeline (`scripts/prerender.mjs` driving headless Chromium against a local `sirv` server) is wired into a GitHub Pages CI build (`npm run build:static`). Lovable's hosted deploy runs `vite build` only and does not execute custom post-build scripts or ship Chromium, so the script wouldn't run on the live `home.fruitful-tools.com` deploy. It would only help if we moved hosting off Lovable.

Good news: this site has exactly one public route (`/`) and its content is entirely static i18n strings — no Supabase fetches per route. That makes a one-time static inline both simple and complete.

## Approach: static crawler shell inside `index.html`

Place a hidden-from-users, visible-to-crawlers content block inside `<div id="root">…</div>`. React's `createRoot(...).render(...)` replaces the root's children on mount, so real users never see the static block — only crawlers that don't execute JS do. The block contains the same headings, tool list, and Apostles' Creed text that the React app renders.

### What goes into the static block

Bilingual (zh-TW primary, English secondary) so crawlers index both languages:

1. `<h1>` — `多果數位 — Fruitful Tools` plus tagline `多果數位，忠心敬畏 / Fruitful tools for faithful works.`
2. `<h2>Our Garden / 我們的花園</h2>` + short description.
3. `<ul>` of all 8 tools — each `<li>` has title, description, and a real `<a href="…">` to the tool's URL. (Mirrors the JSON-LD `SoftwareApplication` list and gives crawlers anchor-text links.)
4. `<h2>The Apostles' Creed / 使徒信經</h2>` followed by the 18 English lines and the 14 Chinese lines as `<p>` elements.
5. Footer line with copyright.

The block lives directly in `index.html`, so it's in the raw HTML response. No build-time tooling, no hydrate mismatch issues (we use `createRoot`, not `hydrateRoot`).

### Visibility behavior

The static block is rendered as children of `#root`. On `createRoot(root).render(...)`, React clears those children and mounts the SPA — so end users only ever see the live app. AI crawlers that don't run JS see the static body. (No `display:none` needed; React replacing children is the mechanism.)

As a belt-and-suspenders measure, we'll wrap the static block in a `<div data-prerender hidden>` so that in the brief moment before React mounts, real users don't see a flash of unstyled static content.

## JSON-LD polish (in `index.html`)

- Change the `Prayer` tool URL from `http://prayer.fruitful-tools.com/` to `https://prayer.fruitful-tools.com/`.
- Leave the `2025 Bible Reading` entry as-is (per user choice).

## Files to change

- `index.html` — add the static crawler block inside `<div id="root">`; fix the Prayer URL scheme in the JSON-LD.

No changes to React components, router, or build config. No new dependencies.

## Maintenance note

Because the static block is hand-authored, it needs a refresh when Hero/Tools/Creed copy changes meaningfully. The content is small (~80 lines) and changes infrequently. If we later want it auto-regenerated from i18n on each build, we can move to a Vite plugin step — but that's out of scope here and unnecessary for the current SEO/GEO win.

## Verification

After publishing, fetch the live HTML with an AI-bot user agent and confirm the body text is present without JS:

```
curl -sA "GPTBot" https://home.fruitful-tools.com/ | grep -c "Apostles"
```

Should return a non-zero count.

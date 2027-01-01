# Adding a resource

Create `src/resources/<id>/resource.yaml`. The folder and ID must match. Choose a stable, unique, lowercase kebab-case ID outside the [reserved routes](../src/lib/manifest.ts). Keep the ID when a title changes. Confirm permission to publish each file in this public repository.

## A hosted app or widget

Start with [Chronicle](../src/resources/chronicle) for an immersive app or the [Word Counter fixture](../tests/fixtures/resources/word-counter) for a single-file widget. A minimal draft looks like this.

```yaml
schema_version: 1
id: word-counter
type: widget
layout: embedded
status: draft
locales:
  zh-TW:
    title: 字數統計
    description: 輸入或貼上文字，即時統計詞數與字元數。
  en:
    title: Word Counter
    description: Count words and characters as you type.
```

1. Add `index.astro` alongside the manifest. Use the [ResourceProps](../src/lib/resource-pages.ts) supplied by the layout. They include `locale`, the relative `path` (empty at the root), `title`, `homeHref` and `language`.
2. Choose `embedded` for a small tool or `standalone` for a dedicated page. Both have a title, summary, breadcrumbs and shared reader controls. An `immersive` app owns its heading and page navigation. Include a skip link, the shared `ReaderControls` and a visible return link to the localized directory.
3. For nested pages, export a `pages` array from an optional `routes.ts`. Each entry needs a unique slash-separated kebab-case `path` and both `locales` in the same shape as the manifest. Render the corresponding content in `index.astro`.
4. Keep processed images under the resource's `assets/`. A `cover` path starts with `./assets/`. For custom previews place 1200 × 630 `og-image.png` and `og-image-en.png` under `public/assets/<id>/`. Otherwise the cover or localized directory card is used. All resources share the [Fruitful favicon and design system](brand.md). Record rights and attribution for new assets.
5. Only one published hosted entry may set `featured: true`. It appears first and can supply an `action` in each locale. Remaining cards sort by ID.

For a self-contained HTML widget, import the file with `?raw` and pass `html`, `title` and `locale` to [HtmlWidget](../src/components/HtmlWidget.astro). Provide matching separate documents, use paired `data-locale="zh-TW"` and `data-locale="en"` fragments, or use `data-resource-locale` on the root and read `document.documentElement.lang` in the widget. The build selects the translation and adds the resize script. The frame allows scripts with an opaque origin. Review the source and avoid requesting privileged access.

## An external link

Use [Prayer](../src/resources/prayer/resource.yaml) as the example. Keep the same common fields and set `type: external` and a unique `destination` such as `https://prayer.fruitful-tools.com/`. Use an absolute public HTTPS URL on another origin without embedded credentials. The optional `icon` is `hand-heart` or `globe`. Omit `layout`, `index.astro` and `routes.ts`. The card opens the destination in a new tab.

## Publish or retire

Use `draft` until the entry has both translations and a reviewed destination or component. Switch to `published` to generate the card, discovery text and any local routes. Restart Astro after structural changes. Update the expected route and card assertions in the tests for an intentional catalog change. Add a representative local route to `checks.json` when it needs release verification.

Run `npm run format` and `npm run validate`. Check both languages on mobile and desktop, including keyboard access, the language switch and the return path. Verify external destinations separately. Submit a [pull request](publishing.md).

To withdraw an entry, set it to `draft` or remove its folder and namespaced assets. Review existing inbound links before removing published URLs. Confirm the built directory, sitemap and `llms.txt` reflect the change. Restore the previous source through another PR if needed.

---
name: fruitful-brand
description: Export or update the Fruitful Tools and 多果數位 visual identity, logo, favicon, mobile icons, color palette or social cards. Use for asset generation and brand checks.
---

# Fruitful Tools artwork

Run commands at the repository root. Read [the visual guide](../../../docs/brand.md). The approved mark is [the cross in an open vine](../../../brand/mark.svg), with two gold fruits. Preserve the silhouette, proportions and flat fills unless the owner requests a redesign.

- **Existing assets.** Run `npm run brand:kit`. Deliver the ignored `.local/brand-kit/` folder or archive. Use the outlined SVG for a logo, a PNG for a profile and the web files for a site. Keep private material and session data out of exports.
- **Website updates.** Edit the appropriate master in `brand/`, palette in `src/styles/brand.css`, or composition in `scripts/brand/social.mjs`. Titles come from `src/lib/site.ts` and Chronicle's manifest. Preserve the source records under `src/resources/chronicle/data/`. Run `npm run brand:generate` to refresh the site files. Avoid hand edits to generated icons or screenshots as social previews.
- **New Chinese lettering.** Run `npm run build`, then `npm run fonts:subset` before exporting. See [font setup](../../../docs/development.md).

Run `npm run brand:check`. If the master differs, compare the actual artwork with the owner's requested design before changing a reference. Inspect the 16 px cross, the two fruit accents, and one card per locale. Run `npm run validate` for source changes. Report the files and checks. An export alone needs no deployment.

# Fruitful Tools · 多果數位

![The cross inside an open vine](../brand/mark.svg)

The open vine frames a plain upright cross. Two golden fruits sit on opposite sides. Keep the proportions, thin stroke, clear center and open top of [the approved mark](../brand/mark.svg). Use it in green on light paper, reversed on forest green, or in one ink. Give it a quarter of its height in clear space when used alone. Below 24 px use the supplied favicon tile. Use flat fills. Avoid gradients, fades, recolored product logos and builder badges.

| Directory                                                | Reader                                                           | Bible Reading                                                            |
| -------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| ![Traditional Chinese directory](../public/og-image.png) | ![English Chronicle](../public/assets/chronicle/og-image-en.png) | ![English Bible Reading](../public/assets/bible-reading/og-image-en.png) |

## Design choices

Use [the shared tokens](../src/styles/brand.css). Set headings in Fraunces and Noto Serif TC. Set body copy and compact controls in Inter and the Traditional Chinese system stack with the local Noto Sans TC fallback. The names are **多果數位** and **Fruitful Tools**. The taglines **多果數位，忠心敬畏** and **Fruitful tools for faithful works.** live in [site.ts](../src/lib/site.ts).

| Token         | Color     | Use                                                 |
| ------------- | --------- | --------------------------------------------------- |
| `--ft-forest` | `#0C4938` | Cross, vine, headings and featured card             |
| `--ft-citrus` | `#F2A91E` | Fruit, accents and the primary action with dark ink |
| `--ft-paper`  | `#FCFAF2` | Directory background and reversed type              |
| `--ft-ink`    | `#1B382F` | Body and button text                                |
| `--ft-sage`   | `#DDE9D8` | Secondary text on forest and small fills            |

[The home](../src/components/HomeView.astro) centers a single tagline between illustrated boughs. The [featured card](../src/components/ResourceCard.astro) uses one gold action and an arched painting. Place the other cards below it. Other hosted apps use forest cards with a citrus icon and a right arrow; external links stay on paper with an up-right arrow. Keep icons decorative beside descriptive labels. Preserve the separate warm manuscript palette, Cinzel, Crimson Text and timeline legends inside Chronicle. Its return link uses the shared mark where space permits. Bible Reading keeps the shared palette and adds a scoped plum accent for Lent cards and dialogs.

## Reuse the kit

After [setup](development.md), run `npm run brand:kit` to produce an offline guide and the SVG, PNG, font, web and color files under `.local/brand-kit/`. Open `index.html` to browse them. Outlined logos have no font dependencies. The included Chinese fonts are subsets for these pages. See [rights](../CONTENT-LICENSE.md) and [licenses](../THIRD-PARTY-NOTICES.md).

Edit sources in [brand/](../brand/) and [the exporter](../scripts/brand/). Run `npm run brand:generate` to update browser and mobile icons, the web manifest and the site, Chronicle and Bible Reading pairs of 1200 × 630 share cards. Run `npm run brand:check` for a read-only comparison with the source artwork. Keep all pages on the shared icon links in [BaseLayout](../src/layouts/BaseLayout.astro). Check the production build with `npm run validate`.

For page changes follow [fruitful-design](../.claude/skills/fruitful-design/SKILL.md). For artwork and exports follow [fruitful-brand](../.claude/skills/fruitful-brand/SKILL.md).

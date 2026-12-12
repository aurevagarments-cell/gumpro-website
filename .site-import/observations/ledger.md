# Gumpro import observation ledger

## Scope and build

Imported and reviewed `/`, `/3-productos`, `/4-cabello-piel-y-unas`, `/5-antiedad`, and `/6-energia` at 1440×1000 desktop and 390×844 phone sizes. Window scrolling was exercised with wheel input to the bottom of every route in both layouts. The final project build and typecheck pass. No runtime errors, broken images, or horizontal overflow remained in the final ten-route/layout verification runs.

The source homepage phone capture was incomplete during import, so phone content and controls were independently reviewed in the browser.

## Main sections and media

| Route | Desktop result | Phone result | Evidence | Status |
|---|---|---|---|---|
| `/` | Hero, formula cards, dark sections, comparison, creators, reviews, CTA and footer visible; bottom reached by wheel | Same sections visible; bottom reached by wheel | `source-home-desktop-top.png`, `source-home-phone-top.png`, `preview-home-desktop-top.png`, `preview-home-phone-top.png` | Passed |
| `/3-productos` | Catalog, filters, five product cards and footer visible; native sort destination preserved | Catalog, filter drawer, cards and footer visible | `source-productos-desktop-top.png`, `preview-productos-desktop-top.png`, `preview-productos-phone-filters.png` | Passed |
| `/4-cabello-piel-y-unas` | Category and product content visible; bottom reached | Same; phone filter drawer verified | `verification-summary.json` | Passed |
| `/5-antiedad` | Category and product content visible; bottom reached | Same; phone filter drawer verified | `verification-summary.json` | Passed |
| `/6-energia` | Category and product content visible; bottom reached | Same; phone filter drawer verified | `verification-summary.json` | Passed |

## Primary controls

| Route / viewport | Scroll container and position | Trigger | Expected and observed result | Status |
|---|---|---|---|---|
| `/` desktop | Window, top | Hover Productos | Seven category links appear in the captured submenu | Passed; `source-desktop-products-menu.png` |
| All routes, desktop and phone | Window, top | Cart button, then Escape | Cart opens with `is-open`; Escape closes it and returns focus to the cart button | Passed |
| All routes, desktop and phone | Window, top | Preferencias | Cookie modal opens; analytics switch changes state; Escape returns to banner; Guardar preferencias hides and stores the choice | Passed; `source-cookie-preferences.png` |
| All routes, phone | Window, top | Menú, then Escape | Full phone panel opens with nested Productos and Nuestro mundo links; Escape closes it and returns focus | Passed; `preview-home-phone-menu.png` |
| `/` desktop and phone | Window, hero | Elige tu fórmula | Hash becomes `#formulas`; smooth scrolling finishes with the target near the viewport top (116 px desktop, 119 px phone) | Passed; `preview-home-desktop-cta.png`, `preview-home-phone-cta.png` |
| `/` desktop and phone | Window, hero | Rotating headline | Gradient text is visible and advances through all six captured phrases; reduced-motion users keep a static phrase | Passed |
| `/` desktop and phone | Window, hero and manufacturing section | Looping videos | Video `currentTime` advances while visible | Passed |
| `/` desktop and phone | Window, creator cards | Alex creator card | Native video dialog opens; video advances and pauses; Escape closes it | Passed; `source-creator-dialog.png`, `preview-home-desktop-creator.png` |
| `/` desktop and phone | Window, formula cards | Triple Magnesio Avísame | Popup names Triple Magnesio, receives email focus, and closes without submission | Passed; `preview-home-desktop-notify.png`, `preview-home-phone-notify.png` |
| `/3-productos`, `/5-antiedad`, `/6-energia` | Window, product card | Avísame | Product-specific popup opens and closes without submission | Passed |
| `/3-productos` desktop | Window, catalog toolbar | Más vendidos | Navigates on the preview origin to `/3-productos?order=product.sales.desc`, matching the source path and query; captured product order remains unchanged as on the source | Passed |
| All category routes, desktop | Window, catalog toolbar | Ordenar | Only the final native select is visible; duplicated intermediate custom-select markup was removed | Passed |
| All category routes, phone | Window, catalog toolbar | Filtros, then close | Bottom filter drawer opens with `gp-drawer-open`, settles at transform Y=0, and closes; focus returns to Filtros | Passed; `preview-productos-phone-filters.png` |
| All category routes, phone | Window, filter drawer | Ver más | Additional captured filter choices appear | Passed during source/preview review |

Detailed per-route assertions are in `verification-summary.json`; settled geometry is in `final-visual-checks.json`.

## Repairs made

- Restored the captured gradient rule, which had empty background declarations and hid all rotating headline text.
- Added the observed rotating headline behavior and preserved reduced-motion behavior.
- Wired phone navigation, cart, cookie banner/preferences, filter drawers, and stock-notification popups with keyboard dismissal and focus return.
- Reconstructed the observed creator-video dialog and added the three real source videos locally.
- Removed duplicated intermediate custom-sort markup and kept the source's final native select and destination behavior.
- Restored the homepage notification popup's active opacity and pointer-event state.
- Added route-specific titles, descriptions, Open Graph metadata, and Twitter cards.

## Remaining motion gap and static fallback

- The homepage `#etiqueta` scroll-driven canvas remains the importer's visible static image fallback (`data-site-import-static-fallback="canvas"`). Its text and product imagery are visible, but the original frame-by-frame scroll sequence is not reproduced. No normal-flow panel relocation was introduced.

## Deliberately not exercised

Checkout, account creation/sign-in, newsletter submission, search submission, stock-email submission, and other data-changing actions were not submitted. Same-site links to pages outside the five-page batch retain their original paths on the preview origin; those additional pages were not imported.

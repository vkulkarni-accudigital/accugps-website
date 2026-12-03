# Shared site footer

December 3, 2026. Owner requested the homepage footer on every page.

## Source and scope

- Canonical homepage footer extracted into `docs/shared-footer.html` and `docs/shared-footer.css`.
- Run `python docs/sync-footers.py` after changes. This bakes the footer into 16 production HTML pages and eight active design concepts. Pages remain self-contained, with no runtime fetch or build dependency.
- Added footers to all five industry pages. Replaced divergent product, platform, solutions, industries and mobile app footers.
- Scoped classes (`accugps-site-footer`, `agf-*`) isolate the footer from each page's old typography/layout styles. Uses homepage Figtree, mist #CFDDDF, same navigation and contact details. Absolute Wix URLs and target=_top preserved. Asset prefixes adapt for concepts.
- Old exploratory concepts, FAQ/schema embed fragments and unrelated work remain untouched.
- `accugps_footer.html` is the same standalone footer for Wix's native shared footer.

## Published Wix shared footer

- Published through Wix Studio on December 3, 2026. Studio confirmed the site is published and live online.
- Contact Us > shared Footer #section12: replaced its six old grid cells (box47, box53, box50, box52, box48, box54) with Embed Site **#html6**. Old newsletter layout removed to match the homepage.
- Embed URL: `https://vkulkarni-accudigital.github.io/accugps-website/accugps_footer.html?v=footer-v1-0eb6649`. Responsive behavior Stretch, margins 0.
- Native desktop footer height 377px. Tablet/mobile saved heights 812px, all breakpoint padding 0. Wix `src/styles/global.css` adjusts the native footer and its section to the actual content heights: 377px above 900px, 490px at 769-900px, 812px at 768px and below. Local copy: `docs/wix-shared-footer-global.css`.
- CSS matches only the dedicated shared-footer iframe. Existing hidden-footer settings on custom HTML pages are preserved to avoid duplicate footers.
- Source deployment commit `0eb6649`, pushed to main. Eight active concepts were updated locally but remain untracked review files, not newly published as part of this change.

## Verification

- All 16 production documents have exactly one canonical footer and scoped footer stylesheet. Synchronizer is idempotent.
- Local homepage, OBD, construction and app templates render matching Figtree typography, mist background, columns, logo and 14 links.
- Standalone footer checked at 320, 390, 768, 800, 1000 and 1280px. No horizontal overflow at 320/390px. Measured heights: 812px on narrow screens, 490px at 800px, 377px on desktop.
- Wix Studio mobile preview at 390px: native footer and stretched iframe both measured 812px after removing old padding. Tablet padding also cleared.
- Live Contact Us: shared footer loads with logo and links, native footer and iframe both 377px on desktop. Wix lazy-loads the iframe when the footer approaches the viewport.
- Live cart uses the same shared footer iframe at 377px. Existing three AIO subscription lines and $642 total were preserved; no cart mutations or payment.
- Live OBD after refresh: exactly one `.accugps-site-footer` inside its existing product iframe; native Wix footer remains display:none.
- `node docs/handoffs/obd-subscription-cart.check.cjs` passed. No checkout logic changed.
- Live phone-size browser override did not take effect in this browser session (reported 1280px). Narrow-screen checks are local footer plus Wix Studio mobile checks, not a physical-phone certification.
- Direct shell HTTP link verification was blocked by sandbox network policy. Destinations are copied from the homepage. No claim of an exhaustive destination audit.

## Future updates

Edit `docs/shared-footer.html` and `docs/shared-footer.css`, then run `python docs/sync-footers.py`. Commit the generated production HTML files and standalone footer. Publish GitHub Pages; Wix's shared footer URL continues to use the same standalone file. Update the native sizing CSS if footer content changes its height, sync Wix IDE and publish Studio. Keep custom-page native footers hidden.

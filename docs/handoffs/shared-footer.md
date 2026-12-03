# Shared site footer

December 3, 2026. Owner requested the homepage footer on every page.

## Source and scope

- Canonical homepage footer extracted into `docs/shared-footer.html` and `docs/shared-footer.css`.
- Run `python docs/sync-footers.py` after changes. This bakes the footer into 16 production HTML pages and eight active design concepts. Pages remain self-contained, with no runtime fetch or build dependency.
- Added footers to all five industry pages. Replaced divergent product, platform, solutions, industries and mobile app footers.
- Scoped classes (`accugps-site-footer`, `agf-*`) isolate the footer from each page's old typography/layout styles. Uses homepage Figtree, mist #CFDDDF, same navigation and contact details. Absolute Wix URLs and target=_top preserved. Asset prefixes adapt for concepts.
- Old exploratory concepts, FAQ/schema embed fragments and unrelated work remain untouched.
- `accugps_footer.html` is the same standalone footer for Wix's native shared footer.

## Wix work in progress

- Contact Us > global Footer #section12: removed its six old grid cells (box47, box53, box50, box52, box48, box54) through normal editor Delete. This removes the old newsletter/footer layout to match the homepage.
- Set Footer responsive behavior to Fixed height, desktop 400px. Added Embed Site **#html6**, URL `https://vkulkarni-accudigital.github.io/accugps-website/accugps_footer.html?v=footer-v1`, responsive behavior Stretch, margins 0.
- **Not published yet.** Source deployment, mobile/tablet heights, footer padding and visual checks remain before publishing. Existing hidden-footer settings on custom HTML pages must stay hidden to avoid duplicate footers.
- Local standalone desktop screenshot matches homepage styling. Structural checks show one shared footer/style per production page. OBD checkout checks must remain green.
- Initial direct HTTP link check was blocked by sandbox network policy (connection refused), not evidence of broken site links. Links are copied from homepage; verify via browser or an allowed network tool before claiming checks passed.

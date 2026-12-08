@AGENTS.md

# Claude-specific notes

Everything about the project itself is in AGENTS.md above. This file only covers how Claude should work here.

## Shared handoffs

Read `docs/design-publishing-handoff.md` and the relevant file in `docs/handoffs/` before continuing shared work.

**Embed page height, December 8, 2026 (live, verified desktop + 390px):** one Wix Custom Code entry, "AccuGPS embed height (all pages)" (Head, Essential, All pages, source `docs/universal-embed-height.html`), sizes the Wix section around every GitHub Pages embed to the height the embed reports, so there's no blank gap and nothing is clipped. Child side is `assets/embed-bridge.js`: every embedded page must load it (`<script src="assets/embed-bridge.js" defer></script>` before `</body>`). It measures the bottom of `.accugps-site-footer`, or on pages without it (product pages) the lowest visible body child. Working on all non-industry embed pages; industry pages are out of scope for now (owner, Dec 8). The old per-page entries (T-234, Magnetic, AI Plugin content height) are still installed and now redundant: delete only with owner OK. After a push, GitHub Pages caches for ~10 minutes, so re-check live after that, not before.

**AI plugin page, December 6, 2026:** live at `/ai-plugin`; requests go to the PluginBetaRequests CMS collection + Wix Contacts, with an automation emailing info@accugps.com. Read `docs/handoffs/ai-plugin-page.md`.

**READ FIRST, latest December 3 pricing direction:** `docs/handoffs/checkout-cost-sheet-direction.md`. Owner is switching OBD to AIO billing structure: $60 hardware + $9.99 first month at checkout, then $9.99/month/device; NO included year. Six units = $419.94 initially, $59.94 recurring, before tax/shipping. Preserve AIO as-is; $187 is the owner's code-based promotional hardware price. The trial allocator and separate-hardware validation drafts are obsolete for this direction, do not deploy them. OBDPackageValidation scaffold was named at owner request but not implemented/published, generated config throws, resolve before any Wix publish. New pricing direction not yet implemented. This supersedes all included-year/current-status paragraphs below; full concrete implementation sequence and test criteria in the new handoff.

**Current OBD status, December 3, 2026:** the reader-price blocker is cleared. Both catalog endpoints return $60 and identical lastUpdated `2026-12-02T22:08:32.227Z`. Codex verified a fresh package cart, actual live Buy Now qty 6, and actual Add to Cart qty 6 followed by Cart Checkout. OBD is $360 hardware now, six $9.99/month plans after 365 days ($59.94). Existing three AIO items preserved, only OBD test lines removed, dedicated test carts deleted. No new production changes were necessary today. Prior not-published/no-commit/stuck-index conclusions below are historical; source commits 9d8641e/493e77a already exist and live buttons work. Read the December 3 section of `docs/handoffs/obd-subscription-cart.md`. Native-cart independent edits and returning-customer trial eligibility remain separate unresolved issues; phone/post-payment not tested today. Preserve the $60 guard and stop repeating old price writes unless the mismatch recurs.

**Resume OBD here, December 2, 2026:** `docs/handoffs/obd-subscription-cart.md`. Owner requested handoff before usage limit. Local HTML and Velo are updated to $60 hardware / 365 included days / $9.99 monthly per device, obsolete annual/monthly selector removed. Velo draft saved and synced in Wix IDE OBD PDP.ldaho.js, zero Problems, NOT published. Ten private renewal plans created. Writer product query returns $60 but official storefront reader and fresh carts still return $145. Resolve this before checkout launch. Native-cart independent item edits and repeat-customer free-trial eligibility are additional unresolved gaps. No OBD git commit/push, embed URL unchanged, all disposable API test carts deleted. Full continuation steps, config IDs and evidence in handoff. AIO remains live and owner-confirmed on desktop/mobile.

December 2, 2026: AIO quantity/subscription fix is LIVE with explicit owner approval for Codex publication. Read `docs/handoffs/aio-subscription-cart.md`. Commit 8d14577 pushed; GitHub Pages build succeeded. Installed @wix/ecom 1.0.2717; updated/published AIO page Velo and embed URL with ?v=aio-plans-v3. Actual Buy Now quantity 6 and Add to Cart quantity 6, including cart-to-checkout continuation, each showed six $187 hardware fees and six independent $27/month items ($1,284 initially before tax). Responsive 390 x 844 check reconciled an existing six-camera cart to one camera correctly ($214 initial). Test cart emptied, dedicated Buy Now cart deleted. No payment or paid-subscription lifecycle test. Both actions support 1-10 cameras, product-specific allowlist only. Keep prices/terms aligned across all ten reusable plan slots. Frontend createCart returns Cart directly, response._id. Shared files are docs/velo-aio-page-script.js and accugps_aio_camera.html. Preserve SalesIQ checkout exclusion/manual chat and unrelated drafts.

Latest live maintenance, December 2, 2026: Codex fixed the Zoho SalesIQ mobile checkout overlay and changed chat to manual opening only. Owner confirmed both fixes on their device. Read `docs/handoffs/mobile-checkout-chat-fix.md` before editing chat or checkout. Current live snippet is `docs/zoho-salesiq-checkout-guard.html`: preserve manual opening and checkout/cart exclusion. Applied through Wix Dashboard Custom Code, without publishing Studio editor drafts.

## Skills to load

- `anthropic-skills:accugps-brand`: before writing any AccuGPS copy, content, ads, emails, or marketing material.

## Tools and scripts

- Wix MCP connector (`mcp__claude_ai_Wix__*`): reads/writes the live Wix Studio site and Wix Stores catalog. Use `SearchWixRESTDocumentation` then `ReadFullDocsArticle`/`SearchWixAPISpec` before any `CallWixSiteAPI` write. Never guess the endpoint or body shape.
- `WebFetch`: cheapest way to verify a live URL actually resolves (200 vs 404) before trusting a link fix as done.
- Claude in Chrome: for Wix dashboard work the connector can't do (Custom Code, Automations, Studio editor). Notes:
  - Custom Code's page picker only lists published pages. For an unpublished page, use All pages with a path guard in the script, then narrow it after publishing.
  - Set the Custom Code textarea through the native value setter plus an `input` event. Typing long code into it is unreliable.
  - Wix only loads an HTML embed when it's on screen, so hidden or offscreen probe frames report "no embed". Measure pages in a visible tab.
  - Mobile checks: Chrome won't resize a maximized window. Load the accugps.com page in a 390px-wide same-origin iframe instead; Wix serves its real mobile breakpoint and the embed is readable.

## Permissions and safety

- Confirm with the owner before: deleting or moving any `accugps_*.html` file, changing live Wix Store data beyond additive fixes, or publishing new policy pages (the owner publishes Wix-side pages themselves).
- Another process (Warden, or the owner running Claude Code directly) commits to this repo between sessions. Check `git log` and `git status` at the start of work. Don't assume this conversation's last known state still holds.
- Uncommitted edits you didn't make (as of Dec 8: content changes in `accugps_obd_tracker.html` and `accugps_trackers.html`) belong to someone else. Commit only your own lines: build the staged blob from `HEAD` plus your change (`git hash-object -w` + `git update-index --cacheinfo`) and leave their edits unstaged.
- Ask before publishing anything in the Wix Studio editor. Dashboard Custom Code and GitHub Pages pushes go live without a publish, so verify them on the live site straight after.

## Verifying work

- After any link fix: WebFetch the actual live URL. Don't just trust the HTML edit.
- After any asset move: grep all HTML files for the old path and confirm every reference resolves to a real file before calling it done.

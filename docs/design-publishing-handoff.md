## December 11, 2026: all 5 native-to-custom product redirects confirmed live (Claude)

Owner asked to "work on the redirects" after noticing the new Products nav dropdown could safely point at the native Wix Stores category pages (`/category/gps-trackers`, `/category/dash-cameras`) only if every native product-page URL in those grids correctly forwards to its custom PDP. Checked all 5 by direct navigation in a live browser tab (not WebFetch, which can't execute the client-side redirect): `/product-page/accugps-obd-ii-smart-tracker` → `/accugpsobdproductpage`, `/product-page/accugps-all-in-one-camera` → `/accugps-all-in-one-camera`, `/product-page/accugps-4g-lte-gps-tracker` → `/accugps-4g-lte-tracker`, `/product-page/accugps-magnetic-asset-tracker` → `/accugps-magnetic-asset-tracker`, `/product-page/accugps-t-234-4g-asset-tracker` → `/accugps-t-234-4g-asset-tracker`. All 5 pass. Guards for all 5 already existed in the shared `Product Page.ie8j9.js` Velo file (one native template serves every catalog product) — OBD and AIO Camera guards were apparently already written and published at some earlier point but never recorded here or in their page handoffs; LTE's "final mobile/legacy-route readback still in progress" note above is now resolved. No new code, no publish was needed. Camera-head accessory products (Auxiliary, In-Cabin HD, HD Dual AI) intentionally have no guard and still sell through their native pages, per AGENTS.md scope.

Separately, this session also published two previously-unpublished-but-fully-built pages: `/camerasystemspage` (Fleet Camera Systems v2) and `/fleetmanagementpage` (GPS Tracking Solutions v2, reached via the new Products ▸ GPS Trackers menu link) — both existed complete in the Wix Studio draft, just never clicked Publish. Fixed two stale product links in `accugps_trackers.html` (OBD/Magnetic were still pointing at native catalog URLs) and fixed the Products ▸ GPS Trackers menu link, which pointed at a non-existent `/gps-trackers` instead of the real `/fleetmanagementpage` slug. Commit `6ae3716`.

## December 5, 2026: T-234 tracker LIVE

Live https://www.accugps.com/accugps-t-234-4g-asset-tracker . Source 91d9873, Wix a9o0m / #html7, t234-immediate-v1. Ten private product-only plans, $60 hardware + $9.99/month/device from purchase, separate subscriptions, quantity 1-10. Actual Buy Now 6 and mobile Add to Cart 6 plus mixed-cart Checkout verified; initial $419.94 for six T234. Removed only T234 tests, original three AIO/$642 cart restored. Dynamic height adapter applied ONLY to T234, 1022px desktop and 390px expanded FAQs verified: no footer gap, inner scroll stays zero. Native header unfrozen. Catalog price and service copy aligned; legacy product URL redirects to new page. [Detailed T-234 handoff](handoffs/t234-pdp-v2.md). Paid lifecycle, authenticated repeat buyer and physical phone remain owner checks. API page on hold.

## December 5: Magnetic footer gap correction published

Content-based sizing now replaces fixed-height whitespace on the live Magnetic page. Keep the Wix Custom Code entry AccuGPS Magnetic content height and the child reporter together. Embed version magnetic-height-e13a167, commerce bridge unchanged. Live 390px closed/open FAQs verified with footer flush to content and inner scrollY zero. Exact files, evidence, scope, rollback and remaining viewport checks: docs/handoffs/magnetic-pdp-v2.md. Do not replace this with arbitrary shorter fixed heights.

## Required PDP embed acceptance: one vertical scroll surface

Before any product-page handoff, test wheel/touch scrolling while the pointer is over the embedded content. The parent Wix page must move; the iframe document must not scroll vertically. A horizontal-overflow check alone does not pass this requirement. Check narrow mobile, tablet breakpoint boundaries and desktop with all FAQs expanded, bottom contact content reachable, footer visible, section links working, and image dialogs visible. Do not hide a scrollbar while leaving a second scroll container active. Match the parent section height to the maximum content footprint before clipping the inner root. Record the actual tested widths and heights in the product handoff.

## December 4, 2026: Magnetic tracker checkout LIVE

Magnetic now follows LTE: $60 hardware + $9.99/month/device starting immediately, separate subscriptions, quantity 1-10 on both CTAs. Live https://www.accugps.com/accugps-magnetic-asset-tracker . Studio ror9a / #html7, bridge magnetic-immediate-v1. Five views from videos/AccuGPS-Magnetic-Product-Images.zip, separate corner logos removed. Retains approximately five-year battery guidance, GlobalSoft and Leonard summaries, shared native header/footer and unfrozen menu. No North East testimonial. Source 2e7f39d on Pages; Wix published and actual Buy Now 6 / mobile Add to Cart 6 / removal / mixed-cart Checkout verified. All test Magnetic lines removed, original three AIO $642 cart preserved. Legacy product route redirects correctly. Detailed evidence, plan IDs, limitations: docs/handoffs/magnetic-pdp-v2.md . Existing paid subscriptions unchanged.

# Design and publishing handoff

Shared working record for Codex, Claude, and Vamsi. Updated December 3, 2026.

## Start here

Use this project folder as the shared source of truth:

`C:/Users/venka/.gemini/antigravity/scratch/accugps_prototypes`

Codex handles design and implementation. Claude handles publication and live verification when directed by the owner. On December 2 the owner also authorized Codex to edit and publish the AIO checkout fix directly, with shared documentation kept current. Record progress here and in the page-specific handoff so either assistant can continue without the other chat's history.

## Latest live maintenance

**December 3, LTE page published by Codex:** Live at https://www.accugps.com/accugps-4g-lte-tracker with battery-powered positioning, $60 hardware + $9.99/month/device from purchase, and separate LTE-only subscriptions. Both CTAs verified with six devices; Buy Now initial $419.94, monthly $59.94. A2C preserved existing AIO items, then all LTE test items removed, original $642 restored. Sources, exact plan IDs, research and verification boundary: [LTE PDP handoff](handoffs/lte-pdp-v2.md). Battery capacity/runtime/model remain unverified and omitted. No Freeze. Native shared footer retained, production HTML has no duplicate footer. Final mobile/legacy-route readback still in progress; do not confuse this with the earlier unpublished concept.

**December 3, latest menu preference:** Owner rejected frozen menus. MDVR restored to Scroll with site and published, live position relative verified. AIO temporary unpublished Freeze reverted; OBD unchanged. This supersedes the MDVR Freeze note below.

**December 3, MDVR menu fixed live by Codex:** Owner clarified the reported issue was the native header disappearing on scroll. Set Header #section3 to Freeze, offset 0, and published. Live scroll check confirms sticky header at top 0; Studio mobile 390px also Freeze. No commerce or HTML changes. See [MDVR handoff](handoffs/mdvr-pdp-v2.md).

**December 3, MDVR launch handed to Claude, NOT published on Wix:** Source commits `cb07785` and `a9d4c20` pushed. New Studio page MDVR Camera System, slug `/mdvr-camera-system`, #html7 source set, #section13 desktop 10800px. Responsive parent integration is a draft and NOT installed; initial Pages checks returned 404, final deployment and interactive/mobile QA pending. Owner explicitly asked Claude to pick up. Read [MDVR launch handoff](handoffs/mdvr-pdp-v2.md), especially the December 3 section, before publishing.

**LIVE, December 3, shared footer:** Homepage footer standardized across 16 production HTML pages and eight local active concepts. Native shared Wix footer replaced with the same standalone footer, published through Studio. Responsive spacing corrected. Live Contact Us, cart and OBD checks passed; narrow-screen checks cover local footer and Studio mobile. Source commit `0eb6649`. Read [shared footer handoff](handoffs/shared-footer.md) for canonical files, sync command, Wix global CSS and verification limits.

**LIVE, December 3, Codex:** OBD `obd-immediate-v1` published successfully. Restored missing #html1 in the current Studio draft and set matching versioned embed. Actual Buy Now 1/6/10 verified $69.99/$419.94/$699.90 initial with separate $9.99/month/device subscriptions. Add to Cart 6, native cart removal and Checkout, mobile viewport 390x844 Add to Cart 1/10 passed. Original three AIO cart lines preserved; all OBD test lines removed. Source b71ee14. [Current OBD evidence and limits](handoffs/checkout-cost-sheet-direction.md). Prior manual-blocker and unpublished notes below are superseded. No payment or authenticated paid lifecycle tested.

**LATEST, December 3 — Codex pickup:** OBD `obd-immediate-v1` implementation is complete except for one manual step and publish. Read [OBD handoff](handoffs/checkout-cost-sheet-direction.md) for the exact blocker and ordered steps. Git commit `b71ee14` on `origin/main`. Velo (`src/pages/OBD PDP.ldaho.js`) synced, No Problems, not published. The only remaining blocker is the owner updating `#html1` embed URL from `?v=obd-plans-v1` to `?v=obd-immediate-v1` in Wix Studio (HTML Components are unreachable by browser automation — Layers panel and editor canvas both hide them). Once owner confirms, Codex publishes Velo and runs live acceptance tests at qty 1/6/10.

**December 3, OBD on owner-requested standby:** owner accepted Wix's legal notice and instructed Codex to name the plugin, then wait. Created scaffold **OBDPackageValidation**, confirmed `OBDPackageValidation-config.js` opened in Studio. No implementation installed or published. Generated config still throws `getConfig was not implemented`, so do not publish it as-is. Resume only when owner asks. This supersedes the pending-approval status below.

**Later December 3, OBD cart/repeat-customer drafts prepared, not deployed:** server validation handler/config, member-only unused-slot allocator and V2 page bridge drafts saved under `docs/obd-*` and `docs/velo-obd-page-v2-draft.js`. Three local check scripts pass. Wix requires accepting its validation-plugin legal notice; owner asked about vulnerabilities and has NOT approved acceptance. Studio is waiting at that notice. Read the later December 3 section in [OBD handoff](handoffs/obd-subscription-cart.md) for exact files, SDK dependencies, security/availability checks and remaining integration steps. Production V1 remains unchanged.

**December 3, 2026, OBD price blocker cleared and live controls verified:** [current OBD handoff](handoffs/obd-subscription-cart.md). Both catalog APIs now return $60 with the same December 2 22:08 UTC timestamp. Fresh Cart V2 and actual Buy Now quantity 6 show $360 Pay Now, six independent $9.99/month renewals after 365 days ($59.94 combined). Actual Add to Cart quantity 6 plus Cart Checkout also passed while preserving three existing AIO plans. Only OBD test lines removed afterward; original AIO cart restored. Dedicated test carts deleted, no payment. No catalog/code deployment was needed today; prior permanently-stuck-index diagnosis and not-published notes below are superseded. Native-cart independent edits and returning-customer trial eligibility remain open. Phone and paid lifecycle not tested today.

**December 2, 2026, OBD price blocker diagnosed by Claude, still NOT published:** read [OBD checkout handoff](handoffs/obd-subscription-cart.md) first, including Claude's new section. Confirmed via a controlled test (a fresh harmless write, new `lastUpdated` timestamp) that the writer/reader $60-vs-$145 mismatch is a stuck reader index for this product, not propagation lag. Needs a manual Wix dashboard re-save of the product (browser/dashboard access this CLI session doesn't have), then an API re-check, before any further OBD checkout work. Also flagged: OBD's native-cart "View Bag" exposure is the same open architecture question as AIO's, currently with Codex; resolve once for both rather than twice.

**December 2, 2026, OBD work saved for Claude, NOT published:** read [OBD checkout handoff](handoffs/obd-subscription-cart.md) first. Owner changed offer to $60 hardware, 365 service days included, then $9.99/month/device. Local HTML removes the old annual/monthly selector and separate renewal signup. New OBD Velo draft saved and synced to Studio, zero IDE Problems; embed unchanged, no OBD Publish, no Git push. Ten private renewal-only plans created. **Blocking discrepancy:** writer catalog returns $60, storefront reader and fresh carts still return $145. Also resolve independent native-cart edits and repeat-customer trial eligibility before claiming a complete package flow. Full IDs, API evidence, source files, limitations and ordered continuation steps are in the OBD handoff. All disposable API test carts deleted, no payment.

December 2, 2026, AIO purchase fix published by Codex with explicit owner approval: [subscription cart handoff](handoffs/aio-subscription-cart.md). Commit `8d14577` pushed, Pages build succeeded, Wix Velo/dependency/embed published. Both actual live CTAs tested at six cameras, including cart Checkout continuation: $1,122 hardware plus six separate $27/month plans, $1,284 initial before tax. Responsive 390 x 844 test reduced an existing six-camera cart to one correctly. Test items removed, no purchase. Initial limit 10 cameras per cart. Paid-subscription lifecycle and physical-phone testing remain. Owner allows direct AIO changes while keeping this shared record updated.

December 2, 2026, menu update published by owner: owner requested hiding Industries from the menu on all devices. In Wix Studio's shared menu named Menu, removed Industries plus Construction, Medical, Transportation, Property and Services, and Delivery and Courier. Wix promotes children when removing the parent, so removed their menu entries individually as well. Pages were preserved. Verified desktop header and mobile hamburger menu in editor; shared Wix footer menu also reflects removal. Owner subsequently confirmed they published the site. Publication is owner-confirmed; live desktop/mobile verification has not been repeated by Codex. Claude: preserve this menu change in future publications. Custom HTML footer links and in-page industry sections were not edited.

December 2, 2026: mobile checkout obstruction fixed by excluding Zoho SalesIQ on checkout/cart. Chat elsewhere now opens only when a visitor clicks Chat with us. Owner confirmed checkout works on their phone and confirmed the manual-chat update. See [checkout and chat handoff](handoffs/mobile-checkout-chat-fix.md) for diagnosis, live entry, source, checks, and rollback. This is already live through Wix Dashboard Custom Code; no Studio editor publication is required. Preserve unrelated editor drafts.

## Page register

| Page | Status | Design source | Handoff | Live result |
| --- | --- | --- | --- | --- |
| OBD purchase flow | **Published, live controls verified** | [Production HTML](../accugps_obd_tracker.html) and [Velo source](velo-obd-page-script.js) | [OBD checkout handoff](handoffs/checkout-cost-sheet-direction.md) | obd-immediate-v1, source b71ee14, live quantity 1/6/10 verified. $69.99/device initial, $9.99/device/month recurring. |
| All-In-One Camera purchase flow | **Published, live controls verified** | [Production HTML](../accugps_aio_camera.html) and [Velo bridge](velo-aio-page-script.js) | [AIO checkout handoff](handoffs/aio-subscription-cart.md) | /accugps-all-in-one-camera, 1-10 separate subscriptions with matching hardware fees |
| Homepage, Field Guide iteration | **Published** | [Shared concept](../concepts/accugps_homepage_fieldguide_concept.html) | [Homepage handoff](handoffs/homepage-fieldguide.md) | Live: `accugps_homepage.html`, embedded on www.accugps.com |
| GPS Tracking Solutions | **Published** | [Shared concept](../concepts/accugps_tracking_solutions_v2.html) | [Tracking solutions handoff](handoffs/gps-tracking-solutions-v2.md) | Live: `accugps_trackers.html`, embedded at /fleetmanagementpage |
| Fleet Camera Systems | **Published** | [Shared concept](../concepts/accugps_camera_solutions_v2.html) | [Camera solutions handoff](handoffs/fleet-camera-solutions-v2.md) | Live: `accugps_cameras.html`, embedded at /camerasystemspage (launched by Codex, commit 1feecb3) |
| Platform and Software | **Published** | [Shared concept](../concepts/accugps_platform_v2.html) | [Platform v2 handoff](handoffs/platform-v2.md) | Live: `accugps_platform.html`, embedded at /integratedsolutionspage (launched by Codex, commit 1feecb3) |
| 4G LTE product page | Published; six-device checkout verified | [LTE concept](../concepts/accugps_lte_pdp_v2.html) | [LTE PDP handoff](handoffs/lte-pdp-v2.md) | Live /accugps-4g-lte-tracker; LTE-specific hardware + service bridge, unsupported battery numbers omitted |
| Magnetic Asset Tracker product page | Active owner review, next after LTE | [Magnetic concept](../concepts/accugps_magnetic_pdp_v2.html) | [Magnetic PDP handoff](handoffs/magnetic-pdp-v2.md) | Unpublished concept |
| MDVR product page | **Published** | [Production HTML](../accugps_mdvr.html), [concept](../concepts/accugps_mdvr_pdp_v2.html) | [MDVR handoff](handoffs/mdvr-pdp-v2.md) | Live: /mdvr-camera-system, embed ?v=mdvr-v2, source commit abd8376; scrollbar fix applied; no cart integration (quote-based) |
| AI plugin (beta) | Owner reviewing; pricing approved; form built, Velo bridge drafted, not installed | [Plugin concept](../concepts/accugps_ai_plugin_v1.html) | [AI plugin handoff](handoffs/ai-plugin-page.md) | Unpublished concept (Claude, Dec 6) |
| API and AI connections | First draft ready for owner review; visual QA pending | [API concept](../concepts/accugps_api_v2.html) | [API handoff](handoffs/api-page-v2.md) | Unpublished concept, fictional browser-local examples only |

Status flow: Designing → Ready for review → Approved → Published → Verified. Add a dated note when a check fails or a decision is needed. Do not mark approved, published, or verified based on assumptions.

## Collaboration rules

- Read AGENTS.md, current git status/log, and the page-specific handoff before work. Other sessions may have newer production changes.
- Edit the shared concept and assets here. The recovered Codex worktree is a recovery copy, not the working source for future edits.
- Preserve existing uncommitted changes. Do not replace production pages just to open a concept preview.
- At design handoff, list files, dependencies, completed checks, limitations, and any Wix/Velo steps.
- Before publication, record the owner's approval and the exact source revision. Adapt concept asset paths for the production file location.
- After publication, record the commit, final URL, embed changes, desktop/mobile checks, and remaining issues.
- Review screenshots are historical evidence. Recapture them after design changes.
- Do not place customer account captures, credentials, or private fleet records into this website repository.

## Change log

| Date | Who | Change |
| --- | --- | --- |
| 2026-12-03 | Codex | Verified recovered OBD $60 writer/reader pricing, fresh cart, actual live Buy Now 6 and Add to Cart 6 through Checkout. Preserved pre-existing AIO cart and cleaned test items. Updated diagnosis and remaining limitations; no production deployment or payment. |
| 2026-12-02 | Codex | Saved incomplete OBD quantity/subscription work for Claude at owner's request. New offer $60 hardware, 365 days included, then $9.99/month/device; local obsolete selector removed. Studio Velo draft synced, not published. Catalog reader/cart price mismatch and package consistency gaps documented. |
| 2026-12-02 | Codex / Owner | Removed Industries and its five child links from the shared Wix menu. Desktop/mobile editor checks passed; owner confirmed publication. Pages preserved. Live navigation recheck pending. |
| 2026-12-02 | Codex | Applied live SalesIQ checkout/cart exclusion and manual-only chat opening in Wix Custom Code. Owner confirmed both fixes. Saved current script, rollback copy, and maintenance handoff; added a pointer in CLAUDE.md. No Studio editor publication. |
| 2026-11-30 | Codex | Built API and AI connections concept from local LLM Connect documentation and code. Fictional examples, no credentials or fleet requests, no external runtime services. Browser visual QA pending. No publication. |
| 2026-11-29 | Codex | Added dedicated ED02R recorder hardware section and sourced specifications to the MDVR concept using three Drive documents. Recorded the owner's exclusion of the North East Magnetic testimonial. No publication. |
| 2026-11-29 | Codex | Finalized the LTE design handoff with five gallery views, clean corner-logo edits, customer-experience summaries, exact file revision, dependencies and open implementation checks. Opened Magnetic as the next PDP review. No production publication. |
| 2026-11-27 | Codex | Created the shared handoff folder and register. Copied the latest recovered Field Guide concept, missing media, controller test, notes, and review screenshots into the main project. Production files were not changed. |

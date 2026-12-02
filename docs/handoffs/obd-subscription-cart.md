# OBD quantity and subscription checkout handoff

Updated December 2, 2026 by Codex, at the owner's request to save progress for Claude before the usage limit. **Incomplete, do not report this OBD change as live.**

## Claude update, December 2, 2026: price blocker diagnosed, needs dashboard access

Picked up this handoff. Confirmed via a controlled test that the writer/reader price discrepancy is **not propagation lag** — it is a stuck reader index for this specific product, and the fix needs the Wix dashboard, not another API call.

Test performed: PATCHed the OBD product's `ribbon` field (added a trailing space, a trivial harmless change) through `stores/v1/products/{id}`. The writer response confirmed a brand-new `lastUpdated` (`2026-12-02T21:02:53.416Z`). Queried `stores-reader/v1/products/query` 5 seconds later: the reader still returned the entire product frozen on its **November 16, 18:41 UTC** snapshot, not just the stale $145 price but the old "Annual Renewal... $12.99/month" description text too. Reverted the ribbon immediately after. This rules out lag: a fresh write with a new timestamp still did not reach the reader.

Conclusion: this product's reader-index entry stopped picking up API writes after the Nov 16 change (which likely went through a dashboard save at the time, a different write path than the API calls made since). The Dec 2 API-only updates (writer PATCH, bulk update) correctly changed the writer-side record but never reached the storefront reader or Cart V2 pricing.

**Recommended fix, needs browser/dashboard access this CLI session doesn't have:** open the OBD product in Wix Business Manager (Catalog, Products, "AccuGPS OBD II Smart Tracker"), and manually re-save it there (re-enter the $60 price, Save). A dashboard save appears to use the write path the reader index actually responds to. After that save, re-run the writer/reader price check below to confirm before touching anything else.

Verification snippet (ExecuteWixAPI, siteId `f8e6175e-0b92-425d-b6dd-0d94d0c1fa09`): query `stores/v1/products/query` and `stores-reader/v1/products/query` with `{query:{paging:{limit:100}}}` (note: Catalog V1's filter param takes a stringified-JSON filter, not an object — a plain object filter 400s with "Unexpected value for StringValue"; easiest is no filter plus `.find(p => p.id === productId)` client-side), find product `d473bb1f-ab95-0657-082f-f0226f7b3fe5` in both result sets, and compare `priceData.price` and `lastUpdated`. Do not consider this resolved until both sides show $60 and a fresh cart (`POST ecom/v2/carts`, real catalog reference, delete after) also resolves $60.

**Also flag before building the native-cart consistency fix (remaining step 3):** OBD's Add to Cart uses the identical architecture as AIO's (real Wix Stores cart + separate plan lines), so it has the same unresolved "View Bag exposes incomplete checkout" exposure the owner is currently discussing with Codex for AIO. Resolve that architecture question once, for both products, rather than building a one-off for OBD that likely gets redone.

No code, Velo, or handoff changes beyond this note. No commit/push.

## Owner's latest requirements

- Both Buy Now and Add to Cart must include hardware and automatic service enrollment, with quantity scaling, like the completed AIO flow.
- Latest approved OBD pricing: **$60 hardware per device today; first 365 days of service included; then $9.99/month per device.** This supersedes the old $145 hardware and annual/monthly renewal choices.
- Separate subscription per device, following the AIO direction.
- Remove the annual/monthly renewal selector in the owner's screenshot, plus the obsolete separate renewal signup. These are removed in the local HTML already.
- Update this shared handoff so Claude can continue. Owner confirmed AIO works on desktop and mobile. Do not change AIO while finishing OBD.

## Exact state at handoff

1. Local production source `accugps_obd_tracker.html` is updated, **not committed or pushed**. The obsolete selector, old $145/$12.99 prices, and separate renewal signup box are removed. One $60 / first-year-included / $9.99 monthly offer remains. Quantity supports 1-10. Both CTAs wait for the matching `obd-plans-v1` Velo handshake. Quantity totals show $60 times N today and $9.99 times N monthly after 365 days.
2. Canonical Velo draft is `docs/velo-obd-page-script.js`. It is copied into Wix IDE **`src/pages/OBD PDP.ldaho.js`**, saved and explicitly **synced to Studio**. Wix IDE diagnostics showed **0 errors, 0 warnings** after fixing an inferred array type issue. Studio's read-only page code shows the new OBD header. **Wix Publish has NOT been clicked for OBD.** The local script formats plan IDs over more lines than the editor; behavior and IDs match.
3. The OBD iframe is selected in Studio, `#html1`. **Its website address is still the old unversioned GitHub Pages URL.** Change it to `https://vkulkarni-accudigital.github.io/accugps-website/accugps_obd_tracker.html?v=obd-plans-v1` only when the new HTML is deployed and checkout pricing is resolved. No embed URL edit has been made yet.
4. Ten PRIVATE OBD renewal plans were created in Wix. IDs and variant IDs are saved in `docs/handoffs/obd-package-plans.json` and the Velo allowlist. Each is $9.99/month, starts on purchase, 365-day free trial, no additional fees, cancellation allowed. Names `AccuGPS OBD Tracker 1` through `10`, slugs `accugps-obd-package-unit-1` through `-10`. Purchase limit is **PER_MEMBER_LIFETIME, maxCount 1** for each slot. See limitations below.
5. The OBD Stores product was updated through the writer API to $60. Its hardware/service info and FAQ were updated to match. **BLOCKER: the storefront reader and actual new Cart V2 carts STILL resolve $145.** Do not enable a flow that charges $145 while advertising $60. See evidence below.
6. All disposable API-created test carts were deleted, including `6d49fcbe-ea8c-4139-a947-4acd9d7f1cb6` and `f1681b87-f6a5-4be0-8797-9a42152436dd`, and the final fresh price-probe cart. No paid order, payment, subscription purchase, or personal checkout details were submitted.
7. `node docs/handoffs/obd-subscription-cart.check.cjs` passes after the final local source change. This is a mocked SDK/controller check, **not live browser checkout verification**.

## First issue Claude must resolve: writer/reader price discrepancy

Site ID: `f8e6175e-0b92-425d-b6dd-0d94d0c1fa09`.

OBD product: `d473bb1f-ab95-0657-082f-f0226f7b3fe5`, SKU `GPS-01-001`.

Observed through Wix MCP on December 2:

- `POST https://www.wixapis.com/stores/v1/products/query`, body `{query:{limit:100},includeVariants:true}`, returns product priceData **60**, default variant priceData **60**, lastUpdated `2026-12-02T20:50:56.365Z`.
- Official storefront reader endpoint `POST https://www.wixapis.com/stores-reader/v1/products/query`, same body, returns priceData **145**, default variant priceData **145**, lastUpdated `2026-11-16T18:41:23.416Z`.
- A fresh `POST https://www.wixapis.com/ecom/v2/carts` with the real Stores catalog reference and quantity 6 returns unit price **145**, total **870**. It also correctly resolves the renewal plan at $9.99, 365-day trial, no fees. The cart is deleted after the probe.
- Both Bulk Update Product Property (`POST /stores/v1/bulk/products/update`, `{ids:[productId],set:{price:60}}`) and Update Product (`PATCH /stores/v1/products/{productId}`, `{product:{id,priceData:{price:60},additionalInfoSections:[preserved sections with corrected pricing]}}`) succeeded on the writer side. Do not repeat these blindly. Determine why storefront reader is stale, possibly through actual Wix product dashboard/save or correct environment/version handling. A need to publish or a catalog propagation cause is **unconfirmed**.
- Product has `manageVariants:false`, `productOptions:[]`, one default variant `00000000-0000-0000-0000-000000000000`, untracked in-stock inventory. There is no observed variant-price override explaining the discrepancy.
- Bridge intentionally validates the hardware unit price is 60 and blocks navigation otherwise. Do not remove this check to hide the mismatch.

Official product docs: https://dev.wix.com/docs/api-reference/business-solutions/stores/catalog-v1/catalog/update-product and https://dev.wix.com/docs/api-reference/business-solutions/stores/catalog-v1/catalog/query-products . The correct docs path is **catalog**, not products; fuzzy spec lookup for a wrong path can return unrelated Suppliers Hub methods. Match the exact docs URL and endpoint.

## Architecture and verified billing wrinkle

An AIO-style pricing plan with a hardware FIRST_PAYMENT fee and a 365-day trial defers **the hardware fee too**. A native test checkout visibly showed Pay Now $0 and $69.99 after the trial. This would violate the requirement to collect hardware today.

The draft therefore uses one Stores hardware line at quantity N, plus N separate renewal-only plan lines at quantity 1. For six devices the intended checkout is **$360 hardware today before tax/shipping; $0 service for 365 days; then six independent $9.99/month subscriptions, $59.94/month combined**.

The first new plan initially included the hardware fee. It was corrected to no fees after that test. All ten current plans are renewal-only. Old annual $145 and monthly $12.99 renewal plans were left unchanged, and no existing customer subscriptions were touched.

Stores app ID: `215238eb-22a5-4c36-9e7b-e7c08025e04e`.

Pricing Plans app ID: `1522827f-c56c-a5c9-2ac9-00f9e6ae12d3`.

Legacy plans detected and rejected by the draft if already in the active cart:

- Annual: `bcb5da1b-712e-4f11-a0fe-3ce0259d8d98`
- Monthly: `7eb688d0-41c5-40e3-9f9c-de4089744ea9`

## Draft behavior and limitations

- Buy Now creates a dedicated Cart V2 cart containing only the selected OBD hardware and renewal plans, validates it, gets checkout URL, then navigates. Regular visitor cart stays separate.
- Add to Cart treats selected quantity as the desired total OBD quantity. It adds missing OBD plan slots, sets existing OBD hardware quantity, removes surplus OBD slots, preserves unrelated AIO/other items, validates, refreshes and navigates to the cart page.
- Failed price/trial/count checks prevent navigation. Shared lock prevents repeated concurrent requests. Product and plan IDs come only from the Velo allowlist. Browser messages cannot choose price/product/plan.
- Actual SDK `cartV2.createCart()` returns Cart directly, with `_id`, not `{cart}`. CurrentCart V2 methods return `{cart}`. Installed dependency `@wix/ecom` 1.0.2717 already exists from AIO.
- Validation checks hardware unit price 60, hardware quantity N, N separate monthly plan lines, each qty 1 at 9.99, trial exactly DAY/365, no additional fees.
- **Native-cart coupling is not enforced server-side.** A buyer can later remove hardware or a renewal line, or change hardware quantity, independently in Wix's native cart. The draft validates only before leaving the product page. Solve or explicitly scope this before claiming the flow guarantees matching hardware/subscriptions throughout checkout.
- **Repeat-customer limitation:** Wix free trials are once per customer/plan. Lifetime maxCount 1 prevents a reused unit slot silently charging service immediately, but the draft always selects slots starting at 1. A customer buying another batch later may be unable to reuse those slots. Slot selection based on eligibility or a different renewal architecture is needed for repeat purchases; not implemented or tested. Do not remove the limit without proving the included year remains honored after login.
- Native checkout rendering with mixed hardware and trial plans has not been verified for the final corrected $60 flow. No post-payment independent-subscription lifecycle test has occurred. Owner must perform any real payment test.
- No live desktop/mobile button tests yet for OBD. AIO owner-confirmed desktop/mobile success does not establish OBD success.

## Remaining steps, in order

1. Read AGENTS.md, this handoff, current git status/log. Preserve unrelated dirty files and AIO work.
2. Resolve the $60 writer versus $145 storefront reader/cart discrepancy. Confirm a fresh actual cart resolves $60 before continuing.
3. Address native-cart quantity/removal consistency and repeat-purchase trial eligibility, or discuss concrete remaining limits with the owner. These are material, not cosmetic.
4. Rerun the local controller checks and appropriate additional checks after code changes. Check Wix IDE Problems after pasting source.
5. Commit/push only relevant OBD HTML, Velo, plan config, checks, and handoff changes. GitHub main at handoff is `4448e29`. There is **no OBD commit/push yet**. Most workspace untracked assets and AGENTS/other edits predate this task. Do not add everything.
6. Wait for GitHub Pages deployment, update #html1 URL with the matching version query, sync final Velo and publish Wix when authorized. Owner explicitly allowed AIO publication and asked OBD next; do not claim an explicit OBD-specific publishing approval that was not separately given. Clarify only if a publishing approval boundary requires it.
7. Test the actual live OBD page https://www.accugps.com/accugpsobdproductpage : both buttons quantity 6, cart Checkout continuation, first-year and recurring terms, quantities 1/10, retries, increase/decrease, unrelated items. Test responsive/mobile and native cart edits. No payment.
8. Remove only disposable test items, record exact deployment commit, embed version and observed totals here and in the shared register. Tell the owner when it is actually live and ready to review.

## Browser continuation

In-app browser Studio is already on OBD PDP with #html1 selected. Wix IDE outer tab and direct workspace tab were marked for handoff. OBD file is saved and synced, zero Problems. Studio embed still shows old $145 selector because Pages and embed are not deployed. Temporary workspace URLs include session authorization; **do not copy those URLs into docs or the repository**. Use the existing UI tabs or reopen Code in Wix IDE normally.

## Source and checks

- Production HTML: `accugps_obd_tracker.html`
- Canonical Velo draft: `docs/velo-obd-page-script.js`
- New plan IDs/config: `docs/handoffs/obd-package-plans.json`
- Controller checks: `docs/handoffs/obd-subscription-cart.check.cjs`
- Prior deployed Velo backup: `docs/handoffs/obd-velo-before-package.js`

Local checks passed: both actions at 1/6/10; exact hardware and renewal counts; wrong/missing included-year rejection; cart quantity reduction; unrelated AIO preservation; retries and failures; removal of old selector/prices; inline JS syntax. These mocks do not prove catalog resolution, login eligibility, native cart invariants, or real subscription activation.

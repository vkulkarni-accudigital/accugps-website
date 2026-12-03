# OBD quantity and subscription checkout handoff

**LIVE UPDATE, December 3, Codex:** `obd-immediate-v1` is published and actual live Buy Now quantities 1/6/10 show $69.99/$419.94/$699.90 initial. Add to Cart 6, native cart removal/checkout, and responsive Add to Cart 1/10 passed. All original AIO cart items preserved; OBD test lines removed. Read the top of `docs/handoffs/checkout-cost-sheet-direction.md` for the complete evidence and remaining owner paid-lifecycle/fulfillment checks. All standby, documentation-only and not-published notes below are historical.

## CURRENT DIRECTION: no included year, read this first

December 3, owner supplied the Product Checkout Cost Sheet and confirmed the shift: **OBD $60 hardware + $9.99 first month at checkout ($69.99/device), then $9.99/month/device. No free first year.** AIO stays as-is; owner clarified $187 hardware is the code-based promotional price. Read **`docs/handoffs/checkout-cost-sheet-direction.md`** for Claude's next steps and acceptance checks. It supersedes the trial allocator, separate hardware/service guard, and all included-year requirements below. New direction is documentation only so far, not implemented. Do not publish the unfinished OBDPackageValidation scaffold.

Updated December 3, 2026 by Codex. **Price blocker cleared; both live CTAs verified at six devices.** Native-cart item consistency and returning-customer trial eligibility remain separate open issues. The December 2 notes below are historical and are superseded by this current status.

## December 3: storefront price and actual live buttons verified

### Standby instruction, December 3

Owner said: "Go ahead, I have agreed, name it and be on standby. I will let you know when to start." The legal notice had already been accepted by the owner in Studio; Codex observed the naming dialog, entered **OBDPackageValidation**, and clicked **Add & Edit Code**. Creation confirmed by Studio opening `OBDPackageValidation-config.js`.

**Stop here until the owner resumes.** Only the named scaffold was created. No draft logic was installed and nothing was published. The generated config currently throws `getConfig was not implemented`; complete both generated files before any future Wix publication. Do not publish the scaffold as-is. The earlier legal-approval-pending text below is historical and superseded by this instruction and observed UI state.

### Later December 3: cart guard and repeat-customer fix drafted, legal approval pending

Owner requested resolving both remaining issues. **The fix is not deployed.** In Studio, Backend & Public > Service Plugins > eCommerce Validation > Start Now, Wix presents a legal notice before creating the integration: connecting agrees to Wix.com Terms of Use and acknowledges Wix is not responsible for liability resulting from use. Codex requested action-time approval. Owner replied **"Is there any vulnerabilities here?"**, which is a question, **not approval**. Do not accept the notice without the owner's explicit answer. Studio tab is preserved at this notice. No integration has been installed, no existing Velo replaced, and no publication performed for this change.

Prepared files, all deployment drafts:

- `docs/obd-checkout-guard.js`: Velo validation handler. Matches hardware to separate service plans, rejects missing hardware/plans, quantity differences, duplicates and quantities outside 1-10. Reads approved private plan registry for newly allocated slots. Returns an ERROR violation on validation/catalog failure rather than silently allowing an incomplete package.
- `docs/obd-checkout-guard-config.js`: `validateInCart: true`. Server plugin must also block native Checkout, not only watch cart-page controls.
- `docs/obd-renewal-selection.js`: pure unused-slot selection, excludes every previous member order, including canceled/ended orders.
- `docs/obd-renewal-pool.js`: draft backend `obdRenewalPool.js`, scans approved private plan definitions, reads only the current member's orders without elevation, and creates additional fixed-price private slots only when needed. Repeated calls reuse eligible slots. Per-member lifetime limit 1 remains, preserving Wix's protection against reuse. Creation uses deterministic idempotency keys and no customer identifiers in plan metadata. Requires `@wix/pricing-plans`, `@wix/essentials`, and Node crypto support to be installed/compiled in Wix IDE before use.
- `docs/obd-renewals.web.js`: SiteMember-only web method. Accepts quantity only, never arbitrary product/plan/pricing/member input. Returns plan IDs/variant IDs, not purchase history or personal data.
- `docs/velo-obd-page-v2-draft.js`: page bridge integration draft using backend-selected eligible slots. Prompts unsigned visitors to log in and asks them to click the purchase button again to confirm quantity after login. Existing checkout already requires membership, but this moves login earlier. Needs matching HTML `obd-plans-v2` handshake, which is NOT changed in production. Reconcile native cart after login so used slots get replaced with unused slots.

Local tests passed: `node docs/handoffs/obd-checkout-guard.check.cjs`, `node docs/handoffs/obd-renewal-selection.check.cjs`, and `node docs/handoffs/obd-renewal-pool.check.cjs`. They cover edited quantities/removals, duplicates, failure blocking, unrelated AIO preservation, first/repeat/third purchase selection, history pagination, refill and repeated-call reuse. These are mocked code checks. **Wix IDE compile, actual SDK shapes, actual service-plugin enforcement, authenticated checkout, concurrency across real backend instances, mobile and paid lifecycle still require verification.** Do not claim a security audit or complete fix based on these mocks.

Security/availability review before launch:

- Keep allocation member-only, server-owned pricing, maximum 10 requested trackers, bounded scans, and history failure blocking. Do not expose elevated plan creation or another member's order history through a public generic endpoint.
- The plan registry lookup is an external dependency of this validator. On failure, draft returns ERROR for carts with plan lines, potentially blocking valid AIO or other plan purchases temporarily. Review/cache narrowly without allowing an incomplete OBD package through.
- Test concurrent/repeated allocations and site plan limits. Deterministic idempotency reduces duplicates but is not a substitute for live concurrency verification and abuse/resource-limit testing.
- Verify Wix supplies canonical catalog references, quantity and plan IDs to the validation handler for both Cart V2 and native checkout, and that errors block actual Place Order after login.
- Guard must be deployed with dynamic slot registry before enabling V2 page allocation. Never launch only the allocator/page while the guard recognizes only the original ten IDs.

Rejected alternative: a PRIVATE no-trial $9.99 monthly plan with CUSTOM startDate 365 days ahead still charged its first month now in native checkout ($60 + $9.99 + $10 delivery). It does NOT preserve the approved initial price. Test cart `c8313f6a-dbd6-4fec-8aa3-9ae5ffa4f966` was deleted. Unwired PRIVATE test plan remains `cad2b77d-0eab-4b0f-a9bd-8f1a959f2550`, variant `1a52c7f0-2d11-4f5a-99f0-094e678ba306`, slug `accugps-obd-scheduled-renewal-test`; do not add it to production allowlists. No payment/order was made.

The owner asked Codex to investigate Claude's reader-price blocker. On the first read today, both writer and storefront reader returned **$60** with the same product `lastUpdated`: **2026-12-02T22:08:32.227Z**. No catalog mutation, visibility toggle, replacement product, or code deployment was needed in this session. The exact cause and timing of recovery are unproven. The earlier conclusion that the index was permanently stuck and only Wix Support could fix it was too strong; a short delayed read did not rule out eventual propagation.

### Catalog and fresh cart check

- Queried both `/stores/v1/products/query` and `/stores-reader/v1/products/query`, using `{query:{paging:{limit:100}},includeVariants:true}` and matching the exact OBD product ID in memory. Both agree on $60.
- Created a fresh disposable Cart V2 cart with hardware quantity 6 and the first six renewal-only plan slots. Hardware resolved to $60/unit, $360 total. All six plans resolved to $9.99/month, quantity 1 each, 365-day trial, no additional fees.
- Opened its native checkout and observed **Pay Now $360.00**, **After free trial $59.94**, and six distinct 365-day plan trial labels. Wix's generic Total/Subtotal shows $419.94, combining hardware and future recurring amounts; Pay Now is the actual initial amount shown before address/tax calculation.

### Actual Buy Now check

- Live page `https://www.accugps.com/accugpsobdproductpage` already renders the $60 offer, $9.99 renewal, removed selector, and connected/enabled CTAs. The prior not-published status is stale. This session did not publish anything or independently establish who completed publication.
- Selected quantity 6 with the real page controls and clicked Buy Now. It navigated directly to a dedicated checkout showing six hardware units, $360 hardware, six separate monthly plans with 365-day trials, **Pay Now $360.00**, **After free trial $59.94**.
- The regular cart was preserved. It contained three pre-existing AIO plans, $642 initial combined, which were not removed or changed.

### Actual Add to Cart and Checkout continuation check

- Returned to the OBD page, selected 6 and clicked Add to Cart. It navigated to the native cart with hardware quantity 6 at $360 and six distinct $9.99/month OBD plans with 365-day trials.
- All three pre-existing AIO plans remained present. Clicked the real Cart Checkout link. Native checkout retained all six OBD plans and six hardware units at the correct price. Mixed-cart Pay Now was **$1,002.00**, exactly $642 existing AIO plus $360 OBD; the OBD deferred portion was **$59.94**.
- No login, customer details, payment, order submission, or paid subscription activation was performed. This verification is for the anonymous desktop browser before login. Physical-phone verification, post-login repeat eligibility, paid lifecycle, and arbitrary native-cart edits are not established by these checks.

### Cleanup and remaining work

- Removed only the seven OBD test lines from the regular cart through its UI. Confirmed the original three AIO items and $642 total remained.
- Deleted the two dedicated test carts through Cart V2: API probe `38f58423-5bef-431a-bfcb-cf7e277d896b` and actual Buy Now `19b728a2-b47c-4b16-8d3d-75e1aff33d4e`. Both deletions succeeded. Did not delete the regular mixed visitor cart.
- Closed temporary test tabs. No production code/catalog changes or Wix publication in this session. Git already contains OBD source commits `9d8641e` and `493e77a`, contradicting the old no-commit notes below.
- **Stop investigating the old $145 mismatch unless it recurs.** Preserve the $60 guard. Remaining engineering work is the documented native-cart ability to change/remove hardware independently of renewal slots and the once-per-member plan/trial eligibility for later purchases. Coordinate these with the separate AIO/cart architecture work. This session establishes price recovery and the ordinary six-device CTA paths, not a complete resolution of every cart invariant.

## Claude update, December 2, 2026: price blocker diagnosed, needs dashboard access

Picked up this handoff. Confirmed via a controlled test that the writer/reader price discrepancy is **not propagation lag** — it is a stuck reader index for this specific product, and the fix needs the Wix dashboard, not another API call.

Test performed: PATCHed the OBD product's `ribbon` field (added a trailing space, a trivial harmless change) through `stores/v1/products/{id}`. The writer response confirmed a brand-new `lastUpdated` (`2026-12-02T21:02:53.416Z`). Queried `stores-reader/v1/products/query` 5 seconds later: the reader still returned the entire product frozen on its **November 16, 18:41 UTC** snapshot, not just the stale $145 price but the old "Annual Renewal... $12.99/month" description text too. Reverted the ribbon immediately after. This rules out lag: a fresh write with a new timestamp still did not reach the reader.

Conclusion: this product's reader-index entry stopped picking up API writes after the Nov 16 change (which likely went through a dashboard save at the time, a different write path than the API calls made since). The Dec 2 API-only updates (writer PATCH, bulk update) correctly changed the writer-side record but never reached the storefront reader or Cart V2 pricing.

**Dashboard save attempted and failed, December 2, 2026:** Opened the OBD product in Wix Business Manager, confirmed price field shows $60, clicked Save. Toast confirmed "AccuGPS OBD II Smart Tracker was saved." Re-queried `stores-reader/v1/products/query` 10 seconds later: reader still returns $145, `lastUpdated` still `2026-11-16T18:41:23.416Z` unchanged. The dashboard save went through the same stuck write path and had no effect on the reader index.

**Visibility toggle attempted and failed, December 2, 2026:** Unchecked "Show in online store", saved (toast confirmed save), re-opened product, re-checked "Show in online store", saved again (toast confirmed save). Re-queried `stores-reader/v1/products/query`: reader still returns $145, `lastUpdated` still `2026-11-16T18:41:23.416Z` unchanged. The toggle approach also had no effect on the reader index.

**All three approaches exhausted. Only option remaining is a Wix Support ticket.**

Contact Wix Support with evidence:
- Product ID: `d473bb1f-ab95-0657-082f-f0226f7b3fe5`
- Site ID: `f8e6175e-0b92-425d-b6dd-0d94d0c1fa09`
- Writer endpoint (`stores/v1/products/query`) shows price $60, lastUpdated `2026-12-02T...`
- Reader endpoint (`stores-reader/v1/products/query`) stuck at price $145, lastUpdated `2026-11-16T18:41:23.416Z`
- Tried: multiple API PATCH/bulk-update writes, dashboard manual save (toast confirmed), visibility toggle off+save+on+save — reader unchanged after all three
- Cart created with real catalog reference also resolves $145 (confirmed earlier)
- Do not remove the $60 price guard from the Velo bridge while this is unresolved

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

# AIO Add to Cart, hardware plus recurring service

December 2, 2026. Owner requested AIO Add to Cart, then multiple cameras with a separate subscription for each camera. Owner also requires product-specific plans: AIO must not send buyers to OBD or the general plan catalog.

## Status

Multi-camera implementation prepared locally, not published. Native two-camera checkout and a 10-camera API cart were verified. Nine private AIO unit plans were created in Wix for camera slots 2 through 10. The existing public AIO plan is slot 1. Private plans do not appear in the general Plans & Pricing listing. Custom Velo bridge and matching iframe feedback pass local contract tests; Wix preview and live product-page integration remain pending.

The two anonymous API test carts were deleted after verification. No paid order or subscription was created. A local browser visual check was attempted, but the localhost server returned an empty/premature response. Do not report the new quantity summary as desktop/mobile visually verified. The JavaScript and iframe interaction checks passed locally.

Live failure confirmed: the Wix page still contains the November 30 debug bridge. Buy Now ignores quantity and opens one plan; Add to Cart adds hardware-only Stores items. GitHub Pages also serves the older HTML. Neither corrected source file has been deployed.

Wix IDE editing is accessible by opening its rendered workspace iframe as a direct tab. The Studio code panel itself remains read-only. The official `@wix/ecom` dependency is absent. Wix Package Manager is open with the exact package selected, version 1.0.2717, MIT. Installation is pending action-time confirmation because Wix documents installation as agreement to the module license. No Wix code was changed or published.

Additional native verification: six distinct AIO plans produced six $27/month items, six $187 hardware fees, and $1,284 initially before tax. This verifies the constructed package, not the live buttons. The anonymous test cart was deleted. No paid purchase occurred.

## Verified native flow

On the live Plans & Pricing page, adding AccuGPS All-In-One Camera produced:

- $27/month, auto-renews until canceled.
- $187 Camera Hardware, charged once.
- $214 initial total before any applicable tax.
- Checkout explicitly states $214 first payment, then $27 every month until canceled.
- Cart API confirms hardware additional fee `subscriptionCycles: 1` and recurring frequency MONTH, interval 1.
- Native plan cart quantity is fixed at one (`fixedQuantity: true`, available quantity 1). A test supplying two copies of the SAME plan failed with INSUFFICIENT_INVENTORY, requested 2, available 1. Increasing quantity alone does not work.
- Two DISTINCT AIO unit plan references work together. Live checkout showed two independent $27/month items, two $187 first-payment fees, a $428 first total, and separate recurring disclosures for both cameras. No purchase was completed, so creation/cancellation of actual paid subscriptions is not yet verified.
- A 10-camera API cart returned 10 distinct available AIO plan lines, $270/month total, $1,870 hardware total, and every hardware fee limited to one subscription cycle. Expected first total before tax is $2,140.

The current plan already has $187 hardware pricing. No coupon was added during verification. Do not stack a second hardware discount on that figure. Checkout requires login/sign-up; no personal details or payment were entered, and no purchase occurred. The temporary test package was removed from the visitor cart.

## Files and behavior

- `docs/velo-aio-page-script.js`: replaces hardware-only addProducts with `@wix/ecom` currentCartV2. Uses Wix's own plan reference and pricing variant, retrieved from the working native cart. Server-side catalog pricing and billing rules remain authoritative.
- `accugps_aio_camera.html`: accessible status messages, shared loading state, duplicate-tap suppression, 1-10 selector and scaled totals. Both buttons require the matching `aio-plans-v3` bridge handshake. Local/standalone previews disable purchases and link to the live AIO page, avoiding quantity loss. No general Pricing Plans fallback exists.
- `docs/handoffs/aio-subscription-cart.check.cjs`: exercises actual bridge and iframe code using controlled dependencies. Run `node docs/handoffs/aio-subscription-cart.check.cjs`.

Add to Cart fills missing AIO unit slots, refreshes Wix cart UI, then opens the cart page on desktop and mobile. Each slot is quantity 1 with its own $187 hardware fee and $27/month subscription. It does not jump to payment. The initial version avoids the mobile mini-cart positioning issue.

Selected quantity means the TOTAL number of AIO cameras, not an increment. Selecting 3 with 1 present adds 2 missing slots. Reducing the selector removes surplus AIO slots after selected plans are added successfully. Retries do not duplicate subscriptions. Existing non-AIO items, including OBD purchases, are preserved.

Existing hardware-only AIO items are replaced only after selected subscription packages are successfully added. Removal failures prevent checkout navigation. Quantities outside 1-10 are rejected visibly. Tracking failures do not prevent navigation. Buy Now creates a dedicated cart containing exactly the selected AIO unit plans, then opens its checkout through `cartV2.getCheckoutUrl`. The visitor's regular cart is preserved. Both CTAs support 1-10 cameras. No hardware-only fallback exists.

Ten cameras per cart is this implementation's explicit initial limit, not a universal Wix quantity limit. Each extra slot consumes a separate active Pricing Plan, so do not expand without reviewing the site's active-plan capacity. The nine private plans are reusable across customers, not created anew per order. Changes to AIO price/promotion/terms must be applied consistently across all 10 plans before publication. Do not change existing subscribers' contracted billing terms when changing future offers.

## Claude implementation and publication

1. Read and back up current AIO page code, `src/pages/AIO Camera PDP.tqls5.js`, before replacing its old debug bridge. Preserve unrelated drafts.
2. Add official `@wix/ecom` through Wix Package Manager after the pending license confirmation. New code imports `currentCartV2` and `cartV2`. No keys, elevation, or custom payment collection are needed. Do not substitute deprecated Stores addProducts.
3. Integrate `docs/velo-aio-page-script.js` on AIO Camera PDP, HTML component `#html1`.
4. Publish the updated HTML and Velo together after preview verification. Publishing only HTML leaves the old hardware-only handler active; publishing only Velo omits visible recovery/quantity feedback.
5. Test from empty cart and an existing cart on desktop and mobile: quantities 1, 2, 3 and 10, correct initial/recurring terms, repeated tap, 1-to-3 increase, individual removal with matching hardware-fee removal, existing hardware-only camera, an unrelated OBD item preserved, failed cart request and blocked analytics. Confirm a first-time visitor's no-cart response is handled correctly by the SDK. Confirm post-payment that N independent subscriptions are created and one can be canceled without canceling the others. Paid-purchase testing requires owner action.
6. Confirm Buy Now for quantities 1, 6 and 10, including six hardware fees and six independent recurring items for six cameras. Test both actions from the deployed HTML with the new bridge, not an API-created cart alone. Verify stale/missing bridge versions keep both CTAs disabled. Preserve SalesIQ manual-only and checkout/cart exclusion. No Studio publication was performed by Codex in this pass.
7. Check the native cart's generic gift icon, shipping address collection/fulfillment, and conversion reporting separately before broad rollout. Do not claim a completed paid-purchase test from an order-summary check.

Do not carry over private visitor/cart/checkout IDs into project documentation. The app, plan and pricing-variant IDs below are public catalog configuration, not credentials.

## Catalog reference

```json
{
  "appId": "1522827f-c56c-a5c9-2ac9-00f9e6ae12d3",
  "catalogItemId": "743ebe94-2ce8-422a-a8a5-25cde638540f",
  "options": {
    "type": "PLAN",
    "planOptions": {
      "membersOnly": false,
      "pricingVariantId": "c3f8a2d1-e54b-4a2c-b3f1-7e2d93a5c8b4"
    }
  }
}
```

The full allowlist of 10 unit-plan IDs and pricing-variant IDs is in `AIO_UNIT_PLANS` in `docs/velo-aio-page-script.js`. Slots 2-10 are named AccuGPS AIO Camera 2 through 10 and have slugs `accugps-aio-camera-unit-2` through `-10`. All nine were created PRIVATE on December 2, 2026. Their IDs must be retained for maintenance and rollback. To roll back configuration, hide/archive unused unit plans; never cancel paid customer subscriptions as part of a code rollback.

Re-read the native reference if the Pricing Plan or its pricing variants change. Do not reuse AIO's reference or billing terms for other products.

## Official references

- [Pricing Plans cart buttons](https://support.wix.com/en/article/pricing-plans-displaying-cart-and-checkout-buttons-on-your-plan). Live native behavior supersedes the older request article claiming plans cannot share a cart.
- [Current Cart V2 SDK add](https://dev.wix.com/docs/api-reference/business-solutions/e-commerce/purchase-flow/cart-v2/add-line-items-to-current-cart?apiView=SDK).
- [Current Cart V2 SDK read](https://dev.wix.com/docs/api-reference/business-solutions/e-commerce/purchase-flow/cart-v2/get-current-cart?apiView=SDK).
- [Refresh Wix cart UI](https://dev.wix.com/docs/velo/apis/wix-ecom-frontend/refresh-cart).

Old eCommerce Cart REST API removal is scheduled for February 1, 2027. New implementation uses Cart V2.

# Current checkout direction for Claude

Updated December 3, 2026. **Read this before any OBD implementation. It supersedes the included-year architecture and the unused-slot allocator drafts.**

## Implementation progress, December 3

- Owner authorized starting implementation: "You can do that till the usage ends right?"
- Created all ten fresh PRIVATE `accugps-obd-immediate-unit-1` through `-10` plans. Exact IDs and returned billing configuration are saved in `docs/handoffs/obd-immediate-plans.json`.
- Each plan has a $60 FIRST_PAYMENT fee, $9.99 monthly ON_PURCHASE, freeTrialDays 0, and purchaseLimits []. Old plans and subscribers were not changed. AIO was not changed.
- Disposable REST cart for slot 1 resolved $9.99 monthly plus a $60 hardware additionalFee with subscriptionCycles 1. Fixed quantity 1. No freeTrialPeriod. Test cart deleted successfully.
- Local `docs/velo-obd-page-script.js` and `accugps_obd_tracker.html` now implement matching **obd-immediate-v1**, immediate billing and quantity totals. Both buttons use full plans, with no separate hardware addition. Add to Cart validates replacement plans before removing legacy unpaid OBD hardware/trial slots, preserves unrelated products, then validates the final package. Legacy annual/monthly renewal items cause a visible request to remove them first.
- **These source changes are not deployed or published yet.** Native Stores listing copy is not changed yet. Throwing Studio scaffold still needs resolution before any publish. Continue with source tests, actual multi-device cart API checks, IDE scaffold and Velo deployment, matched GitHub Pages HTML, then live acceptance checks below.
- Existing notes below describing the old live production offer remain accurate until deployment. Do not mistake new private plan creation for a completed live migration.
- Updated controller checks passed for both buttons at 1/6/10, immediate billing validation, bad fee/trial refusal, legacy migration safety, cart decrease, AIO preservation, retries, failures and HTML script syntax: `node docs/handoffs/obd-subscription-cart.check.cjs`.
- Actual REST carts at six and ten resolved respectively $360/$600 hardware and $59.94/$99.90 monthly, initial $419.94/$699.90. All device lines fixed quantity 1, no trials. Both test carts deleted.
- Wix IDE `src/pages/OBD PDP.ldaho.js` now contains the new bridge (same logic and IDs, compact formatting). Replaced generated plugin defaults with neutral config `validateInCart:false` and handler `{violations:[]}`, saved copies in `docs/obd-validation-neutral-config.js` and `docs/obd-validation-neutral.js`. No runtime dependencies or throwing scaffold remain. IDE showed **No Problems, 0 errors/0 warnings**. Clicked Sync site, completion still pending at this note. Nothing published yet.

## Owner's latest decision

Source: [AccuGPS Product Checkout Cost Sheet](https://docs.google.com/spreadsheets/d/1vSGE0ok4xdMtjBJycYi50bSDB2HuF_6_0KKXXmj6L1A/edit), `Sheet1!A1:H5`, read December 3. Owner said this is the intended shift, then clarified: **AIO is $187 with the code, keep it as-is for now.** Do not change AIO's current pricing or promo behavior in response to the sheet's $220 hardware base.

| Product | Hardware | Included service | Monthly subscription | First checkout per device |
| --- | --- | --- | --- | --- |
| OBD | $60 once | None | $9.99, first month charged immediately | $69.99 |
| Other trackers: 4G, Magnetic, T234 4G | $60 proposed | None | $9.99, first month charged immediately | $69.99 proposed |
| AIO | Preserve current $187 promotional hardware result with code | None | $27, current behavior | Preserve existing flow; $214 for promotional hardware plus first month |
| MDVR | Undecided | Undecided | Undecided | Discuss after the tracker layers |

The sheet notes other trackers may get different hardware prices later. Do not guess those changes. Work on OBD first, owner previews, then move to the other trackers. MDVR remains out of scope.

## What happens next

Use the working AIO purchase pattern for OBD: **each device is one plan line, with a $60 one-time hardware fee attached and a $9.99 monthly subscription starting immediately**. The fee and subscription travel together when that line is removed. Keep separate subscriptions per device, rather than one fleet subscription.

Suggested configuration, grounded in the AIO pattern and APIs already tested:

- New OBD plans/variants: monthly $9.99, ON_PURCHASE, UNTIL_CANCELLED, **freeTrialDays 0**.
- Fixed $60 fee, FIRST_PAYMENT, one fee per device plan.
- One distinct plan slot per device, quantity 1 per line; retain initial 1-10 devices per cart.
- Repeat purchases must be allowed. Do not copy the old PER_MEMBER_LIFETIME maxCount 1 restriction, or another customer-wide limit that prevents later orders. Verify supported empty/unlimited purchase-limit configuration and actual repeat purchase eligibility.
- Both Buy Now and Add to Cart must use the complete device plans. Do not add a separate Stores hardware line as well, which would double charge hardware.
- Selected quantity means total OBD devices in the cart, as in the current AIO controls. Preserve unrelated items. Add missing slots, remove surplus slots, suppress duplicate requests, and fail visibly instead of falling back to hardware-only checkout.

For 6 OBD devices before applicable tax/shipping:

- Hardware: $360.
- First month's service: $59.94.
- **Due at checkout: $419.94.**
- **Following monthly payments: $59.94 combined**, six independent $9.99 subscriptions.

## Superseded work: do not deploy it

The old requirement was $60 hardware now, service included for 365 days, then $9.99/month. The cost sheet explicitly replaces that with immediate monthly billing and no included year. Therefore:

- Do not build/deploy the free-trial allocation workaround.
- Do not deploy `docs/obd-renewal-pool.js`, `docs/obd-renewal-selection.js`, `docs/obd-renewals.web.js`, or `docs/velo-obd-page-v2-draft.js` unchanged. They implement the superseded requirement.
- `docs/obd-checkout-guard.js` assumes separate Stores hardware and renewal-only plan lines. It is also inappropriate unchanged for the new per-device fee-attached plan structure.
- Existing paid customer subscriptions must retain their agreed terms. Prefer new no-trial OBD plan IDs, leaving the ten old included-year renewal plans and legacy annual/monthly plans intact. Do not cancel or migrate existing subscribers as part of this change.

## Studio scaffold warning

Owner accepted the Wix legal notice and asked Codex to name the plugin and stand by. Codex created **OBDPackageValidation** only. No implementation was installed or published. The generated `OBDPackageValidation-config.js` currently throws `getConfig was not implemented`.

**Before any Wix publication, remove the now-unneeded scaffold through the normal Studio workflow, or complete it safely with deliberate behavior appropriate to the new architecture. Do not publish the throwing scaffold.** There is no reason to activate the old separate-hardware validation design merely because the scaffold exists. Owner's permission to name the plugin was not an instruction to publish it.

## Current production and repository facts

- Current live OBD offer still includes 365 service days. The new no-included-year direction has **not** been implemented, configured, or published.
- OBD source: `accugps_obd_tracker.html`, `docs/velo-obd-page-script.js`.
- AIO reference: `accugps_aio_camera.html`, `docs/velo-aio-page-script.js`, `docs/handoffs/aio-subscription-cart.md`.
- History and old IDs: `docs/handoffs/obd-subscription-cart.md`, `docs/handoffs/obd-package-plans.json`.
- Live OBD: https://www.accugps.com/accugpsobdproductpage . Studio page file `src/pages/OBD PDP.ldaho.js`, HTML component `#html1`.
- Site ID: `f8e6175e-0b92-425d-b6dd-0d94d0c1fa09`. OBD Stores product ID: `d473bb1f-ab95-0657-082f-f0226f7b3fe5`.
- The old $60 writer / $145 reader blocker **cleared**. December 3 both APIs returned $60 and identical lastUpdated `2026-12-02T22:08:32.227Z`. Fresh carts and actual live Buy Now 6 and Add to Cart 6 through Checkout resolved hardware correctly. Stop repeating price updates unless it recurs.
- Git latest observed: `493e77a`, preceded by OBD `9d8641e` and AIO `4448e29`. Many unrelated dirty/untracked files exist. Read git status/log, preserve others' changes, stage only intended files.
- Shared handoff updates are saved in this common local workspace, not committed or pushed in this session.
- An unused PRIVATE experimental CUSTOM-start-date plan remains `cad2b77d-0eab-4b0f-a9bd-8f1a959f2550`, variant `1a52c7f0-2d11-4f5a-99f0-094e678ba306`. Not a production plan. Its test cart was deleted, no payment occurred. Do not use it as the new OBD template.

## Implementation and acceptance sequence

1. Read this document, AGENTS.md and current git state. Keep AIO pricing/code behavior unchanged.
2. Read current official Wix API docs and the working AIO bridge. Create fresh OBD no-trial per-device plans with $60 hardware fee and $9.99 immediate monthly service, repeat purchases allowed. Save every new plan/variant ID.
3. Adapt OBD HTML and Velo together with a new matching handshake/version. Remove ALL first-year-included/365-day/free-trial language from hero, benefits, quantity totals, specs, FAQs, schema/metadata and purchase feedback. Keep old annual/monthly selector removed. Check native Stores listing copy too, which still describes the included year.
4. Reconcile legacy hardware/renewal items safely. Do not silently keep an old renewal plus a new full-device package or double-charge hardware. Preserve unrelated AIO items and already-paid subscriptions.
5. Resolve the throwing plugin scaffold before publishing. Check Wix IDE Problems and required dependencies. Commit/push intended HTML/source/handoff, verify Pages deployment, sync/embed matching version and publish through the agreed Claude workflow.
6. Test actual live Buy Now and Add to Cart at 1/6/10, native Cart Checkout continuation, retries, increase/decrease, removal of one device, removal of all OBD devices, existing legacy cart and unrelated AIO preservation. Ensure hardware fee scales/removes with each subscription and no OBD plan selection shows AIO/legacy plans.
7. Verify repeat-customer eligibility after login and correct initial/recurring amounts. Do not claim paid subscription activation/cancellation verified without an owner-completed purchase. No paid transaction by the assistant.
8. Check desktop and mobile. Confirm fulfillment/shipping/tax behavior remains appropriate when hardware is represented by a plan fee. Remove only disposable test items, update shared handoff with commit, embed version, actual observed totals, and limits.

Owner's latest request in this turn was what to do next and to save this handoff for Claude before the usage limit. Codex made documentation changes only, with no further live implementation or publication.

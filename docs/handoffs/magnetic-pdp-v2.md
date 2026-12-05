## December 5: footer gap corrected with content-based sizing

The fixed 6400/8300/9700px fallback introduced a blank block before the native footer. Supersedes the fixed-height-only correction below.

- Source e13a167 deployed successfully via Pages workflow 47475774367. Embedded main reports its measured bottom through ResizeObserver, font-ready and parent handshake events.
- Wix Custom Code entry named AccuGPS Magnetic content height, Essential, Head, only Magnetic Asset Tracker. Source docs/magnetic-content-height.html. Validates exact origin, source window, path and finite bounded height; changes only the observed Magnetic section/iframe ancestor dimensions. No commerce, visitor data or network requests. This is a scoped DOM layout adapter, not a native Velo height setter. Recheck if Studio regenerates the component IDs.
- Studio #html7 version changed and published to ?v=magnetic-height-e13a167 so visitors receive the new child reporter immediately. Bridge remains magnetic-immediate-v1; no checkout changes.
- Live mobile 390px: collapsed main 8021.14px, iframe/section 8023px. All six FAQs open: main 8556.04px, iframe/section 8558px. Footer starts at section bottom within subpixel rounding, removing the blank block. Inner scrollY remains zero, overflow clip; outer scrolling reaches both contact and shared footer. Mobile screenshot shows dark CTA meeting mist footer with approximately 2px rounding buffer.
- Responsive override was confirmed working on native tab 56 at 390px. Later attempts targeted the selected Studio tab instead of the product tab, so 320/768/desktop acceptance of this new adapter is not claimed. Earlier fixed-height desktop checks remain historical. No physical-device testing. Temporary viewport override reset and extra QA tab closed.
- Rollback: disable only the named Custom Code entry. Generous Studio fixed heights remain as fallback, restoring the gap rather than clipping content.

## December 4: double-scroll correction published

Owner reported two vertical scrollbars after launch. Previous acceptance missed nested scrolling: it checked horizontal width but did not test wheel input over the embed. Root cause was unrestricted inner-document scrolling plus inherited fixed section heights too short for content (5700 desktop vs approximately 5767 collapsed / 6141 expanded).

Wix section13 updated and published: desktop 6400, tablet 8300, mobile 9700. Expanded content measured at widths 1440/1024/900/768/390/320; worst observed 9503px at 320, including all FAQs expanded. This replaces 5700/7400/8300 above. New `docs/pdp-v2/magnetic-iframe-scroll.js` makes embedded html/body overflow clip; standalone previews remain scrollable. Section anchors ask the existing Velo scrollTo handler to scroll the outer page. Image dialog positioning is anchored near the opener rather than centered thousands of pixels down the tall iframe. Spec-table horizontal overflow and image-dialog internal overflow remain intentional.

Source commit 5b4caca deployed through successful GitHub Pages workflow 47474985057. Live desktop at 1280px: iframe height 6400px, embedded root overflow clip, inner scrollY stayed zero while wheel input over product content moved the outer Wix page from 2941px to 4381px. All six FAQs expanded: main content 6130px, inside the 6400px iframe. Bottom contact section and shared footer reachable; image enlargement opens visibly near its opener and closes. One outer vertical scrollbar visible. Checkout code unchanged; controller checks pass.

Responsive limitation: pre-change content measurements above informed the published tablet/mobile heights. The post-deploy browser viewport override stopped applying, remaining 1280x720 despite requested narrow sizes, including a fresh tab. Do not claim post-deploy mobile wheel acceptance or real-device touch testing. Recheck mobile scrolling and section anchors on the next working responsive session. Fixed section heights include spare space when FAQs are collapsed.

Added a mandatory nested-scroll acceptance checklist to docs/design-publishing-handoff.md so future page launches explicitly test wheel input, expanded FAQs, bottom reachability and breakpoint heights.

# Magnetic Asset Tracker, December 4 implementation

Owner authorized the same quantity-scaling checkout as LTE and the better videos-folder images. This section supersedes historical review-only and included-year notes below.

- New offer: $60 hardware + $9.99/month/device, ON_PURCHASE, no free trial or included year. Each device is a separate subscription, online quantity 1-10.
- Ten fresh PRIVATE plans created, IDs and exact terms in `magnetic-immediate-plans.json`. Existing paid plans/subscribers untouched. No Magnetic plans existed in the 44-plan preflight.
- Actual API carts at 1/6/10: $60/$360/$600 hardware + $9.99/$59.94/$99.90 monthly, initial $69.99/$419.94/$699.90 before tax. Fixed quantity one per device plan. All disposable carts deleted. See `magnetic-cart-verification.json`.
- Production source `accugps_magnetic_tracker.html` now uses the approved technical review design, approximately five-year battery guidance, GlobalSoft and Leonard summaries, and five package views. No North East card.
- Image source `videos/AccuGPS-Magnetic-Product-Images.zip`. Existing clean hero retained. Four additional views have corner logos removed using built-in image_gen. Files and editing prompt in `assets/magnetic-pdp/manifest.json`. Original package untouched. Images remain labeled illustrations, mounting/scale contextual.
- Bridge `docs/velo-magnetic-page-script.js`, version `magnetic-immediate-v1`, HTML component #html7. Both buttons use Magnetic-only complete plans. Selected quantity sets total Magnetic devices, preserves other products and validates billing before navigation. Unit/controller checks pass for 1/6/10, reductions/retries/failures and billing/trial refusal.
- Studio duplicate of LTE created as Magnetic Asset Tracker, page ID ror9a. Intended URL https://www.accugps.com/accugps-magnetic-asset-tracker. Metadata updated, embed set to https://vkulkarni-accudigital.github.io/accugps-website/accugps_magnetic_tracker.html?v=magnetic-immediate-v1. Shared native header/footer retained, production HTML omits its own header/footer. Unfrozen menu preserved.
- LIVE: Source commit `2e7f39d` deployed successfully to GitHub Pages, Velo installed and synced, Studio published. Live page and matching `magnetic-immediate-v1` bridge verified. Actual Buy Now 6 opened checkout `a49dbc1d-38ea-4a92-a475-e4d915ff206d`, showing six $9.99 monthly plans plus six $60 hardware fees, $419.94 initial. Each plan explicitly states $69.99 first payment then $9.99/month until canceled.
- Actual Add to Cart 1 on desktop preserved three existing AIO plans, total $711.99. Mobile viewport 390x844 Add to Cart 6 increased Magnetic quantity from one to six, total $1,061.94 including the original $642 AIO baseline. Removed Magnetic Tracker 6, hardware and service disappeared together, total $991.95. Native Cart Checkout continued with five Magnetic plans and three AIO plans, total $991.95, checkout `bf84b2c7-f148-45ea-8b6b-022ed210d240`.
- Removed all five remaining Magnetic test items via native UI. Final cart: zero Magnetic items, original three AIO plans retained, $642.00. Restored desktop viewport. No customer data entered, no payment, no subscription activation/cancellation.
- Mobile product iframe clientWidth/scrollWidth both 375px, no horizontal overflow. Front-view selection and enlargement loaded the correct clean image; five gallery assets verified present. Desktop hero visually reviewed. Original hero restored before route verification. Shared header remains unfrozen. Inherited LTE section dimensions: 5700 desktop, 7400 tablet, 8300 mobile.
- Catalog V1 Magnetic hardware price updated to $60, main description and outdated Subscription Details billing copy updated; existing product name, slug and media preserved. Exact technical claims outside this change were not comprehensively audited.
- Native Product Page received the narrow Magnetic route guard, preserving existing LTE guard and other product code. Live `/product-page/accugps-magnetic-asset-tracker` verified redirects to `/accugps-magnetic-asset-tracker`. Saved snippet: `docs/velo-magnetic-native-route-guard.js`.
- Wix IDE nested iframe rejected clicks; opening its observed iframe URL directly restored normal editing. Synced code successfully. IDE already had one legacy Product Page selector type warning (#productPage1), then displayed 49 additional missing generated jsconfig/type-file references during sync, as observed in the preceding LTE work. Magnetic source had no listed problem and actual live bridge tests passed. These generated/legacy diagnostics are not claimed fixed.
- Remaining owner validation: logged-in returning-buyer purchase, paid subscription lifecycle, shipping/fulfillment and post-login taxes. Anonymous checks cannot establish these. No new trial or lifetime purchase limit is configured.

# Magnetic Asset Tracker product page review

November 29, 2026. Next active PDP review, following the LTE handoff. Unpublished concept.

- Source: `concepts/accugps_magnetic_pdp_v2.html`
- Preview: <http://127.0.0.1:8767/concepts/accugps_magnetic_pdp_v2.html>
- Authoring source: `docs/pdp-v2/build.py`, `pdp.css`, `pdp.js`.
- Rebuild only this page: `python docs/pdp-v2/build.py accugps_magnetic_pdp_v2.html`.
- Existing production source, preserved: `accugps_magnetic_tracker.html`.

## Starting point for owner review

Hero gallery with device and mounting illustration; hardware and first-year service pricing; separate renewals; technical table with practical explanations; battery, mounting and radio planning questions; attachment animation; platform example; FAQs; honest review empty state; contact and footer.

Catalog facts retrieved November 29: product ID `77c223e1-e2cb-9785-7636-b221353ed349`; SKU `AST-01-001`; $129 initial purchase including hardware, activation and first-year service; renewal $129/year or $12.99/month. Store destination: `https://www.accugps.com/product-page/accugps-magnetic-asset-tracker`.

The owner confirmed approximately five years of battery life on November 29. Exact model, battery capacity, runtime at specific reporting intervals, charging specification, dimensions, weight, bands, holding force and ingress rating remain unconfirmed. No exact-match manufacturer datasheet was established through the previous research. Do not import similar-looking supplier specifications or the T234's different specifications.

Images and 16-second attachment animation are supplied illustrations, not an engineering drawing or documented vehicle installation. Sources are in the tracking-solutions asset manifest. No testimonials from the LTE page are automatically reused here.

## Verification and publication

Current source SHA-256: `85e5402010a2d2c431a1b38129f7bae91f06c7240aacca9aef89baafc4e9fca8`.

Source checks passed for IDs, local anchors/media, script syntax and local HTTP delivery on November 29. Rendered desktop/mobile, native media/dialog behavior and live Wix checks remain pending. The concept links to the current store listing rather than adding through a custom cart bridge. Claude must implement and verify any product-specific bridge separately before publication.

Owner reviews this page before moving on to MDVR. Do not publish automatically or modify the completed LTE concept while reviewing Magnetic.

## Owner battery-life clarification

Updated hero chip, specification table, FAQ, and downloadable product summary to approximately five years, based on the owner's direct confirmation. This is an approximate lifetime, not a new guarantee of continuous reporting or standby duration. Runtime varies with reporting configuration and operating conditions. No capacity, chemistry, charging method or battery-replacement claim was inferred. LTE and MDVR HTML files were preserved.

Customer research for testimonials is limited to explicit Magnetic/AST-01-001 billing descriptions. Generic Asset Tracker fees, T234 records, trials, refunds and paused rows are not treated as evidence of current magnetic product use. Billing confirms service records, not device telemetry or customer satisfaction.

## Customer summaries

Added two third-person experience summaries based on the owner's notes: GlobalSoft Environmental has been with AccuGPS for more than three quarters and has had a positive experience; Leonard Crawford Electric has had a great experience. No quotes, ratings, detailed outcomes or unsupported product claims were added.

North East Utility Contractors is a different customer from North Eastern Rescue Vehicles Inc. The latter's year-plus history and GPS/camera expansion must not be transferred to this customer. The owner explicitly excluded the North East testimonial on November 29. Do not add it. Only GlobalSoft and Leonard remain on this page.

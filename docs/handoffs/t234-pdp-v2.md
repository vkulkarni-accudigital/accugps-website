## December 5, 2026: LIVE

Supersedes implementation-in-progress notes below. Published through Wix Studio. Live: https://www.accugps.com/accugps-t-234-4g-asset-tracker . Source commit 91d9873 pushed to main and rendered by the live embed.

- Page a9o0m, HTML #html7, comp-mxb4tfqe, parent section comp-mxb4tfq0. Both CTAs handshake t234-immediate-v1. Shared native header/footer, header position relative, no Freeze.
- Essential Custom Code entry AccuGPS T234 content height installed in Head, applied ONLY to T-234 Asset Tracker. Exact source docs/t234-content-height.html. Strict origin/source window/path and bounded height checks. All-pages scope was rejected by automatic approval review; it was not applied. Refreshed the Dashboard after publication and selected the newly available T234 page instead. No site-wide change or approval needed.
- Live Buy Now quantity 6 opens checkout with six distinct $9.99 monthly subscriptions and six $60 hardware fees: $419.94 initial before tax, $59.94 monthly. Login-required checkout observed. No login, payment or subscription activation performed.
- Live Add to Cart quantity 6 at actual 390px viewport preserved original three AIO plans. Cart and its Checkout continuation both showed all nine subscriptions, initial $1,061.94. Removed only six T234 test lines through cart UI, original three AIO plans and $642.00 total restored. Plan line quantities fixed at one by Wix. Local 1/6/10 replacement tests and isolated API carts remain additional evidence.
- Actual 1022px desktop: main 5539.10px, parent approximately 5541-5542px. Footer gap zero. Wheel input over embed moved outer scrollY from zero to 3094.40, inner scrollY stayed zero, embedded root overflow clip. Header position relative.
- Actual 390x844: collapsed adapter 7716px, all six FAQs expanded adapter 8228px, measured main 8226.28px, footer gap zero, no document horizontal overflow, inner scrollY zero. Temporary viewport override reset. No physical-phone testing claimed.
- Catalog PATCH successful: hardware priceData.price 60, description and Subscription Details changed to $60 + $9.99/month from purchase, initial $69.99/device, no included year. Other spec and return sections preserved. Original pre-change catalog snapshot retained. Storefront-reader cache propagation not independently rechecked after the write.
- Added narrow T234 legacy-route guard at the start of Product Page.ie8j9.js first onReady. Preserved existing Magnetic/LTE guards and all unrelated calculator code. Published successfully, actual old product-page URL redirected to new custom route. Saved insertion snippet docs/velo-t234-native-route-guard.js.

Final live gallery enlargement/close and specification search/clear passed. Footer join visually inspected, dark CTA meets mist footer without a blank block. Live page left open at the hero.

Remaining owner validation: authenticated repeat purchase, paid subscription lifecycle, post-login tax, shipping/fulfillment. These were not exercised. Catalog marketing graphics containing old pricing remain in the catalog but are excluded from the new page. API page stays on hold.

# T-234 4G Asset Tracker

## December 5, 2026, implementation in progress

Owner requested this missed tracker after placing the API page on hold. Cost-sheet offer: $60 hardware + $9.99/month/device from purchase, no included year. Separate subscription per device, quantity 1-10.

Production source: `accugps_t234_tracker.html`. Review: `concepts/accugps_t234_pdp_v2.html`. Bridge: `docs/velo-t234-page-script.js`, version `t234-immediate-v1`. Parent adapter: `docs/t234-content-height.html`.

Wix draft created by duplicating Magnetic, named T-234 Asset Tracker, page ID a9o0m, slug `/accugps-t-234-4g-asset-tracker`, HTML #html7, component comp-mxb4tfqe, section comp-mxb4tfq0. Source URL set to GitHub Pages root HTML with `?v=t234-immediate-v1`. Native editor code replaced with T234 bridge. Metadata edited. Shared header/footer retained. NOT PUBLISHED YET. Parent content-height adapter NOT INSTALLED YET. Do not publish without completing the parent adapter, checking source deployment and current code errors.

Catalog product 27e201d3-4ad6-4d76-acc0-30ae611a8fdf, SKU T234-01-001. Catalog still has old $129/first-year offer. Update before redirecting its legacy `/product-page/accugps-t-234-4g-asset-tracker` route. Preserve other product redirects. Exact current product snapshot in t234-catalog-facts.json.

Ten private product-only plans CREATED, IDs/variants in t234-immediate-plans.json. One plan per device: $60 first-payment fee plus $9.99 monthly, cancellation enabled, no free trial. Existing paid subscriptions untouched. Do not recreate these plans.

Actual isolated API carts for quantities 1, 6 and 10 verified each separate $60 hardware fee and $9.99 recurring line, no trial. Initial before tax: $69.99/$419.94/$699.90, monthly $9.99/$59.94/$99.90. All three disposable carts deleted. Evidence: t234-cart-verification.json. No payment or paid subscription created.

Local controller tests pass: quantity 1/6/10, existing cart replacement, unrelated cart preservation, invalid billing/trial rejection, error handling and HTML script syntax. Desktop rendered at 1280px: hero checked visually, gallery selection and quantity increment verified, no horizontal overflow. Mobile and live button/scroll/footer acceptance still pending.

Uses three existing public catalog PNGs under assets/t234-pdp: hero, mobile app and dashboard. Excludes T234-06-whats-included.png because it contains old $129/year pricing; excludes T234-05-use-case.png. Catalog motion clips not used. Runtime is qualified as up to five years and dependent on settings. Technical table reflects catalog claims, not an independently validated manufacturer sheet. No borrowed customer testimonials or review markup.

Next: install T234-only Essential parent-height adapter for comp-mxb4tfq0, deploy source, publish Wix, verify both CTAs at six devices and clean only T234 test items, mobile no nested scroll/footer gap with open FAQs, update catalog/legacy redirect, record final evidence here and shared register.

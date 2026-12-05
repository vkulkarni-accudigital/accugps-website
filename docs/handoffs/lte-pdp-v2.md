# LTE product page review

## December 4, 2026: owner clarified videos-folder package

This supersedes the supplied-photo update below. Owner specifically selected the better assets in `videos/`, not the older `images/LTE*.png/jpg` files. The correct package is `videos/AccuGPS-4G-LTE-Product-Images.zip`: hero, top view, case detail, placement and handheld. Both production and concept galleries now use its existing corner-logo-free exports: `assets/tracking-solutions/lte-hero.png`, `assets/lte-pdp/accugps-lte-02-top-clean.png`, `accugps-lte-03-detail-clean.png`, `accugps-lte-04-placement-clean.png`, and `assets/tracking-solutions/lte-handheld.png`. Existing manifests document the package provenance and logo removal. Five-column responsive thumbnails restored. Images remain labeled as illustrations, per package source notes. Checkout, pricing, video and Wix configuration unchanged.

## December 4, 2026: supplied product photos

Owner requested the better LTE images already in the project. Replaced the five generated gallery illustrations with `images/LTE Hero.jpg`, `images/LTE 1.png`, and `images/LTE 2.png`, in that order, in production and the matching review concept. The hardware photograph is the default hero. Thumbnails, selected main view and enlargement use the same supplied files. Three-column thumbnail layout and white image background retain responsive stage sizing. Updated labels distinguish product photography and recorded app examples. No added logos or image alterations. Pricing, purchase bridge, video, and Wix section dimensions are unchanged. The historical generated image list below is superseded for the hero gallery.

## December 3, 2026: live LTE implementation

This section supersedes the November review-only status and included-year pricing below.

- Live custom page: https://www.accugps.com/accugps-4g-lte-tracker. Studio page `4G LTE Tracker`, ID `wjs90`, code `src/pages/4G LTE Tracker.wjs90.js`.
- Owner confirmed battery-powered and $60 hardware + $9.99/month/device, starting at purchase. No included year or trial.
- Production `accugps_4g_lte_tracker.html` replaces the older hardwired page, preserving its exact filename. Five hero views, customer experience summaries, technical search, setup illustration and FAQs retained. Root paths corrected. Production omits its own header/footer because this Wix page supplies the shared native header and shared homepage footer. Do not blindly regenerate using the historical builder or inject a second footer.
- Wix iframe `#html7`, parent `#section13`, Stretch, zero margins; section fixed height 5700 desktop / 7400 tablet / 8300 mobile. No menu Freeze. Embed: `https://vkulkarni-accudigital.github.io/accugps-website/accugps_4g_lte_tracker.html?v=lte-immediate-v1`.
- Installed and synced `docs/velo-lte-page-script.js` in the new page. Both CTAs use LTE-only fee-attached plans; quantity sets the total LTE units in the cart and preserves unrelated items. No hardware-only fallback. Ten separate subscriptions maximum online; larger orders use contact.
- Ten PRIVATE plans are recorded in `lte-immediate-plans.json`. Each has $60 FIRST_PAYMENT fee, $9.99 MONTH/1 ON_PURCHASE UNTIL_CANCELLED, zero trial and purchaseLimits []. Existing AIO/OBD plans and paid subscribers were not changed.
- Real API carts for 1/6/10 verified fixed quantity one, hardware fee per device and immediate $9.99 recurring service. All three disposable carts deleted. `lte-cart-verification.json` records IDs and totals.
- Browser Buy Now 6 reached checkout `f552f413-41e9-4b8a-9095-73cb9075d7fd`: six plans, $59.94 monthly subtotal + six $60 fees = $419.94 initial. Checkout explicitly states $69.99 first payment then $9.99/month/device.
- Browser Add to Cart 6 preserved the original three AIO plans ($642), added six complete LTE packages, total $1,061.94. Removed all LTE test items via native cart; verified zero LTE and original $642 total. No login, personal data, payment or paid subscription activation.
- Local desktop/mobile layout checked at 1280 and 390px, no horizontal page overflow. Five-view gallery, enlargement and technical search checked. Automated controller tests pass for both CTAs at 1/6/10, reductions, retries, billing/trial refusal, failure handling and unrelated items preserved.
- Wix catalog hardware price changed $129 to $60 and outdated billing copy replaced, preserving name and media. Catalog technical copy beyond battery/description was not comprehensively audited.
- Native legacy Product Page code received a narrow LTE-only redirect guard, recorded in `docs/velo-lte-native-route-guard.js`, so old store-listing links lead to the complete checkout page. Existing code for other products preserved. Final redirect readback pending. IDE briefly reported 49 generated jsconfig/type-file errors after sync, all under root jsconfig rather than edited source; not claimed resolved.
- Source commit `142d6fe`, UTF-8 correction `960d680`. Wix publish succeeded and live page/bridge verified. Further final QA notes are appended when completed.
- Research: `lte-spec-research.md`. Drive marketing files, reseller catalog and web listings do not establish the exact battery model, capacity, charging method, runtime, bands, dimensions or ingress rating. These values remain omitted. The Magnetic five-year runtime does not apply to LTE.

Remaining owner validation: authenticated returning-customer purchase, shipping-address collection/fulfillment and taxes after login, because hardware is represented as a Pricing Plan fee. Anonymous checks do not establish paid lifecycle behavior.

November 29, 2026. LTE design review handed off at the owner's request. Magnetic is the next active review. MDVR remains a first draft. Publication and live verification are pending.

- Source: `concepts/accugps_lte_pdp_v2.html`
- Preview: <http://127.0.0.1:8767/concepts/accugps_lte_pdp_v2.html>
- Authoring source: `docs/pdp-v2/build.py`, `pdp.css`, `pdp.js`. To rebuild only LTE: `python docs/pdp-v2/build.py accugps_lte_pdp_v2.html`.

## Hero gallery update

Expanded the two-view gallery to five supplied views: device, top, case detail, placement example, and handheld scale illustration. Existing thumbnail selection updates the main image and enlargement source. New thumbnails use a five-column layout with compact mobile sizing. Image height remains responsive, avoiding the camera page's earlier blank-space issue.

Three additional unchanged exports are in `assets/lte-pdp/`, with exact source paths and checksums in `manifest.json`. They come from `videos/AccuGPS-4G-LTE-Product-Images.zip`. Source notes identify all views as generated interpretations of the owner's hardware photo. Placement and handheld scenes are illustrative; they establish no dimensions, battery capacity, mounting accessories, runtime, or charging method.

No production files, Magnetic HTML, MDVR HTML, checkout behavior, or product claims changed in this gallery pass. Broader technical verification and rendered visual review remain open. The initial PDP purchase button links to the existing native store listing; the custom Wix cart bridge is not wired in this concept.

## Corner logo removal

Removed the added upper-left logos from the three new gallery images using built-in image_gen editing. The original device and handheld images already had no separate corner logo. The physical circular sticker on the device remains. Reviewed all three edited outputs for removed corner branding and preserved composition.

New selected exports are `assets/lte-pdp/accugps-lte-02-top-clean.png`, `accugps-lte-03-detail-clean.png`, and `accugps-lte-04-placement-clean.png`. Original exports remain intact. The LTE builder references these clean siblings, so thumbnails, main views, and zoom use the same edited files. The manifest records their checksums.

Prompt used separately for each edit: "Use case: precise-object-edit. Edit target: the attached square AccuGPS LTE product image. Remove ONLY the standalone orange/red AccuGPS logo overlay in the upper-left corner, reconstructing that small area from the surrounding background. Preserve the logo sticker physically printed on the black tracker. Preserve the entire device, its exact position, proportions, geometry, texture, edges, all physical branding, shadows, lighting, camera framing, colors and the background scene everywhere else. Do not crop or recompose. No added text or new objects. Return this single edited product image."

## Customer experience cards

The owner supplied these facts and directed their inclusion: North Eastern has used the system for over a year and expanded GPS plus cameras; Titan came through a referral; Joe Hurley had easy setup and great support. The owner stated permission to feature the customers. The LTE concept now has three responsive customer-experience cards replacing the review empty state.

These are third-person summaries explicitly sourced to the AccuGPS team, not verbatim customer quotations. No stars, individual spokesperson names, verified-review badges, review counts, or structured review/aggregateRating markup were added. Titan's card does not identify its referrer. Company attribution uses the supplied business names; the experiences concern AccuGPS service overall, rather than claiming all outcomes arise from this LTE hardware alone. Obtain direct customer approval before converting summaries into attributed first-person quotations.

## Final review handoff to Claude

The owner requested the handoff update and progression to Magnetic after the gallery and customer-card changes. Preserve the latest design; this is not a direction to publish automatically.

Current concept SHA-256: `a2ecffc674582deb519fcbd11aaa043f1e7ce029838b6f1518019ff02bcdfe4a`.

### Approved review changes to retain

- Five selectable hero images, with responsive sizing and native enlargement.
- Separate corner logos removed from the top, case-detail and placement exports. Physical device stickers remain.
- Three customer-experience summaries: North Eastern Rescue Vehicles, Titan Inspection, Joe Hurley, Inc. Titan's referral source stays unnamed.
- Plain-language technical table, specification search, setup illustration, platform example, service breakdown, FAQs and contact paths.

### Files needed for implementation

- `concepts/accugps_lte_pdp_v2.html`, self-contained inline CSS and JavaScript.
- `assets/lte-pdp/accugps-lte-02-top-clean.png`, `accugps-lte-03-detail-clean.png`, `accugps-lte-04-placement-clean.png`.
- `assets/tracking-solutions/lte-hero.png`, `lte-handheld.png`, `lte-setup.mp4`, `lte-setup-poster.png`.
- `images/AccuGPSLogo.svg`, `images/accugps-platform-live-map.jpg`.
- `assets/pdp-summaries/lte-summary.txt`, a product summary, not a manufacturer datasheet.
- Provenance manifests under `assets/lte-pdp/` and `assets/tracking-solutions/`.
- Catalog facts: `docs/handoffs/remaining-pdp-catalog-facts.json`.

### Commerce and specification work before publication

- Existing production source `accugps_4g_lte_tracker.html` was preserved. Keep its filename and confirm its existing Wix embed and canonical destination before replacing content.
- Verified Catalog V1 product ID: `994f729a-4506-f9fd-72c7-ef59fd375246`; SKU `GPS-02-001`; native store destination `/product-page/accugps-4g-lte-gps-tracker`.
- November 29 catalog: $129 hardware, activation and first-year service; subsequent service $129/year or $12.99/month. Do not reuse OBD's $145 renewal or its Pricing Plan IDs for this product.
- The concept's purchase button opens the existing store listing. No custom Add to Cart or Buy Now bridge is implemented here. Adapt the established product-specific bridge pattern when implementing, then verify desktop and mobile cart/checkout behavior before calling it complete.
- Resolve the supplied LTE model and power configuration. Catalog/asset material describes plug-and-play and battery placement; the older root page describes hardwiring. Do not copy unverified 12V power, backup battery, exact bands, capacity, dimensions, runtime or ingress claims.
- Amazon review/spec access was blocked, and no exact manufacturer match was established. Keep unsupported specifications out until confirmed.
- Adapt `../assets`, `../images` paths for root production HTML, integrate the approved site navigation/footer, retain full production navigation URLs, and verify iframe height/resizing.

### Verification boundary

November 29 source checks passed for unique IDs, internal anchors, all referenced media, script syntax, three customer cards, five gallery choices and local preview delivery. The gallery images were visually inspected as assets. Browser layout, native dialog and video playback, mobile overflow, live destinations, cart integration, and Wix embed checks remain pending. Nothing was published by Codex.

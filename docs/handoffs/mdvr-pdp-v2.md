# MDVR product page, design review

## December 3, latest owner preference: no frozen menu

Supersedes the Freeze correction below. Owner clarified “No, I dont want to freeze” for AIO/OBD and then asked the same for MDVR. Restored MDVR Header #section3 to **Scroll with site**, verified the same setting at the Studio mobile 390px breakpoint, and published. Live MDVR header after reload computes `position: relative`, confirming Freeze is removed. AIO's temporary unpublished Freeze change was reverted to Scroll with site on desktop/mobile. OBD was never changed. No new auto-hide/reappear behavior was requested or implemented. Preserve this latest preference.

## December 3: MDVR scrolling menu corrected by Codex

Owner clarified the issue: the top Wix menu disappeared when scrolling, unlike AIO and OBD. Changed native Header **#section3** > Header settings > Scroll effect from **Mixed** to **Freeze**, top offset 0, overlap None. Published through Studio and received the live confirmation.

Verified on the live MDVR page after reload and scrolling approximately 6461px: header computed position `sticky`, top `0`, height `101px`. Screenshot confirms the menu, Call Us, Login and cart remain visible above the technical specifications. Studio mobile breakpoint 390px also shows Freeze. Physical-phone scrolling was not tested. No HTML, pricing, checkout or custom-code changes were made for this correction. Earlier embed sizing/navigation limitations remain separate open items.

## December 3, 2026: Codex launch preparation, handed to Claude

**Current status: PUBLISHED. Live at https://www.accugps.com/mdvr-camera-system. Owner published December 3, 2026.**

### Post-publish summary

- Embed URL updated to `?v=mdvr-v2` before publish (scrollbar CSS fix applied in commit `abd8376`).
- Scrollbar-hiding CSS added to both `html` and `body` rules: `scrollbar-width:none; -ms-overflow-style:none` + `::-webkit-scrollbar{display:none}`.
- Live URL returns 200 with page title "MDVR Camera System | AccuGPS". Body content loads inside Wix iframe from GitHub Pages (not visible to plain fetchers, expected behavior).
- Native Wix footer hidden on this page (owner confirmed before publish).
- No Velo page code file; no cart integration. Quote-based system: camera heads link to existing product pages, full setup quoted via Contact Us.
- Responsive embed bridge (`docs/wix-mdvr-embed-bridge.html`) was NOT installed — the 10800px fixed section height is the live fallback. Mobile/tablet sizing not verified post-publish.
- **Remaining open items:** Camera Systems page nav link to /mdvr-camera-system (do not remove existing /category/mdvr link). Mobile/tablet height behavior not tested on physical device.

### What is deployed in the repository

- `cb07785`: production `accugps_mdvr.html` plus 17 public MDVR product/diagram/video assets under `assets/mdvr-pdp/`. All dependencies already tracked elsewhere were preserved.
- `a9d4c20`: iframe-side sizing/navigation messages and proposed parent integration, `docs/wix-mdvr-embed-bridge.html`.
- Both commits pushed to `origin/main`. They are source deployment commits, not proof the Wix page is live.
- Production HTML uses root-relative asset locations, removes the concept's duplicate header, keeps the shared homepage footer, and removes “concept” from the title. It retains noindex/nofollow for the satellite HTML; the Wix page is the public indexed route.
- GitHub Pages returned 404 during the initial post-push browser checks. Deployment availability was not rechecked before handoff. Verify it before publishing Wix, and refresh the editor iframe, which may still show a cached 404.

### Exact Wix draft state

- Existing AccuGPS Studio site `f8e6175e-0b92-425d-b6dd-0d94d0c1fa09`.
- New regular page: **MDVR Camera System**.
- URL slug saved: **mdvr-camera-system**, intended URL `https://www.accugps.com/mdvr-camera-system`.
- SEO title: `MDVR Camera System | AccuGPS`. Description saved: “Explore the AccuGPS MDVR camera system, ED02R recorder specifications, connection diagram, camera options, and installation requirements. Request a fleet setup quote.” Search indexing enabled in Wix.
- Added **#html7**, Embed Site URL `https://vkulkarni-accudigital.github.io/accugps-website/accugps_mdvr.html?v=mdvr-v1`.
- #html7 responsive behavior **Stretch**, margins zero. Parent **#section13**, rendered ID `comp-mx818avk`, fixed desktop height **10800px**, Apply max width unchecked. Section padding was zero in the initial draft.
- Last measured editor iframe and parent section were both 10800px. Tablet/mobile sizing has NOT been configured or verified.
- Global native Wix footer is still present on this new page. The production HTML also includes its own footer, so remove/hide the native footer on this page or complete the reviewed bridge before publishing. Do not alter the global footer layout for other pages.
- New page navigation/menu exposure has NOT been audited. Wire a relevant MDVR link from the Camera Systems page once the route is live; do not remove the existing category, since camera-head shopping still uses it.
- Studio remains open on the MDVR draft, marked for continuation. Dashboard Custom Code was inspected only, no entry added or changed.

### Proposed embed integration, NOT INSTALLED

`docs/wix-mdvr-embed-bridge.html` is a draft parent-page Custom Code snippet intended for Body End, Essential. Its leading comment is not evidence of installation.

The child HTML reports intrinsic body height through ResizeObserver, requests outer-page section scrolling, and receives parent viewport offsets for visible image dialogs. The proposed parent validates the exact GitHub Pages origin/path and source window before accepting messages. It resizes only the MDVR-containing section, hides the native footer only while that iframe exists, and restores footer display when leaving it. Messages contain layout numbers only; no customer or fleet data is read or sent.

**This bridge is unverified. Review and test before installing it or replace it with a better supported integration.** Ensure navigation away restores native footers and no effect reaches checkout or other product pages. The page needs this parent integration (or an equivalent finished solution) for outer-page anchor navigation and responsive height. Do not publish the child implementation alone and assume the 10800px fallback is responsive.

### Checks completed

- All 22 unique referenced local media assets exist.
- Production page JavaScript passed `node --check` before the later bridge addition. Re-run syntax validation on ALL inline scripts before launch.
- Local page served at `http://127.0.0.1:8765/accugps_mdvr.html`, measured approximately 10789px at 1265px content width. No completed desktop/mobile visual acceptance or interactive certification.
- Wix catalog reader verified December 3: Dual AI $100 (`98af2e5a-2b0c-37cf-9061-0b39bce12ce1`), In-Cabin HD $50 (`bfc798fb-56d3-816d-f067-e9c253d8b76a`), Auxiliary $50 (`5d8f0911-babe-0acc-b62d-13d59fc1c508`). Their existing product-page slugs match the links in the HTML. No new recorder product, price, subscription, cart bridge, or checkout flow was created.
- Quote-based system page remains the intended launch: planning selector totals camera heads only, full recorder/system setup quoted through Contact Us. Existing camera-head listings handle separate purchases.

### Claude continuation order

1. Read current git status/log and this handoff. Preserve unrelated dirty AGENTS.md, CLAUDE.md and homepage Velo changes; they were not part of this task.
2. Confirm GitHub Pages serves the production HTML and every referenced media file. Refresh/change the draft embed version query if cached 404 remains.
3. Review/finalize parent embed integration. Install only after validation, or use an equivalent implementation. Ensure desktop/tablet/mobile height, internal anchors, image dialogs, and exactly one footer work.
4. Check all three camera tabs with keyboard navigation, gallery thumbnails/zoom/Close/Escape, diagram zoom and rear-panel disclosure, spec search/reset, camera-head totals and planning-brief download, and all four installation videos.
5. Test widths 320/390, 768/900 and desktop. Check horizontal overflow, blank footer gaps, dialog position and navigation away from the MDVR route. Verify contact/product links and no private/manual configuration content.
6. Publish the Studio page only once these checks pass. Confirm the live Wix URL, update relevant Camera Systems MDVR navigation and optionally the canonical Multi-camera systems footer destination, retaining category shopping links where appropriate. Publish those source changes and reverify.
7. Update this handoff and the shared register with the actual live URL, source commit, integration installed, viewport checks and any remaining limits. Do not mark published based solely on Git commits or the Studio draft.

---


November 29, 2026. Active PDP following Magnetic. Unpublished concept. Codex designs, Claude publishes when directed by the owner.

- Design: `concepts/accugps_mdvr_pdp_v2.html`
- Preview: <http://127.0.0.1:8767/concepts/accugps_mdvr_pdp_v2.html>
- Authoring files: `docs/pdp-v2/build.py`, `pdp.css`, `pdp.js`
- Rebuild this page only: `python docs/pdp-v2/build.py accugps_mdvr_pdp_v2.html`
- Current HTML SHA256: `a865375e6b2eea8b3c2180e9217ba2ce079cbacd01287650a178a9a253c85496`

## Structure and interactions

System overview gallery, dedicated ED02R recorder hardware section, three camera-head tabs with individual galleries and installation videos, camera-head planning selector, searchable specifications, system installation illustration, platform preview, FAQs, and contact.

The selector totals one of each selected camera head only. It downloads an editable planning brief and sends nothing automatically. It does not validate compatibility, establish a complete bundle, or add anything to a cart. No recorder price or subscription price was invented.

## Drive sources found

Source folder: [BSJ MDVR](https://drive.google.com/drive/folders/1nIpb3qemmrOr6JZh8qphcwiazxwuN_JQ).

- [ED02R User Manual V1.1, North American version](https://drive.google.com/file/d/1cP_xUGhz6hK2kZ644sYEoj_IK5tZKtJi/view): printed pages 4–7 cover recorder specifications. Four AHD video channels, 720p/1080p, H.264, G.711A, two SD cards up to 256 GB each, LTE FDD bands 2/4/5/12/13/14/66/71, 9–36 V DC, dimensions 161 × 124 × 41 mm, approximately 600 g, and operating temperature -25°C to +80°C.
- [Installation Tutorial of ED02R V1.3](https://docs.google.com/presentation/d/18clKCDfLQP1SC9R4sPC_tIcPFTTqD108/edit): interface descriptions distinguish AV1/DMS, AV2/ADAS, AV3/AV4 ordinary cameras. Also covers mounting, antenna separation, wiring, and AI calibration.
- [AccuGPS AI Dash Cam Installation Quick Guide 2024](https://docs.google.com/document/d/1IjZsYwPO6TIDz0q1GkxHQkz_YWcKAMCl/edit): confirms power/ground/ignition connections, ADAS channel 2, antenna placement, and calibration requirements. Its apparent voltage typo was not copied into customer instructions.

Read all three through the Drive connector. Only product specifications are carried into public copy. Do not publish the full manual or server configuration commands as website assets.

## Important distinctions

- Specifications describe the documented ED02R revision. The page explicitly asks buyers to confirm the supplied recorder revision and configuration.
- Manufacturer standard accessories are not evidence of the AccuGPS retail package. Confirm inclusions, card supply, service, recorder price, and complete installation quote.
- Current camera-head catalog: Dual AI CHD-02-001 $100, Cabin CHD-01-001 $50, Auxiliary CHD-01-002 $50. All exclude the recorder. Source: `remaining-pdp-catalog-facts.json`.
- The tutorial shows separate DMS and ADAS cameras. Confirm the current combined Dual AI head's input allocation and harness compatibility. The planning selector cannot validate this.
- Resolution support is not a guaranteed frame rate, image-quality result, or promise of four remaining expansion inputs.
- Storage capacity is not a fixed recording duration. Confirm recording mode, cards, and retention.
- Current values are recorder no-load/standby references, not complete installation draw. The manual's approximately 15-second power backup is not extended surveillance power.
- Intercom, external sensors, optional display, and analytics depend on accessories, calibration, configuration, and service. No 95% AI accuracy claim was carried over.
- AIO MT95L specifications are separate and were not transferred here.
- No MDVR testimonials added. Owner specifically excluded North East from the Magnetic page; that exclusion is recorded in its handoff.

## Dependencies and publication

Media: `assets/mdvr-pdp/`, `assets/camera-solutions/mdvr-system.png`, `mdvr-setup.mp4`, `mdvr-poster.png`, and the platform image referenced by the concept. Font and logo dependencies are declared in the HTML. Product illustrations and fictional animation feeds stay labeled. Do not present renders as camera image-quality evidence.

The concept remains under `concepts/`, not embedded in Wix. Adjust asset paths if moving to a root production file. Confirm the final Wix route, iframe height/navigation, recorder offer, pricing, and any required Velo bridge before publication. Existing store links are used for camera heads; this draft has no new checkout integration.

Source checks passed: unique IDs, local section anchors and media paths, JavaScript syntax, and HTTP 200 delivery with the latest hardware section. Rendered desktop/mobile, tab/dialog behavior, native playback, external destination and live Wix checks remain pending. No production pages were changed or published.

## Connection diagram section, November 29

Added a dedicated Connections section after recorder hardware and before camera options. Extracted original embedded images from manual pages 9 and 7, without redrawing the ports: `assets/mdvr-pdp/ed02r-connection-diagram.png` (1047 x 914) and `ed02r-rear-panel.png` (1429 x 493). The main figure opens in the existing image dialog. A native disclosure reveals the rear-panel drawing, also enlargable. Plain-language descriptions cover all labeled connections. Clearly distinguishes 12V OUT from main input power, and manufacturer accessories from retail inclusions. Source image visually inspected, asset delivery and source checks passed. Rendered browser/mobile and dialog interaction checks remain pending. No production changes.

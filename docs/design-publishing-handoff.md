# Design and publishing handoff

Shared working record for Codex, Claude, and Vamsi. Updated December 2, 2026.

## Start here

Use this project folder as the shared source of truth:

`C:/Users/venka/.gemini/antigravity/scratch/accugps_prototypes`

Codex handles design and implementation. Claude handles publication and live verification when directed by the owner. On December 2 the owner also authorized Codex to edit and publish the AIO checkout fix directly, with shared documentation kept current. Record progress here and in the page-specific handoff so either assistant can continue without the other chat's history.

## Latest live maintenance

December 2, 2026, AIO purchase fix published by Codex with explicit owner approval: [subscription cart handoff](handoffs/aio-subscription-cart.md). Commit `8d14577` pushed, Pages build succeeded, Wix Velo/dependency/embed published. Both actual live CTAs tested at six cameras, including cart Checkout continuation: $1,122 hardware plus six separate $27/month plans, $1,284 initial before tax. Responsive 390 x 844 test reduced an existing six-camera cart to one correctly. Test items removed, no purchase. Initial limit 10 cameras per cart. Paid-subscription lifecycle and physical-phone testing remain. Owner allows direct AIO changes while keeping this shared record updated.

December 2, 2026, menu update published by owner: owner requested hiding Industries from the menu on all devices. In Wix Studio's shared menu named Menu, removed Industries plus Construction, Medical, Transportation, Property and Services, and Delivery and Courier. Wix promotes children when removing the parent, so removed their menu entries individually as well. Pages were preserved. Verified desktop header and mobile hamburger menu in editor; shared Wix footer menu also reflects removal. Owner subsequently confirmed they published the site. Publication is owner-confirmed; live desktop/mobile verification has not been repeated by Codex. Claude: preserve this menu change in future publications. Custom HTML footer links and in-page industry sections were not edited.

December 2, 2026: mobile checkout obstruction fixed by excluding Zoho SalesIQ on checkout/cart. Chat elsewhere now opens only when a visitor clicks Chat with us. Owner confirmed checkout works on their phone and confirmed the manual-chat update. See [checkout and chat handoff](handoffs/mobile-checkout-chat-fix.md) for diagnosis, live entry, source, checks, and rollback. This is already live through Wix Dashboard Custom Code; no Studio editor publication is required. Preserve unrelated editor drafts.

## Page register

| Page | Status | Design source | Handoff | Live result |
| --- | --- | --- | --- | --- |
| All-In-One Camera purchase flow | **Published, live controls verified** | [Production HTML](../accugps_aio_camera.html) and [Velo bridge](velo-aio-page-script.js) | [AIO checkout handoff](handoffs/aio-subscription-cart.md) | /accugps-all-in-one-camera, 1-10 separate subscriptions with matching hardware fees |
| Homepage, Field Guide iteration | **Published** | [Shared concept](../concepts/accugps_homepage_fieldguide_concept.html) | [Homepage handoff](handoffs/homepage-fieldguide.md) | Live: `accugps_homepage.html`, embedded on www.accugps.com |
| GPS Tracking Solutions | **Published** | [Shared concept](../concepts/accugps_tracking_solutions_v2.html) | [Tracking solutions handoff](handoffs/gps-tracking-solutions-v2.md) | Live: `accugps_trackers.html`, embedded at /fleetmanagementpage |
| Fleet Camera Systems | **Published** | [Shared concept](../concepts/accugps_camera_solutions_v2.html) | [Camera solutions handoff](handoffs/fleet-camera-solutions-v2.md) | Live: `accugps_cameras.html`, embedded at /camerasystemspage (launched by Codex, commit 1feecb3) |
| Platform and Software | **Published** | [Shared concept](../concepts/accugps_platform_v2.html) | [Platform v2 handoff](handoffs/platform-v2.md) | Live: `accugps_platform.html`, embedded at /integratedsolutionspage (launched by Codex, commit 1feecb3) |
| 4G LTE product page | Owner moved design to handoff; implementation checks pending | [LTE concept](../concepts/accugps_lte_pdp_v2.html) | [LTE PDP handoff](handoffs/lte-pdp-v2.md) | Unpublished concept; custom cart bridge and technical verification pending |
| Magnetic Asset Tracker product page | Active owner review, next after LTE | [Magnetic concept](../concepts/accugps_magnetic_pdp_v2.html) | [Magnetic PDP handoff](handoffs/magnetic-pdp-v2.md) | Unpublished concept |
| MDVR product page | Designing, owner review next | [MDVR concept](../concepts/accugps_mdvr_pdp_v2.html) | [MDVR PDP handoff](handoffs/mdvr-pdp-v2.md) | Unpublished concept; ED02R hardware specifications sourced from Drive |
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
| 2026-12-02 | Codex / Owner | Removed Industries and its five child links from the shared Wix menu. Desktop/mobile editor checks passed; owner confirmed publication. Pages preserved. Live navigation recheck pending. |
| 2026-12-02 | Codex | Applied live SalesIQ checkout/cart exclusion and manual-only chat opening in Wix Custom Code. Owner confirmed both fixes. Saved current script, rollback copy, and maintenance handoff; added a pointer in CLAUDE.md. No Studio editor publication. |
| 2026-11-30 | Codex | Built API and AI connections concept from local LLM Connect documentation and code. Fictional examples, no credentials or fleet requests, no external runtime services. Browser visual QA pending. No publication. |
| 2026-11-29 | Codex | Added dedicated ED02R recorder hardware section and sourced specifications to the MDVR concept using three Drive documents. Recorded the owner's exclusion of the North East Magnetic testimonial. No publication. |
| 2026-11-29 | Codex | Finalized the LTE design handoff with five gallery views, clean corner-logo edits, customer-experience summaries, exact file revision, dependencies and open implementation checks. Opened Magnetic as the next PDP review. No production publication. |
| 2026-11-27 | Codex | Created the shared handoff folder and register. Copied the latest recovered Field Guide concept, missing media, controller test, notes, and review screenshots into the main project. Production files were not changed. |

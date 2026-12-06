# AI plugin page (beta)

December 6, 2026. Claude. New unpublished concept for owner review.

- Page: `concepts/accugps_ai_plugin_v1.html`
- Preview: <http://127.0.0.1:8767/concepts/accugps_ai_plugin_v1.html>
- Dependencies: `images/AccuGPSLogo.svg`, `assets/api-page/WixMadeforDisplay.ttf` (same as the API concept). Single file, inline CSS/JS, same CSP as the API concept, shared footer block copied verbatim.

## Source

Plans and prices come from Codex's December 4 sales draft in `C:/Users/venka/Projects/AccuGPS_LLM-Connect/client_prototype/` (simple-tiers.html, READ-ME-SALES.txt). Customer-facing only: internal cost columns, AWS estimates and the cost planner are excluded.

- Connect: 1-20 $10, 21-50 $19, 51-100 $39, 101+ custom, per account/month.
- Intelligence (includes Connect): $49 / $79 / $149 / custom, with 500 / 1,000 / 2,500 / agreed AI analyses.

## Owner decisions, Dec 6

- Prices above are final for now. Beta is free: first 30 days on us, nothing billed unless the customer continues.
- Name ChatGPT and Claude only (the only assistants supported today).
- Intelligence: Coming soon, waitlist.
- CTAs: replace email links with an on-page form (built, see below).

## Beta request form (built Dec 6, NOT connected or published)

Form is in the `#join` section of the concept. Fields: name, company, work email, phone (optional), fleet size, existing customer, plan interest, AI assistant, notes, consent; hidden honeypot. Plan buttons on the cards preselect the plan. Strict CSP kept: no network calls from the iframe.

Flow: embed posts `pluginFormHello` until Velo answers `pluginFormReady`, then sends `pluginBetaRequest` only to that origin; Velo replies `pluginFormResult {ok}`. Without the bridge (local preview) it says "Preview only... nothing was sent". 30 s timeout shows phone/email fallback.

Velo drafts: `docs/velo-plugin-page-script.js` (page code, set HTML_ID) and `docs/velo-plugin-backend.web.js` (backend/pluginBeta.web.js: server-side validation, CMS insert, Wix CRM contact). Needs packages @wix/web-methods, @wix/essentials, @wix/data, @wix/crm and CMS collection PluginBetaRequests (Admin-only permissions). Contact call checked against current Wix SDK docs (createContact with emails.items wrapper).

Tested: headless Chrome with a stand-in parent playing Velo: empty submit flags all six required fields, missing consent is caught, valid submit sends the payload, shows the thanks message and clears the form. Desktop and 390 px layouts checked. Not tested: real Wix install, notification email, Zoho CRM sync.

## Decisions still pending (do not publish before these)

1. Where requests go after Wix: Wix CMS + contacts only, or also Zoho CRM; and who gets the new-request notification.
2. (Resolved) prices, beta offer, AI assistants, form.
3. Intelligence is labelled Coming soon (owner direction, Dec 6), with a waitlist CTA and "/month at launch" price. The hosted version does not exist yet; the local MVP is localhost-only.

Dec 6 revision (owner feedback "too much green"): restyled to match production pages: paper/white base, mist and warm #f9edcc bands, orange CTAs, gold badges; forest only as text accent. Dark-green hero, dark Intelligence card, dark data section and lime accents removed.
4. Wix route/slug, then adapt relative asset paths, iframe height and the one-scroll-surface acceptance check in design-publishing-handoff.md.

## Wix setup, Dec 6 (Claude)

Owner decisions: slug `/ai-plugin`; requests go to Wix only (CMS + Contacts) plus a Wix automation email alert (recipient still to name; Zoho later); commit and push approved. Pending decisions 1 and 4 above are resolved.

- Production file `accugps_ai_plugin.html` (repo root) built from the concept: asset paths adapted, noindex removed, form bridge accepts only https://www.accugps.com / https://accugps.com, and a child height reporter added (`pluginContentHeight` / `pluginRequestHeight`, inner document `overflow: clip` when embedded).
- Parent adapter draft `docs/ai-plugin-content-height.html` (Wix Custom Code, same pattern as T-234), section `comp-mxccwznq`. NOT installed: Custom Code goes live immediately, so it needs owner approval. It only acts on path /ai-plugin. Without it the section keeps the inherited 10,560px desktop height against ~6,350px of content (a ~4,200px gap).
- Source commit 1b7bd30 on Pages; Pages URL verified (font, logo, form load).
- Studio (draft, NOT published): page "AI Plugin" duplicated from MDVR Camera System, page id `eowwl`, slug `/ai-plugin`, title tag and meta description set, no structured data. `#html7` source `.../accugps_ai_plugin.html?v=plugin-v1-1b7bd30`, embed description updated. Not checked: whether Studio added the page to any menu, and the tablet/mobile breakpoint heights inherited from MDVR.
- CMS `PluginBetaRequests` already existed (field IDs match the code; Everyone/Members have no access; Collaborators and Admin full).
- Velo (draft, persisted after editor reload): `backend/pluginBeta.web.js` rewritten to built-in modules (`wix-web-module`, `wix-data`, `wix-crm-backend` with suppressAuth), so no npm packages are needed (the site only has @wix/forms and @wix/ecom). Page code `public/pages/eowwl.js` = `docs/velo-plugin-page-script.js` with HTML_ID `#html7`. No errors in the editor, one implicit-any hint.
- Not done: the email-alert automation (recipient not named yet), Publish.

## Dec 6, later (Claude, owner-approved)

- Page's own header bar removed (owner: the Wix site header is the menu). Commit ca08b28. In-page section links and the shared footer kept (same as other production pages).
- Form allowlist now also accepts `https://accudigital-mysite-4.editor.wix.com` so editor Preview can test the form (commit 66f89c8). `#html7` is now `?v=plugin-v1-66f89c8`.
- Height fix INSTALLED (live): Wix Custom Code "AccuGPS AI Plugin content height", Head, Essential, Load code once, **All pages**: an unpublished page can't be picked in the page selector. The script returns early on any path other than /ai-plugin. After publishing, switch it to "AI Plugin" only. It does not run in editor Preview, so it's only checkable on the live page. A first attempt left an empty, inactive duplicate entry, which was deleted.
- Test submission PASSED in Preview: thank-you message shown, form cleared, CMS item written with all fields, Wix contact created. Test contact moved to Recently deleted (restorable 90 days); test CMS item deleted; collection empty.

## Dec 6, go-live (Claude, owner-approved)

- Email alert: Wix Automation "AI plugin beta request alert (info@)", trigger CMS Item added in AI Plugin Beta Requests, action Send an email to the existing contact info@accugps.com. Business transactional email ("An alert by Wix is triggered"), so it can't be unsubscribed. Subject "New AI plugin beta request: {name}"; the body lists all nine fields. Active. The free email plan allows 200 sends per month and shares that quota with the site's other automations. Not yet test-fired: the first real request is the test.
- Breakpoints: desktop section 10560 (fix trims to content); tablet content ~8000 inside 10560; mobile content ~10950 overflowed 10560, so the mobile section was raised to 11200 as a no-JS fallback.
- Menu: page not in header nav (by design).
- PUBLISHED. Live check at www.accugps.com/ai-plugin, 1396px wide: section 6269px (was 10560), footer right after the form, no gap.
- Custom Code entry narrowed from All pages to AI Plugin only; re-checked live, still 6269.
- Open: mobile live height not verified on a real phone (couldn't resize the browser); worth a glance on a phone.

## Checks done

Headless Chrome render at 1440px and inside a true 390px frame: no horizontal page overflow; the comparison table scrolls horizontally inside its own region on mobile (intentional). Fleet-size buttons update both prices and the allowance. Not done: real-device check, keyboard pass, Wix embed.

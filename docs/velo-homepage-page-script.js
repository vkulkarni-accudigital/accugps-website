/**
 * Velo page code for the Home page in Wix Studio.
 *
 * Same resize pattern already used on the OBD II and AIO Camera pages
 * (docs/velo-obd-page-script.js, docs/velo-aio-page-script.js), trimmed
 * down to just the setHeight listener since the homepage has no cart.
 *
 * HOW TO USE:
 * 1. In Wix Studio Editor, open the Home page.
 * 2. Click the {} Dev Mode toggle (top right) to open the Velo code panel.
 * 3. Open the page's own "Page Code" tab (not a site-level file).
 * 4. Paste this entire file in.
 * 5. Click the HTML Component that holds the homepage embed, check its
 *    element ID in the Properties panel. If it isn't "html1", change
 *    either the ID or the "#html1" below to match.
 * 6. Save and Preview. Scroll the whole page once; the component should
 *    resize itself instead of showing its own internal scrollbar.
 */

$w.onReady(function () {
  $w('#html1').onMessage((event) => {
    const data = event.data;
    if (data.action === 'setHeight') {
      $w('#html1').height = data.height;
    }
  });
});

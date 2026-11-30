/**
 * TEMPORARY DEBUG BUILD — 2026-11-30.
 *
 * Same as the normal All-In-One Camera Velo bridge, but every step posts a
 * message back into the iframe so it shows up in the on-screen debug log
 * (accugps_aio_camera.html has a visible panel + listener for this).
 * This lets us see exactly where the mobile Buy Now / Add to Cart flow
 * actually breaks, without needing DevTools or a cable on a real phone.
 *
 * Also: Buy Now no longer has any mobile-specific branch here — it runs the
 * exact same customPurchaseFlow.navigateToCheckout() path as desktop, on
 * purpose, so we can observe what really happens on mobile instead of
 * routing around it.
 *
 * HOW TO USE:
 * 1. In Wix Studio Editor, open the page that embeds accugps_aio_camera.html.
 * 2. {} Dev Mode -> that page's own Page Code tab.
 * 3. Paste this file in, replacing what's there now. HTML Component must
 *    have element ID "html1" (check Properties panel).
 * 4. Save and Preview/publish. Test Add to Cart and Buy Now on an actual
 *    phone and read what the on-screen log says.
 *
 * Once we have what we need from this, revert to a clean (non-debug)
 * version of this file — this one is intentionally noisy.
 *
 * All-In-One Camera product ID: 04f6bd52-a9ca-1d5e-8144-5a39b4ff74ae
 */

import { cart } from 'wix-stores-frontend';
import { customPurchaseFlow } from 'wix-pricing-plans-frontend';
import wixWindow from 'wix-window';

const AIO_CAMERA_PRODUCT_ID = '04f6bd52-a9ca-1d5e-8144-5a39b4ff74ae';
const AIO_CAMERA_PLAN_ID = '743ebe94-2ce8-422a-a8a5-25cde638540f';

function dbg(text) {
  try {
    $w('#html1').postMessage({ action: 'debugLog', text: String(text) });
  } catch (e) {
    // the component may not be ready yet; nothing useful to do here
  }
}

$w.onReady(function () {
  $w('#html1').onMessage(async (event) => {
    const data = event.data;

    if (data.action === 'addToCart') {
      dbg('addToCart received, formFactor=' + wixWindow.formFactor);
      try {
        dbg('calling cart.addProducts...');
        await cart.addProducts([{ productId: AIO_CAMERA_PRODUCT_ID, quantity: data.quantity || 1 }]);
        dbg('addProducts resolved OK');
        wixWindow.trackEvent('AddToCart', { id: AIO_CAMERA_PRODUCT_ID, name: 'AccuGPS All-In-One Camera', price: '187', currency: 'USD', quantity: data.quantity || 1 });
        dbg('trackEvent fired');
        if (wixWindow.formFactor === 'Mobile') {
          dbg('mobile: not calling showMiniCart (previously confirmed to render off-screen)');
        } else {
          dbg('calling cart.showMiniCart()');
          cart.showMiniCart();
          dbg('showMiniCart() called, no error thrown');
        }
      } catch (err) {
        dbg('addProducts/trackEvent THREW: ' + (err && err.message ? err.message : err));
      }
    }

    if (data.action === 'buyNow') {
      dbg('buyNow received, formFactor=' + wixWindow.formFactor);
      try {
        dbg('calling customPurchaseFlow.navigateToCheckout...');
        await customPurchaseFlow.navigateToCheckout({ planId: AIO_CAMERA_PLAN_ID });
        dbg('navigateToCheckout resolved without navigating away (unexpected if it worked)');
      } catch (err) {
        dbg('navigateToCheckout THREW: ' + (err && err.message ? err.message : err));
      }
    }

    if (data.action === 'scrollTo') {
      try {
        wixWindow.scrollTo(0, data.top);
      } catch (err) {
        dbg('scrollTo THREW: ' + (err && err.message ? err.message : err));
      }
    }

    if (data.action === 'setHeight') {
      $w('#html1').height = data.height;
    }
  });
});

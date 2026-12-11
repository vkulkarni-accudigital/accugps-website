/**
 * Velo page code for the HD Dual AI Camera Head page in Wix Studio.
 *
 * Camera heads are a one-time hardware purchase with no recurring
 * subscription (unlike the GPS trackers and AIO camera), so this bridge is
 * simpler than docs/velo-obd-page-script.js or docs/velo-aio-page-script.js:
 * one plain Wix Stores catalog item, quantity 1-10, no Pricing Plans.
 *
 * HOW TO USE:
 * 1. In Wix Studio Editor, open the page that embeds accugps_camera_dual_ai.html
 *    as an HTML Component (same approach as every other product page).
 * 2. Click the {} Dev Mode toggle to open the Velo code panel.
 * 3. Open that page's own "Page Code" tab (not a site-level file).
 * 4. Paste this file in. The HTML Component on the page must have element
 *    ID "html1" (set it in the Properties panel if different).
 * 5. Save and Preview. Add to Cart / Buy Now must add the real HD Dual AI
 *    Camera Head product ($100, no subscription) at the selected quantity.
 *
 * HD Dual AI Camera Head product ID: 98af2e5a-2b0c-37cf-9061-0b39bce12ce1
 * (from Wix Stores Catalog V1, docs/handoffs/remaining-pdp-catalog-facts.json,
 * retrieved 2026-11-29; SKU CHD-02-001, slug accugps-hd-dual-ai-camera)
 *
 * Also add a native-to-custom redirect guard for this product's slug in the
 * shared Product Page Velo file, mirroring OBD/AIO/LTE/Magnetic/T234, so a
 * visit to /product-page/accugps-hd-dual-ai-camera forwards here.
 */

import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';

const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PRODUCT_ID = '98af2e5a-2b0c-37cf-9061-0b39bce12ce1';
const PRODUCT_NAME = 'AccuGPS HD Dual AI Camera Head';
const UNIT_PRICE = 100;
const PURCHASE_BRIDGE_VERSION = 'camera-dual-ai-v1';

let addingItem = false;

function cartFeedback(ok, message, added = false) {
  $w('#html1').postMessage({ action: 'cartResult', ok, message, added });
}

function reference(item) {
  return item.catalogReference || item.source?.catalogReference;
}

function isThisHead(item) {
  const r = reference(item);
  return r?.appId === STORES_APP_ID && r.catalogItemId === PRODUCT_ID;
}

async function addCameraHeads(quantity, buyNow = false) {
  if (addingItem) return;
  quantity = Number(quantity);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 10) {
    cartFeedback(false, 'Select 1 to 10 camera heads for online checkout. Contact us for a larger order.');
    return;
  }
  addingItem = true;
  let added = false;
  const catalogReference = { appId: STORES_APP_ID, catalogItemId: PRODUCT_ID };
  try {
    if (buyNow) {
      // A dedicated cart keeps Buy Now limited to this product and quantity.
      // The visitor's existing shopping cart is left intact.
      const response = await cartV2.createCart({
        catalogItems: [{ catalogReference, quantity }]
      });
      const checkout = await cartV2.getCheckoutUrl(response._id);
      cartFeedback(true, 'Opening checkout for your camera heads...');
      wixLocationFrontend.to(checkout.checkoutUrl);
      return;
    }
    let existing;
    try {
      const response = await currentCartV2.getCurrentCart();
      existing = response.cart;
    } catch (error) {
      // A visitor has no current cart until the first item is added.
      if (error.httpStatus !== 404 && error.status !== 404 &&
          error.details?.httpStatus !== 404) throw error;
    }
    const items = existing?.lineItems || [];
    const match = items.find(isThisHead);
    // Quantity is the target total number of this head in the cart, not an
    // increment, matching the on-page quantity selector's stated behavior.
    if (match) {
      await currentCartV2.updateLineItemsInCurrentCart({
        lineItems: [{ lineItemId: match._id, quantity: { newQuantity: quantity } }]
      });
    } else {
      await currentCartV2.addLineItemsToCurrentCart({
        catalogItems: [{ catalogReference, quantity }]
      });
    }
    added = true;
    cartFeedback(true, `${quantity} camera head${quantity === 1 ? '' : 's'} in your cart. Opening your cart...`, true);
    try {
      wixWindow.trackEvent('AddToCart', { id: PRODUCT_ID, name: PRODUCT_NAME, price: UNIT_PRICE, currency: 'USD', quantity });
    } catch (trackingError) {
      console.warn('Camera head cart tracking unavailable');
    }
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  } catch (error) {
    console.error('Camera head cart failed');
    cartFeedback(false, added ? 'Your camera head was added, but the cart needs review.' :
      'We could not add it to your cart. Please try again or contact us.', added);
  } finally {
    addingItem = false;
  }
}

$w.onReady(function () {
  $w('#html1').onMessage(async (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;

    if (data.action === 'getPurchaseCapabilities') {
      $w('#html1').postMessage({ action: 'purchaseBridgeReady', version: PURCHASE_BRIDGE_VERSION });
      return;
    }

    if (data.action === 'addToCart') {
      await addCameraHeads(data.quantity === undefined ? 1 : data.quantity);
    }

    if (data.action === 'buyNow') {
      await addCameraHeads(data.quantity === undefined ? 1 : data.quantity, true);
    }
  });
});

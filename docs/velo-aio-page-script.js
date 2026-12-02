/**
 * Velo page code for the All-In-One Camera page in Wix Studio.
 *
 * Same pattern as docs/velo-obd-page-script.js (confirmed working 2026-11-11
 * for the OBD II Tracker). Copy this onto the camera's own Wix page.
 *
 * HOW TO USE:
 * 1. In Wix Studio Editor, open the page that embeds accugps_aio_camera.html
 *    as an HTML Component (same approach as the OBD page, not a fresh
 *    native rebuild in the Product Page module, see docs/decisions.md).
 * 2. Click the {} Dev Mode toggle to open the Velo code panel.
 * 3. Open that page's own "Page Code" tab (not a site-level file).
 * 4. Paste this file in. The HTML Component on the page must have element
 *    ID "html1" (set it in the Properties panel if different).
 * 5. Save and Preview with the matching updated HTML. Add to Cart must show
 *    the AIO Pricing Plan, its one-time hardware fee and recurring service.
 *    See docs/handoffs/aio-subscription-cart.md for deployment and checks.
 *
 * All-In-One Camera product ID: 04f6bd52-a9ca-1d5e-8144-5a39b4ff74ae
 * (from Wix Stores Catalog V1, confirmed via ExecuteWixAPI query-products, 2026-11-12)
 */

// Install @wix/ecom in Wix's package manager before deploying this bridge.
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';

const AIO_CAMERA_PRODUCT_ID = '04f6bd52-a9ca-1d5e-8144-5a39b4ff74ae';
const AIO_CAMERA_PLAN_ID = '743ebe94-2ce8-422a-a8a5-25cde638540f';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
// Copied from the working native Pricing Plans cart, December 2, 2026.
// Prices and billing rules are resolved by Wix, never supplied by the iframe.
const AIO_UNIT_PLANS = [
  ['743ebe94-2ce8-422a-a8a5-25cde638540f', 'c3f8a2d1-e54b-4a2c-b3f1-7e2d93a5c8b4'],
  ['4ac952fd-65fe-46a9-9acb-7647f8e91f08', '8dc4366c-aba0-4196-9c39-b6e915c345d9'],
  ['2e2bcc7f-e8e7-4035-a38e-1e69683b2413', 'b3111bf0-c199-4500-b505-4d88d5a3c021'],
  ['f4b2b995-11bb-48be-91c1-d41c8902543d', '0879394c-3106-460f-b56b-c2913e174f56'],
  ['64f76059-3d83-459f-95e9-6644c062f6f1', '58b595de-2078-4e8a-b438-8c3dac047eca'],
  ['bce68aa6-fe86-4bcb-818f-61ea2ddde3da', '139e49e2-a416-4518-bd47-ee488257b020'],
  ['20483f5a-9546-4e8d-a49f-da900945fbe1', 'acc454ea-2225-482c-b41c-568b33145bbb'],
  ['04cf00c2-4342-49c6-9019-d49178a4bbd3', '962d154e-c928-40b1-9862-f022999c37c4'],
  ['2fa8ecb8-0515-450e-ab4c-3d115db791ce', 'e796c274-712a-4d57-be03-7aa6568c4eaa'],
  ['f108f881-9395-4e96-b121-adbefa293fc5', 'd37cc688-f01a-4a2e-8d30-4752ef21e3b8']
];
const AIO_PLAN_REFERENCES = AIO_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3',
  catalogItemId: planId,
  options: { type: 'PLAN', planOptions: { membersOnly: false, pricingVariantId: variantId } }
}));
let addingPlan = false;

function cartFeedback(ok, message, added = false) {
  $w('#html1').postMessage({ action: 'cartResult', ok, message, added });
}

const PURCHASE_BRIDGE_VERSION = 'aio-plans-v3';

async function addCameraPackage(quantity, buyNow = false) {
  if (addingPlan) return;
  quantity = Number(quantity);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > AIO_UNIT_PLANS.length) {
    cartFeedback(false, 'Select 1 to 10 cameras for online checkout. Contact us for a larger order.');
    return;
  }
  addingPlan = true;
  let added = false;
  try {
    if (buyNow) {
      // A dedicated cart keeps Buy Now limited to this product and quantity.
      // The visitor's existing shopping cart is left intact.
      const response = await cartV2.createCart({
        catalogItems: AIO_PLAN_REFERENCES.slice(0, quantity)
          .map(catalogReference => ({ catalogReference, quantity: 1 }))
      });
      // The frontend SDK returns Cart directly, unlike the REST envelope.
      const checkout = await cartV2.getCheckoutUrl(response._id);
      cartFeedback(true, 'Opening checkout for your cameras and monthly subscriptions...');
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
    // Quantity is the target number of AIO cameras for this order, not an
    // increment. Retries fill missing slots without duplicating subscriptions.
    // Existing non-AIO items are preserved. Never accept plan IDs from the iframe.
    const present = new Set(items.filter(item =>
      item.source?.catalogReference?.appId === AIO_PLAN_REFERENCES[0].appId)
      .map(item => item.source.catalogReference.catalogItemId));
    const selected = AIO_PLAN_REFERENCES.slice(0, quantity);
    const selectedIds = new Set(selected.map(ref => ref.catalogItemId));
    const allIds = new Set(AIO_PLAN_REFERENCES.map(ref => ref.catalogItemId));
    const missing = selected.filter(ref => !present.has(ref.catalogItemId));
    const obsoleteIds = items.filter(item => {
      const ref = item.source?.catalogReference;
      return (ref?.appId === STORES_APP_ID && ref.catalogItemId === AIO_CAMERA_PRODUCT_ID) ||
        (ref?.appId === AIO_PLAN_REFERENCES[0].appId &&
          allIds.has(ref.catalogItemId) && !selectedIds.has(ref.catalogItemId));
    }).map(item => item._id);
    if (missing.length) {
      await currentCartV2.addLineItemsToCurrentCart({
        catalogItems: missing.map(catalogReference => ({ catalogReference, quantity: 1 }))
      });
    }
    added = true;
    // Replace legacy hardware-only AIO entries only after the complete plans
    // were added. No other product's items are removed.
    if (obsoleteIds.length) await currentCartV2.removeLineItemsFromCurrentCart(obsoleteIds);
    const totalCameras = quantity;
    cartFeedback(true, `${totalCameras} camera${totalCameras === 1 ? '' : 's'} in your cart, each with a separate monthly subscription. Opening your cart...`, true);
    if (missing.length) {
      try {
        // Preserve the existing hardware-value event. Billing comes from Wix.
        wixWindow.trackEvent('AddToCart', { id: AIO_CAMERA_PRODUCT_ID,
          name: 'AccuGPS All-In-One Camera', price: 187, currency: 'USD', quantity: missing.length });
      } catch (trackingError) {
        console.warn('AIO cart tracking unavailable');
      }
    }
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  } catch (error) {
    // Never fall back to selling hardware without its required subscription.
    console.error('AIO package cart failed');
    cartFeedback(false, added ? 'Your camera plans were added, but the cart needs review. Remove any hardware-only AIO items before checkout.' :
      'We could not add the package. Please try again or contact us.', added);
  } finally {
    addingPlan = false;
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
      await addCameraPackage(data.quantity === undefined ? 1 : data.quantity);
    }

    if (data.action === 'buyNow') {
      await addCameraPackage(data.quantity === undefined ? 1 : data.quantity, true);
    }

    if (data.action === 'scrollTo') {
      try {
        wixWindow.scrollTo(0, data.top);
      } catch (err) {
        console.error('scrollTo failed:', err);
      }
    }

  });
});

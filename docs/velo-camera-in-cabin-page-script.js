/**
 * Velo page code for the In-Cabin HD Camera Head page in Wix Studio.
 * Same pattern as docs/velo-camera-dual-ai-page-script.js: one-time hardware
 * purchase, no Pricing Plan, quantity 1-10.
 *
 * HOW TO USE: see docs/velo-camera-dual-ai-page-script.js for the full
 * step-by-step (Dev Mode, Page Code tab, HTML Component element ID "html1").
 *
 * In-Cabin HD Camera Head product ID: bfc798fb-56d3-816d-f067-e9c253d8b76a
 * (from Wix Stores Catalog V1, docs/handoffs/remaining-pdp-catalog-facts.json,
 * retrieved 2026-11-29; SKU CHD-01-001, slug accugps-in-cabin-hd-cameras)
 *
 * Also add a native-to-custom redirect guard for this product's slug in the
 * shared Product Page Velo file, mirroring OBD/AIO/LTE/Magnetic/T234, so a
 * visit to /product-page/accugps-in-cabin-hd-cameras forwards here.
 */

import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';

const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PRODUCT_ID = 'bfc798fb-56d3-816d-f067-e9c253d8b76a';
const PRODUCT_NAME = 'AccuGPS In-Cabin HD Camera Head';
const UNIT_PRICE = 50;
const PURCHASE_BRIDGE_VERSION = 'camera-in-cabin-v1';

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
      if (error.httpStatus !== 404 && error.status !== 404 &&
          error.details?.httpStatus !== 404) throw error;
    }
    const items = existing?.lineItems || [];
    const match = items.find(isThisHead);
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

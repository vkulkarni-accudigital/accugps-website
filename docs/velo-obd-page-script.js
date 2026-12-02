/** OBD checkout, $60 hardware today and 365 included service days, then $9.99/month/device.
 * Draft saved/synced to Wix page OBD PDP.ldaho.js, component #html1, not yet published.
 * Read docs/handoffs/obd-subscription-cart.md for the catalog price blocker and remaining gaps.
 * Existing AIO and legacy paid subscriptions are not modified.
 */
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PLANS_APP_ID = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
const OBD_PRODUCT_ID = 'd473bb1f-ab95-0657-082f-f0226f7b3fe5';
const OBD_HARDWARE_REFERENCE = {appId: STORES_APP_ID, catalogItemId: OBD_PRODUCT_ID};
const OBD_UNIT_PLANS = [
  [
    "d82fd44a-ca9c-47f8-8b73-6f2bddf01d0a",
    "c3ed7ab3-c91b-4d66-974d-a03cb15d88ee"
  ],
  [
    "84b9519f-f342-4637-a890-476e5370b8f2",
    "170505c4-fe14-4a0c-b79f-ce2f80d63302"
  ],
  [
    "bb029617-bc42-4539-8484-1c85adb1afe0",
    "f83c6f1b-a154-4680-b4c0-48b51e8950e1"
  ],
  [
    "e8c0f768-2aa7-445b-b2b3-1bbf92bef77f",
    "27cd00b4-fc9c-4d0b-9176-074d3dcd8777"
  ],
  [
    "4c01f41e-ae12-478a-804a-8e577834146c",
    "9ab21902-4552-43e7-b3b9-5da4f051ade3"
  ],
  [
    "551ab95a-229e-467c-a29c-a07162647a42",
    "3bf199c5-8425-440a-85fc-0c2f16275530"
  ],
  [
    "d6b989d6-c4a3-435c-b2a9-f7514d5e2220",
    "aee07955-adaa-484d-ad3d-9a7a0242da13"
  ],
  [
    "ca8eb7cf-1988-4919-942d-8ab6d48080ef",
    "798e2cdb-b37b-4592-b356-bc645904238f"
  ],
  [
    "30735141-31c7-467e-9a9b-eb66c1bb9fa3",
    "97d3c4a0-a2b0-4821-b4b5-156d8e5070e0"
  ],
  [
    "bc35209f-f822-4939-9dbe-055671c5f487",
    "d83f8e20-2d90-46bb-b7bb-3d81979f718c"
  ]
];
const OBD_PLAN_REFERENCES = OBD_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: PLANS_APP_ID, catalogItemId: planId,
  options: {type: 'PLAN', planOptions: {membersOnly: false, pricingVariantId: variantId}}
}));
const PURCHASE_BRIDGE_VERSION = 'obd-plans-v1';
let purchasing = false;
function feedback(ok, message, added = false) {
  $w('#html1').postMessage({action: 'cartResult', ok, message, added});
}
function reference(item) {return item.source?.catalogReference;}
function isHardware(item) {const r=reference(item);return r?.appId===STORES_APP_ID && r.catalogItemId===OBD_PRODUCT_ID;}
function validatePackage(cart, quantity) {
  const items=cart?.lineItems || [];
  const hardware=items.filter(isHardware);
  const ids=new Set(OBD_PLAN_REFERENCES.slice(0,quantity).map(r=>r.catalogItemId));
  const plans=items.filter(item=>reference(item)?.appId===PLANS_APP_ID && ids.has(reference(item).catalogItemId));
  if(hardware.length!==1 || hardware[0].quantityInfo?.confirmedQuantity!==quantity ||
      Number(hardware[0].pricing?.unitPrice?.amount)!==60 || plans.length!==quantity) throw Error('OBD package mismatch');
  for(const plan of plans){
    const settings=plan.attributes?.subscriptionInfo?.subscriptionSettings;
    if(plan.quantityInfo?.confirmedQuantity!==1 || Number(plan.pricing?.unitPrice?.amount)!==9.99 ||
        settings?.frequency!=='MONTH' || settings?.interval!==1 ||
        settings?.freeTrialPeriod?.frequency!=='DAY' || settings?.freeTrialPeriod?.interval!==365 ||
        (plan.additionalFees || []).length) throw Error('Included year unavailable');
  }
}
async function purchaseObd(quantity, buyNow=false) {
  if(purchasing)return;
  quantity=Number(quantity);
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>OBD_UNIT_PLANS.length){
    feedback(false,'Select 1 to 10 trackers. Contact AccuGPS for larger orders.');return;
  }
  purchasing=true;
  let added=false;
  try{
    const selected=OBD_PLAN_REFERENCES.slice(0,quantity);
    if(buyNow){
      const cart=await cartV2.createCart({catalogItems:[
        {catalogReference:OBD_HARDWARE_REFERENCE,quantity},
        ...selected.map(catalogReference=>({catalogReference,quantity:1}))
      ]});
      validatePackage(cart,quantity);
      const checkout=await cartV2.getCheckoutUrl(cart._id);
      feedback(true,'Opening checkout with hardware today and your included first year.');
      wixLocationFrontend.to(checkout.checkoutUrl);return;
    }
    let existing;
    try{existing=(await currentCartV2.getCurrentCart()).cart;}
    catch(error){if(error.httpStatus!==404 && error.status!==404 && error.details?.httpStatus!==404)throw error;}
    const items=existing?.lineItems || [];
    const oldRenewalIds=['bcb5da1b-712e-4f11-a0fe-3ce0259d8d98','7eb688d0-41c5-40e3-9f9c-de4089744ea9'];
    if(items.some(i=>reference(i)?.appId===PLANS_APP_ID && oldRenewalIds.includes(reference(i).catalogItemId))) {
      feedback(false,'Your cart has a previous OBD renewal option. Remove it before adding this hardware and service package.');return;
    }
    const hardware=items.filter(isHardware);
    if(hardware.length>1)throw Error('Multiple hardware configurations');
    const present=new Set(items.filter(i=>reference(i)?.appId===PLANS_APP_ID).map(i=>reference(i).catalogItemId));
    const missing=selected.filter(r=>!present.has(r.catalogItemId));
    const additions=[
      ...(!hardware.length?[{catalogReference:OBD_HARDWARE_REFERENCE,quantity}]:[]),
      ...missing.map(catalogReference=>({catalogReference,quantity:1}))
    ];
    if(additions.length)await currentCartV2.addLineItemsToCurrentCart({catalogItems:additions});
    added=true;
    if(hardware.length && hardware[0].quantityInfo?.confirmedQuantity!==quantity)
      await currentCartV2.updateLineItemsInCurrentCart({lineItems:[{lineItemId:hardware[0]._id,quantity:{newQuantity:quantity}}]});
    const selectedIds=new Set(selected.map(r=>r.catalogItemId));
    const allIds=new Set(OBD_PLAN_REFERENCES.map(r=>r.catalogItemId));
    const obsolete=items.filter(i=>reference(i)?.appId===PLANS_APP_ID && allIds.has(reference(i).catalogItemId) && !selectedIds.has(reference(i).catalogItemId)).map(i=>i._id);
    if(obsolete.length)await currentCartV2.removeLineItemsFromCurrentCart(obsolete);
    validatePackage((await currentCartV2.getCurrentCart()).cart,quantity);
    const increase=Math.max(0,quantity-(hardware[0]?.quantityInfo?.confirmedQuantity || 0));
    if(increase){try{wixWindow.trackEvent('AddToCart',{id:OBD_PRODUCT_ID,name:'AccuGPS OBD II Smart Tracker',price:60,currency:'USD',quantity:increase});}catch(error){console.warn('OBD analytics unavailable');}}
    feedback(true,quantity+' trackers in your cart with hardware and separate renewal plans. First 365 service days included.',true);
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  }catch(error){
    console.error('OBD package checkout failed');
    feedback(false,'We could not confirm the complete OBD package and included year. Please try again or contact AccuGPS before checkout.',added);
  }finally{purchasing=false;}
}
$w.onReady(function(){
  $w('#html1').onMessage(async(event)=>{
    const data=event.data;if(!data||typeof data!=='object')return;
    if(data.action==='getPurchaseCapabilities'){$w('#html1').postMessage({action:'purchaseBridgeReady',version:PURCHASE_BRIDGE_VERSION});return;}
    if(data.action==='addToCart')await purchaseObd(data.quantity===undefined?1:data.quantity);
    if(data.action==='buyNow')await purchaseObd(data.quantity===undefined?1:data.quantity,true);
    if(data.action==='scrollTo'){try{wixWindow.scrollTo(0,data.top);}catch(error){console.warn('OBD scroll unavailable');}}
  });
});

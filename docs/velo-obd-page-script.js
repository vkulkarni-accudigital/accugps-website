/** OBD immediate billing: $60 hardware plus $9.99 first month per device.
 * Staged December 3, 2026. Deploy with HTML bridge obd-immediate-v1.
 * Existing paid subscriptions retain their original terms.
 */
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PLANS_APP_ID = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
const OBD_PRODUCT_ID = 'd473bb1f-ab95-0657-082f-f0226f7b3fe5';
const OBD_UNIT_PLANS = [
  [
    "08153d08-d0e6-4c15-9f5a-29b5bc4977b4",
    "ca917d30-7953-4d24-8f99-000000000001"
  ],
  [
    "4bdbd439-8e32-4c70-9530-d667bef11be0",
    "ca917d30-7953-4d24-8f99-000000000002"
  ],
  [
    "8a2d76e9-e427-49f3-9697-6273241e86fd",
    "ca917d30-7953-4d24-8f99-000000000003"
  ],
  [
    "7ee70e76-a337-47e5-a5ae-3360b0aaaa7e",
    "ca917d30-7953-4d24-8f99-000000000004"
  ],
  [
    "179b4a79-4ae9-411e-be28-e19a0d7b8f9a",
    "ca917d30-7953-4d24-8f99-000000000005"
  ],
  [
    "a18a22c0-d783-4aff-a8f2-26541cb1bbaf",
    "ca917d30-7953-4d24-8f99-000000000006"
  ],
  [
    "c6e2b1e8-5de9-46f9-8eeb-1a0fd20aaebf",
    "ca917d30-7953-4d24-8f99-000000000007"
  ],
  [
    "1e5882fb-7529-4c46-9d42-7be29a1e597e",
    "ca917d30-7953-4d24-8f99-000000000008"
  ],
  [
    "fa9fd4cd-eab4-444a-b32c-327ca1143dd8",
    "ca917d30-7953-4d24-8f99-000000000009"
  ],
  [
    "2fa66480-c719-4be0-b3c2-dae0ddfb9fac",
    "ca917d30-7953-4d24-8f99-000000000010"
  ]
];
const LEGACY_OBD_PLAN_IDS = ["d82fd44a-ca9c-47f8-8b73-6f2bddf01d0a", "84b9519f-f342-4637-a890-476e5370b8f2", "bb029617-bc42-4539-8484-1c85adb1afe0", "e8c0f768-2aa7-445b-b2b3-1bbf92bef77f", "4c01f41e-ae12-478a-804a-8e577834146c", "551ab95a-229e-467c-a29c-a07162647a42", "d6b989d6-c4a3-435c-b2a9-f7514d5e2220", "ca8eb7cf-1988-4919-942d-8ab6d48080ef", "30735141-31c7-467e-9a9b-eb66c1bb9fa3", "bc35209f-f822-4939-9dbe-055671c5f487"];
const OBD_PLAN_REFERENCES = OBD_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: PLANS_APP_ID, catalogItemId: planId,
  options: {type: 'PLAN', planOptions: {membersOnly: false, pricingVariantId: variantId}}
}));
const PURCHASE_BRIDGE_VERSION = 'obd-immediate-v1';
let purchasing = false;
function feedback(ok, message, added = false) {
  $w('#html1').postMessage({action: 'cartResult', ok, message, added});
}
function reference(item) {return item.source?.catalogReference;}
function isHardware(item) {const r=reference(item);return r?.appId===STORES_APP_ID && r.catalogItemId===OBD_PRODUCT_ID;}
function validateSelected(cart, quantity, exact = true) {
  const items=cart?.lineItems || [];
  const ids=new Set(OBD_PLAN_REFERENCES.slice(0,quantity).map(r=>r.catalogItemId));
  const allIds=new Set(OBD_PLAN_REFERENCES.map(r=>r.catalogItemId));
  const plans=items.filter(item=>reference(item)?.appId===PLANS_APP_ID && ids.has(reference(item).catalogItemId));
  if(plans.length!==quantity || new Set(plans.map(p=>reference(p).catalogItemId)).size!==quantity) throw Error('Missing device plans');
  if(exact && items.some(item=>isHardware(item) || (reference(item)?.appId===PLANS_APP_ID &&
      (LEGACY_OBD_PLAN_IDS.includes(reference(item).catalogItemId) ||
      (allIds.has(reference(item).catalogItemId) && !ids.has(reference(item).catalogItemId)))))) throw Error('Legacy or surplus OBD items');
  for(const plan of plans){
    const settings=plan.attributes?.subscriptionInfo?.subscriptionSettings;
    const fees=plan.additionalFees || [];
    const expected=OBD_PLAN_REFERENCES.find(r=>r.catalogItemId===reference(plan).catalogItemId);
    if(plan.quantityInfo?.confirmedQuantity!==1 || Number(plan.pricing?.unitPrice?.amount)!==9.99 ||
        reference(plan).options?.planOptions?.pricingVariantId!==expected.options.planOptions.pricingVariantId ||
        settings?.frequency!=='MONTH' || settings?.interval!==1 || settings?.autoRenewal!==true ||
        (settings?.freeTrialPeriod?.interval || 0)!==0 || fees.length!==1 ||
        Number(fees[0].price)!==60 || fees[0].subscriptionCycles!==1) throw Error('OBD billing terms unavailable');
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
        ...selected.map(catalogReference=>({catalogReference,quantity:1}))
      ]});
      validateSelected(cart,quantity);
      const checkout=await cartV2.getCheckoutUrl(cart._id);
      feedback(true,'Opening checkout with hardware and your first month of service.');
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
    const present=new Set(items.filter(i=>reference(i)?.appId===PLANS_APP_ID).map(i=>reference(i).catalogItemId));
    const missing=selected.filter(r=>!present.has(r.catalogItemId));
    if(missing.length)await currentCartV2.addLineItemsToCurrentCart({catalogItems:missing.map(catalogReference=>({catalogReference,quantity:1}))});
    added=true;
    // Confirm replacement plans before removing unpaid legacy cart lines.
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity,false);
    const selectedIds=new Set(selected.map(r=>r.catalogItemId));
    const allIds=new Set(OBD_PLAN_REFERENCES.map(r=>r.catalogItemId));
    const obsolete=items.filter(i=>isHardware(i) || (reference(i)?.appId===PLANS_APP_ID &&
      (LEGACY_OBD_PLAN_IDS.includes(reference(i).catalogItemId) ||
      (allIds.has(reference(i).catalogItemId) && !selectedIds.has(reference(i).catalogItemId))))).map(i=>i._id);
    if(obsolete.length)await currentCartV2.removeLineItemsFromCurrentCart(obsolete);
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity);
    const increase=missing.length;
    if(increase){try{wixWindow.trackEvent('AddToCart',{id:OBD_PRODUCT_ID,name:'AccuGPS OBD II Smart Tracker',price:60,currency:'USD',quantity:increase});}catch(error){console.warn('OBD analytics unavailable');}}
    feedback(true,quantity+' trackers in your cart, each with $60 hardware and $9.99 monthly service starting today.',true);
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  }catch(error){
    console.error('OBD package checkout failed');
    feedback(false,'We could not confirm the complete OBD package. Please review your cart or contact AccuGPS before checkout.',added);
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

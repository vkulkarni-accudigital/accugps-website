/** T234 immediate billing: $60 hardware plus $9.99 first month per device.
 * Staged December 3, 2026. Deploy with HTML bridge t234-immediate-v1.
 * Existing paid subscriptions retain their original terms.
 */
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PLANS_APP_ID = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
const T234_PRODUCT_ID = '27e201d3-4ad6-4d76-acc0-30ae611a8fdf';
const T234_UNIT_PLANS = [
  [
    "17919f11-0b47-4f4e-96ff-c42d75cff08b",
    "a6432390-c17a-47a3-91b7-000000000001"
  ],
  [
    "69bffe14-c108-463a-acc2-cee97375af1b",
    "a6432390-c17a-47a3-91b7-000000000002"
  ],
  [
    "532d57da-2984-4e60-bbdb-8248059a7abf",
    "a6432390-c17a-47a3-91b7-000000000003"
  ],
  [
    "cf3bbefa-9a9d-400d-97e1-de97240107a4",
    "a6432390-c17a-47a3-91b7-000000000004"
  ],
  [
    "580df4f0-ff52-4b18-bb04-8db25be2890d",
    "a6432390-c17a-47a3-91b7-000000000005"
  ],
  [
    "fde64b7e-60a4-4a4c-8475-cfb698d3ecfe",
    "a6432390-c17a-47a3-91b7-000000000006"
  ],
  [
    "4ebcb72b-17e8-4322-9709-1aa8436ed39e",
    "a6432390-c17a-47a3-91b7-000000000007"
  ],
  [
    "779b798d-8aae-4883-9fbb-8c8333e32129",
    "a6432390-c17a-47a3-91b7-000000000008"
  ],
  [
    "0fbb6c48-0b30-4865-ba4c-d0c37074ecb9",
    "a6432390-c17a-47a3-91b7-000000000009"
  ],
  [
    "d390c1c6-a81b-4445-85bf-06413a206b96",
    "a6432390-c17a-47a3-91b7-000000000010"
  ]
];
const LEGACY_T234_PLAN_IDS = [];
const T234_PLAN_REFERENCES = T234_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: PLANS_APP_ID, catalogItemId: planId,
  options: {type: 'PLAN', planOptions: {membersOnly: false, pricingVariantId: variantId}}
}));
const PURCHASE_BRIDGE_VERSION = 't234-immediate-v1';
let purchasing = false;
function feedback(ok, message, added = false) {
  $w('#html7').postMessage({action: 'cartResult', ok, message, added});
}
function reference(item) {return item.source?.catalogReference;}
function isHardware(item) {const r=reference(item);return r?.appId===STORES_APP_ID && r.catalogItemId===T234_PRODUCT_ID;}
function validateSelected(cart, quantity, exact = true) {
  const items=cart?.lineItems || [];
  const ids=new Set(T234_PLAN_REFERENCES.slice(0,quantity).map(r=>r.catalogItemId));
  const allIds=new Set(T234_PLAN_REFERENCES.map(r=>r.catalogItemId));
  const plans=items.filter(item=>reference(item)?.appId===PLANS_APP_ID && ids.has(reference(item).catalogItemId));
  if(plans.length!==quantity || new Set(plans.map(p=>reference(p).catalogItemId)).size!==quantity) throw Error('Missing device plans');
  if(exact && items.some(item=>isHardware(item) || (reference(item)?.appId===PLANS_APP_ID &&
      (LEGACY_T234_PLAN_IDS.includes(reference(item).catalogItemId) ||
      (allIds.has(reference(item).catalogItemId) && !ids.has(reference(item).catalogItemId)))))) throw Error('Legacy or surplus T234 items');
  for(const plan of plans){
    const settings=plan.attributes?.subscriptionInfo?.subscriptionSettings;
    const fees=plan.additionalFees || [];
    const expected=T234_PLAN_REFERENCES.find(r=>r.catalogItemId===reference(plan).catalogItemId);
    if(plan.quantityInfo?.confirmedQuantity!==1 || Number(plan.pricing?.unitPrice?.amount)!==9.99 ||
        reference(plan).options?.planOptions?.pricingVariantId!==expected.options.planOptions.pricingVariantId ||
        settings?.frequency!=='MONTH' || settings?.interval!==1 || settings?.autoRenewal!==true ||
        (settings?.freeTrialPeriod?.interval || 0)!==0 || fees.length!==1 ||
        Number(fees[0].price)!==60 || fees[0].subscriptionCycles!==1) throw Error('T234 billing terms unavailable');
  }
}
async function purchaseT234(quantity, buyNow=false) {
  if(purchasing)return;
  quantity=Number(quantity);
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>T234_UNIT_PLANS.length){
    feedback(false,'Select 1 to 10 trackers. Contact AccuGPS for larger orders.');return;
  }
  purchasing=true;
  let added=false;
  try{
    const selected=T234_PLAN_REFERENCES.slice(0,quantity);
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
    const present=new Set(items.filter(i=>reference(i)?.appId===PLANS_APP_ID).map(i=>reference(i).catalogItemId));
    const missing=selected.filter(r=>!present.has(r.catalogItemId));
    if(missing.length)await currentCartV2.addLineItemsToCurrentCart({catalogItems:missing.map(catalogReference=>({catalogReference,quantity:1}))});
    added=true;
    // Confirm replacement plans before removing unpaid legacy cart lines.
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity,false);
    const selectedIds=new Set(selected.map(r=>r.catalogItemId));
    const allIds=new Set(T234_PLAN_REFERENCES.map(r=>r.catalogItemId));
    const obsolete=items.filter(i=>isHardware(i) || (reference(i)?.appId===PLANS_APP_ID &&
      (LEGACY_T234_PLAN_IDS.includes(reference(i).catalogItemId) ||
      (allIds.has(reference(i).catalogItemId) && !selectedIds.has(reference(i).catalogItemId))))).map(i=>i._id);
    if(obsolete.length)await currentCartV2.removeLineItemsFromCurrentCart(obsolete);
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity);
    const increase=missing.length;
    if(increase){try{wixWindow.trackEvent('AddToCart',{id:T234_PRODUCT_ID,name:'AccuGPS T-234 Asset Tracker',price:60,currency:'USD',quantity:increase});}catch(error){console.warn('T234 analytics unavailable');}}
    feedback(true,quantity+' trackers in your cart, each with $60 hardware and $9.99 monthly service starting today.',true);
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  }catch(error){
    console.error('T234 package checkout failed');
    feedback(false,'We could not confirm the complete T-234 package. Please review your cart or contact AccuGPS before checkout.',added);
  }finally{purchasing=false;}
}
$w.onReady(function(){
  $w('#html7').onMessage(async(event)=>{
    const data=event.data;if(!data||typeof data!=='object')return;
    if(data.action==='getPurchaseCapabilities'){$w('#html7').postMessage({action:'purchaseBridgeReady',version:PURCHASE_BRIDGE_VERSION});return;}
    if(data.action==='addToCart')await purchaseT234(data.quantity===undefined?1:data.quantity);
    if(data.action==='buyNow')await purchaseT234(data.quantity===undefined?1:data.quantity,true);
    if(data.action==='scrollTo'){try{wixWindow.scrollTo(0,data.top);}catch(error){console.warn('T234 scroll unavailable');}}
  });
});

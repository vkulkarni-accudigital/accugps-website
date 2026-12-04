/** LTE immediate billing: $60 hardware plus $9.99 first month per device.
 * Staged December 3, 2026. Deploy with HTML bridge lte-immediate-v1.
 * Existing paid subscriptions retain their original terms.
 */
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PLANS_APP_ID = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
const LTE_PRODUCT_ID = '994f729a-4506-f9fd-72c7-ef59fd375246';
const LTE_UNIT_PLANS = [
  [
    "385846f5-6b73-4b8f-b714-a163a10a4ef8",
    "12c16520-761e-4fe6-9b13-000000000001"
  ],
  [
    "4c51a6db-0cd3-463f-9347-a77cb97c2ce7",
    "12c16520-761e-4fe6-9b13-000000000002"
  ],
  [
    "bc68ed0d-a2aa-45b4-8756-5c843181de47",
    "12c16520-761e-4fe6-9b13-000000000003"
  ],
  [
    "c804ba45-be45-474e-832f-bc47c8ba8984",
    "12c16520-761e-4fe6-9b13-000000000004"
  ],
  [
    "1dd6b56f-c768-40fe-93c5-bbcb96a58eb2",
    "12c16520-761e-4fe6-9b13-000000000005"
  ],
  [
    "c4db85e2-6e14-4594-b45a-b67e17ac0cb1",
    "12c16520-761e-4fe6-9b13-000000000006"
  ],
  [
    "540253ab-a600-453d-845e-f939ce5dfe38",
    "12c16520-761e-4fe6-9b13-000000000007"
  ],
  [
    "3564d874-8d59-464a-89a6-366ca13e706d",
    "12c16520-761e-4fe6-9b13-000000000008"
  ],
  [
    "9728ff20-7451-4b9a-b4c6-6ea336ed0b8e",
    "12c16520-761e-4fe6-9b13-000000000009"
  ],
  [
    "579f0ba8-8681-41a8-96d0-1c63d90f25e4",
    "12c16520-761e-4fe6-9b13-000000000010"
  ]
];
const LEGACY_LTE_PLAN_IDS = [];
const LTE_PLAN_REFERENCES = LTE_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: PLANS_APP_ID, catalogItemId: planId,
  options: {type: 'PLAN', planOptions: {membersOnly: false, pricingVariantId: variantId}}
}));
const PURCHASE_BRIDGE_VERSION = 'lte-immediate-v1';
let purchasing = false;
function feedback(ok, message, added = false) {
  $w('#html7').postMessage({action: 'cartResult', ok, message, added});
}
function reference(item) {return item.source?.catalogReference;}
function isHardware(item) {const r=reference(item);return r?.appId===STORES_APP_ID && r.catalogItemId===LTE_PRODUCT_ID;}
function validateSelected(cart, quantity, exact = true) {
  const items=cart?.lineItems || [];
  const ids=new Set(LTE_PLAN_REFERENCES.slice(0,quantity).map(r=>r.catalogItemId));
  const allIds=new Set(LTE_PLAN_REFERENCES.map(r=>r.catalogItemId));
  const plans=items.filter(item=>reference(item)?.appId===PLANS_APP_ID && ids.has(reference(item).catalogItemId));
  if(plans.length!==quantity || new Set(plans.map(p=>reference(p).catalogItemId)).size!==quantity) throw Error('Missing device plans');
  if(exact && items.some(item=>isHardware(item) || (reference(item)?.appId===PLANS_APP_ID &&
      (LEGACY_LTE_PLAN_IDS.includes(reference(item).catalogItemId) ||
      (allIds.has(reference(item).catalogItemId) && !ids.has(reference(item).catalogItemId)))))) throw Error('Legacy or surplus LTE items');
  for(const plan of plans){
    const settings=plan.attributes?.subscriptionInfo?.subscriptionSettings;
    const fees=plan.additionalFees || [];
    const expected=LTE_PLAN_REFERENCES.find(r=>r.catalogItemId===reference(plan).catalogItemId);
    if(plan.quantityInfo?.confirmedQuantity!==1 || Number(plan.pricing?.unitPrice?.amount)!==9.99 ||
        reference(plan).options?.planOptions?.pricingVariantId!==expected.options.planOptions.pricingVariantId ||
        settings?.frequency!=='MONTH' || settings?.interval!==1 || settings?.autoRenewal!==true ||
        (settings?.freeTrialPeriod?.interval || 0)!==0 || fees.length!==1 ||
        Number(fees[0].price)!==60 || fees[0].subscriptionCycles!==1) throw Error('LTE billing terms unavailable');
  }
}
async function purchaseLte(quantity, buyNow=false) {
  if(purchasing)return;
  quantity=Number(quantity);
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>LTE_UNIT_PLANS.length){
    feedback(false,'Select 1 to 10 trackers. Contact AccuGPS for larger orders.');return;
  }
  purchasing=true;
  let added=false;
  try{
    const selected=LTE_PLAN_REFERENCES.slice(0,quantity);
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
    const allIds=new Set(LTE_PLAN_REFERENCES.map(r=>r.catalogItemId));
    const obsolete=items.filter(i=>isHardware(i) || (reference(i)?.appId===PLANS_APP_ID &&
      (LEGACY_LTE_PLAN_IDS.includes(reference(i).catalogItemId) ||
      (allIds.has(reference(i).catalogItemId) && !selectedIds.has(reference(i).catalogItemId))))).map(i=>i._id);
    if(obsolete.length)await currentCartV2.removeLineItemsFromCurrentCart(obsolete);
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity);
    const increase=missing.length;
    if(increase){try{wixWindow.trackEvent('AddToCart',{id:LTE_PRODUCT_ID,name:'AccuGPS 4G LTE GPS Tracker',price:60,currency:'USD',quantity:increase});}catch(error){console.warn('LTE analytics unavailable');}}
    feedback(true,quantity+' trackers in your cart, each with $60 hardware and $9.99 monthly service starting today.',true);
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  }catch(error){
    console.error('LTE package checkout failed');
    feedback(false,'We could not confirm the complete LTE package. Please review your cart or contact AccuGPS before checkout.',added);
  }finally{purchasing=false;}
}
$w.onReady(function(){
  $w('#html7').onMessage(async(event)=>{
    const data=event.data;if(!data||typeof data!=='object')return;
    if(data.action==='getPurchaseCapabilities'){$w('#html7').postMessage({action:'purchaseBridgeReady',version:PURCHASE_BRIDGE_VERSION});return;}
    if(data.action==='addToCart')await purchaseLte(data.quantity===undefined?1:data.quantity);
    if(data.action==='buyNow')await purchaseLte(data.quantity===undefined?1:data.quantity,true);
    if(data.action==='scrollTo'){try{wixWindow.scrollTo(0,data.top);}catch(error){console.warn('LTE scroll unavailable');}}
  });
});

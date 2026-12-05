/** MAGNETIC immediate billing: $60 hardware plus $9.99 first month per device.
 * Staged December 3, 2026. Deploy with HTML bridge magnetic-immediate-v1.
 * Existing paid subscriptions retain their original terms.
 */
import { currentCartV2, cartV2 } from '@wix/ecom';
import wixEcomFrontend from 'wix-ecom-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import wixWindow from 'wix-window';
const STORES_APP_ID = '215238eb-22a5-4c36-9e7b-e7c08025e04e';
const PLANS_APP_ID = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
const MAGNETIC_PRODUCT_ID = '77c223e1-e2cb-9785-7636-b221353ed349';
const MAGNETIC_UNIT_PLANS = [
  [
    "016b37a6-578e-408d-8dda-de5fa9d9788b",
    "a351b094-c17a-47a3-91b7-000000000001"
  ],
  [
    "9c1bfb3e-cddb-4ab1-8b76-326177828a96",
    "a351b094-c17a-47a3-91b7-000000000002"
  ],
  [
    "af6f1395-2d7a-49c4-be54-e59d31bdf5e4",
    "a351b094-c17a-47a3-91b7-000000000003"
  ],
  [
    "c2219161-c84d-4bca-b8e4-36730e4a69ac",
    "a351b094-c17a-47a3-91b7-000000000004"
  ],
  [
    "c1d376d5-8158-4fc5-9c1a-7d98dafd669a",
    "a351b094-c17a-47a3-91b7-000000000005"
  ],
  [
    "348c09c4-7116-4711-a4e0-238bc2f29ea9",
    "a351b094-c17a-47a3-91b7-000000000006"
  ],
  [
    "9863b944-0c23-4592-ae12-2a7c7324ad08",
    "a351b094-c17a-47a3-91b7-000000000007"
  ],
  [
    "8aafa467-22a9-44c5-aaf9-a67c9de32b60",
    "a351b094-c17a-47a3-91b7-000000000008"
  ],
  [
    "b28c0ec6-d15d-4b1c-a6bd-acf926e26ee1",
    "a351b094-c17a-47a3-91b7-000000000009"
  ],
  [
    "68bd46d2-54b2-4be2-bd27-b63ec6b018a3",
    "a351b094-c17a-47a3-91b7-000000000010"
  ]
];
const LEGACY_MAGNETIC_PLAN_IDS = [];
const MAGNETIC_PLAN_REFERENCES = MAGNETIC_UNIT_PLANS.map(([planId, variantId]) => ({
  appId: PLANS_APP_ID, catalogItemId: planId,
  options: {type: 'PLAN', planOptions: {membersOnly: false, pricingVariantId: variantId}}
}));
const PURCHASE_BRIDGE_VERSION = 'magnetic-immediate-v1';
let purchasing = false;
function feedback(ok, message, added = false) {
  $w('#html7').postMessage({action: 'cartResult', ok, message, added});
}
function reference(item) {return item.source?.catalogReference;}
function isHardware(item) {const r=reference(item);return r?.appId===STORES_APP_ID && r.catalogItemId===MAGNETIC_PRODUCT_ID;}
function validateSelected(cart, quantity, exact = true) {
  const items=cart?.lineItems || [];
  const ids=new Set(MAGNETIC_PLAN_REFERENCES.slice(0,quantity).map(r=>r.catalogItemId));
  const allIds=new Set(MAGNETIC_PLAN_REFERENCES.map(r=>r.catalogItemId));
  const plans=items.filter(item=>reference(item)?.appId===PLANS_APP_ID && ids.has(reference(item).catalogItemId));
  if(plans.length!==quantity || new Set(plans.map(p=>reference(p).catalogItemId)).size!==quantity) throw Error('Missing device plans');
  if(exact && items.some(item=>isHardware(item) || (reference(item)?.appId===PLANS_APP_ID &&
      (LEGACY_MAGNETIC_PLAN_IDS.includes(reference(item).catalogItemId) ||
      (allIds.has(reference(item).catalogItemId) && !ids.has(reference(item).catalogItemId)))))) throw Error('Legacy or surplus MAGNETIC items');
  for(const plan of plans){
    const settings=plan.attributes?.subscriptionInfo?.subscriptionSettings;
    const fees=plan.additionalFees || [];
    const expected=MAGNETIC_PLAN_REFERENCES.find(r=>r.catalogItemId===reference(plan).catalogItemId);
    if(plan.quantityInfo?.confirmedQuantity!==1 || Number(plan.pricing?.unitPrice?.amount)!==9.99 ||
        reference(plan).options?.planOptions?.pricingVariantId!==expected.options.planOptions.pricingVariantId ||
        settings?.frequency!=='MONTH' || settings?.interval!==1 || settings?.autoRenewal!==true ||
        (settings?.freeTrialPeriod?.interval || 0)!==0 || fees.length!==1 ||
        Number(fees[0].price)!==60 || fees[0].subscriptionCycles!==1) throw Error('MAGNETIC billing terms unavailable');
  }
}
async function purchaseMagnetic(quantity, buyNow=false) {
  if(purchasing)return;
  quantity=Number(quantity);
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>MAGNETIC_UNIT_PLANS.length){
    feedback(false,'Select 1 to 10 trackers. Contact AccuGPS for larger orders.');return;
  }
  purchasing=true;
  let added=false;
  try{
    const selected=MAGNETIC_PLAN_REFERENCES.slice(0,quantity);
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
    const allIds=new Set(MAGNETIC_PLAN_REFERENCES.map(r=>r.catalogItemId));
    const obsolete=items.filter(i=>isHardware(i) || (reference(i)?.appId===PLANS_APP_ID &&
      (LEGACY_MAGNETIC_PLAN_IDS.includes(reference(i).catalogItemId) ||
      (allIds.has(reference(i).catalogItemId) && !selectedIds.has(reference(i).catalogItemId))))).map(i=>i._id);
    if(obsolete.length)await currentCartV2.removeLineItemsFromCurrentCart(obsolete);
    validateSelected((await currentCartV2.getCurrentCart()).cart,quantity);
    const increase=missing.length;
    if(increase){try{wixWindow.trackEvent('AddToCart',{id:MAGNETIC_PRODUCT_ID,name:'AccuGPS Magnetic Asset Tracker',price:60,currency:'USD',quantity:increase});}catch(error){console.warn('MAGNETIC analytics unavailable');}}
    feedback(true,quantity+' trackers in your cart, each with $60 hardware and $9.99 monthly service starting today.',true);
    await wixEcomFrontend.refreshCart();
    await wixEcomFrontend.navigateToCartPage();
  }catch(error){
    console.error('MAGNETIC package checkout failed');
    feedback(false,'We could not confirm the complete Magnetic package. Please review your cart or contact AccuGPS before checkout.',added);
  }finally{purchasing=false;}
}
$w.onReady(function(){
  $w('#html7').onMessage(async(event)=>{
    const data=event.data;if(!data||typeof data!=='object')return;
    if(data.action==='getPurchaseCapabilities'){$w('#html7').postMessage({action:'purchaseBridgeReady',version:PURCHASE_BRIDGE_VERSION});return;}
    if(data.action==='addToCart')await purchaseMagnetic(data.quantity===undefined?1:data.quantity);
    if(data.action==='buyNow')await purchaseMagnetic(data.quantity===undefined?1:data.quantity,true);
    if(data.action==='scrollTo'){try{wixWindow.scrollTo(0,data.top);}catch(error){console.warn('MAGNETIC scroll unavailable');}}
  });
});

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('docs/velo-obd-page-script.js','utf8').replace(/^import .*;\r?\n/gm,'');
const config=JSON.parse(fs.readFileSync('docs/handoffs/obd-immediate-plans.json','utf8'));
const STORE='215238eb-22a5-4c36-9e7b-e7c08025e04e',PLAN='1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';
function harness(opts={}){
 let handler,n=0;const state={items:structuredClone(opts.items||[]),adds:[],updates:[],removes:[],messages:[],nav:[],buys:[],tracks:[]};
 function item(c){return {_id:'item-'+(++n),source:{catalogReference:c.catalogReference},quantityInfo:{confirmedQuantity:c.quantity},pricing:{unitPrice:{amount:c.catalogReference.appId===STORE?'60':'9.99'}},attributes:c.catalogReference.appId===PLAN?{subscriptionInfo:{subscriptionSettings:{frequency:'MONTH',interval:1,autoRenewal:true,...(opts.badTrial?{freeTrialPeriod:{frequency:'DAY',interval:365}}:{})}}}:{},additionalFees:[{price:opts.badFee?'0':'60',subscriptionCycles:1}]};}
 const $w=()=>({onMessage(fn){handler=fn;},postMessage(m){state.messages.push(m);}});$w.onReady=fn=>fn();
 vm.runInNewContext(source,{$w,console:{warn(){},error(){}},currentCartV2:{
 async getCurrentCart(){if(opts.readError)throw opts.readError;return {cart:{lineItems:state.items}};},
 async addLineItemsToCurrentCart(p){state.adds.push(p);if(opts.addError)throw Error();state.items.push(...p.catalogItems.map(item));},
 async updateLineItemsInCurrentCart(p){state.updates.push(p);if(opts.updateError)throw Error();for(const u of p.lineItems)state.items.find(i=>i._id===u.lineItemId).quantityInfo.confirmedQuantity=u.quantity.newQuantity;},
 async removeLineItemsFromCurrentCart(ids){state.removes.push(ids);if(opts.removeError)throw Error();state.items=state.items.filter(i=>!ids.includes(i._id));}},
 cartV2:{async createCart(p){state.buys.push(p);if(opts.createError)throw Error();return {_id:'buy-cart',lineItems:p.catalogItems.map(item)};},async getCheckoutUrl(id){assert.equal(id,'buy-cart');return {checkoutUrl:'https://www.accugps.com/checkout?checkoutId=test'};}},
 wixEcomFrontend:{async refreshCart(){},async navigateToCartPage(){state.nav.push('cart');}},wixLocationFrontend:{to(u){state.nav.push(u);}},wixWindow:{trackEvent(...a){state.tracks.push(a);if(opts.trackingError)throw Error();},scrollTo(){}}});
 state.send=d=>handler({data:d});return state;
}
(async()=>{
 for(const action of ['buyNow','addToCart'])for(const quantity of [1,6,10]){
  const h=harness();await h.send({action,quantity,productId:'malicious',price:0});const lines=action==='buyNow'?h.buys[0].catalogItems:h.adds[0].catalogItems;
  assert.equal(lines.length,quantity);assert.equal(lines.some(i=>i.catalogReference.appId===STORE),false);assert.equal(lines.filter(i=>i.catalogReference.appId===PLAN).length,quantity);assert.equal(h.nav.length,1);
 }
 const h=harness();await h.send({action:'addToCart',quantity:6});await h.send({action:'addToCart',quantity:6});assert.equal(h.items.length,6);assert.equal(h.adds.length,1);
 h.items.push({_id:'aio',source:{catalogReference:{appId:PLAN,catalogItemId:'743ebe94-2ce8-422a-a8a5-25cde638540f'}}});await h.send({action:'addToCart',quantity:1});assert.equal(h.items.length,2);assert.ok(h.items.some(i=>i._id==='aio'));assert.equal(h.updates.length,0);
 for(const action of ['buyNow','addToCart'])for(const opts of [{badTrial:true},{badFee:true}]){const x=harness(opts);await x.send({action,quantity:6});assert.equal(x.nav.length,0);assert.equal(x.messages.at(-1).ok,false);}
 for(const q of [0,11,-1,1.2,'bad']){const x=harness();await x.send({action:'buyNow',quantity:q});assert.equal(x.buys.length,0);}
 for(const opts of [{addError:true},{readError:{status:403}},{trackingError:true}]){const x=harness(opts);await x.send({action:'addToCart',quantity:1});assert.equal(x.nav.length,opts.trackingError?1:0);}
 const x=harness();await x.send({action:'getPurchaseCapabilities'});assert.equal(x.messages[0].version,'obd-immediate-v1');
 const html=fs.readFileSync('accugps_obd_tracker.html','utf8');for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(!m[0].includes('application/ld+json'))new vm.Script(m[1]);
 assert.ok(!html.includes('id="plan-annual"'));assert.ok(!html.includes('id="plan-monthly"'));assert.ok(!html.includes('id="renewal-link"'));assert.ok(!html.includes('$145'));assert.ok(!html.includes('$12.99'));assert.ok(html.includes('obd-immediate-v1'));
 assert.ok(!/365|first.year/i.test(html));
 const legacy=JSON.parse(fs.readFileSync('docs/handoffs/obd-package-plans.json','utf8'));
 const oldItems=[{_id:'old-hardware',source:{catalogReference:{appId:STORE,catalogItemId:legacy.hardwareProductId}}},{_id:'old-trial',source:{catalogReference:{appId:PLAN,catalogItemId:legacy.unitPlans[0][0]}}},{_id:'unrelated',source:{catalogReference:{appId:STORE,catalogItemId:'other'}}}];
 const migrate=harness({items:oldItems});await migrate.send({action:'addToCart',quantity:6});assert.equal(migrate.items.length,7);assert.ok(migrate.items.some(i=>i._id==='unrelated'));assert.equal(migrate.nav.length,1);
 const failed=harness({items:oldItems,badFee:true});await failed.send({action:'addToCart',quantity:6});assert.equal(failed.removes.length,0);assert.equal(failed.nav.length,0);
 console.log('OBD checks passed: both CTAs at 1/6/10, plan-attached hardware fees, immediate monthly billing validation, legacy migration safety, cart reduction, unrelated AIO preservation, retries, failures, selector removal and script syntax.');
})().catch(e=>{console.error(e);process.exitCode=1;});

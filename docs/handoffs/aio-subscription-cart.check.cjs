const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const source = fs.readFileSync(path.join(root, 'docs/velo-aio-page-script.js'), 'utf8')
  .replace(/^import .*;\r?\n/gm, '');
const PLAN = '743ebe94-2ce8-422a-a8a5-25cde638540f';
const HARDWARE = '04f6bd52-a9ca-1d5e-8144-5a39b4ff74ae';
const APP = '1522827f-c56c-a5c9-2ac9-00f9e6ae12d3';

function harness(options = {}) {
  const result = { messages: [], adds: [], tracks: [], navigation: 0, refresh: 0, buys: [], removals: [], checkoutUrls: [] };
  let handler;
  const component = { onMessage(fn) { handler = fn; }, postMessage(m) { result.messages.push(m); } };
  const $w = () => component;
  $w.onReady = fn => fn();
  const context = {
    $w, console: {error() {}, warn() {}},
    currentCartV2: {
      async getCurrentCart() {
        if (options.readError) throw options.readError;
        if (options.wait) await options.wait;
        return {cart:{lineItems:options.items || []}};
      },
      async addLineItemsToCurrentCart(payload) {
        result.adds.push(payload);
        if (options.addError) throw Error('service unavailable');
        return {cart:{}};
      },
      async removeLineItemsFromCurrentCart(ids) {
        result.removals.push(ids);
        if (options.removeError) throw Error('removal failed');
      }
    },
    wixEcomFrontend: {
      async refreshCart() { result.refresh++; if (options.refreshError) throw Error('refresh unavailable'); },
      async navigateToCartPage() { result.navigation++; }
    },
    cartV2: {
      async createCart(p) {result.buys.push(p);if(options.createError)throw Error('failed');return {_id:'test-checkout-cart'};},
      async getCheckoutUrl(id) {assert.equal(id,'test-checkout-cart');return {checkoutUrl:'https://www.accugps.com/checkout?checkoutId=test-checkout-cart'};}
    },
    wixLocationFrontend: {to(url) {result.checkoutUrls.push(url);}},
    wixWindow: {trackEvent(...args) {result.tracks.push(args);if(options.trackingError)throw Error('tracking blocked');}}
  };
  vm.runInNewContext(source, context);
  result.send = data => handler({data});
  return result;
}

(async () => {
  let h = harness();
  await h.send({action:'addToCart',quantity:1,productId:'untrusted',price:0});
  const item = h.adds[0].catalogItems[0];
  assert.equal(item.catalogReference.appId, APP);
  assert.equal(item.catalogReference.catalogItemId, PLAN);
  assert.equal(item.catalogReference.options.type, 'PLAN');
  assert.equal(item.quantity, 1);
  assert.equal(h.navigation, 1);
  assert.equal(h.refresh, 1);

  for (const quantity of [0,11,-1,1.5,'bad']) {
    h = harness();await h.send({action:'addToCart',quantity});
    assert.equal(h.adds.length,0);assert.equal(h.messages[0].ok,false);
  }
  h = harness({items:[{source:{catalogReference:{appId:APP,catalogItemId:PLAN}}}]});
  await h.send({action:'addToCart',quantity:1});
  assert.equal(h.adds.length,0);assert.equal(h.navigation,1);assert.equal(h.tracks.length,0);

  h = harness();await h.send({action:'addToCart',quantity:3,productId:'OBD'});
  assert.equal(h.adds[0].catalogItems.length,3);
  assert.equal(new Set(h.adds[0].catalogItems.map(i=>i.catalogReference.catalogItemId)).size,3);
  assert.ok(h.adds[0].catalogItems.every(i=>i.quantity===1&&i.catalogReference.appId===APP));
  assert.equal(h.tracks[0][1].quantity,3);
  h = harness({items:[{source:{catalogReference:{appId:APP,catalogItemId:PLAN}}}]});
  await h.send({action:'addToCart',quantity:3});assert.equal(h.adds[0].catalogItems.length,2);
  assert.ok(h.adds[0].catalogItems.every(i=>i.catalogReference.catalogItemId!==PLAN));
  h = harness();await h.send({action:'addToCart',quantity:10});
  assert.equal(h.adds[0].catalogItems.length,10);
  assert.equal(new Set(h.adds[0].catalogItems.map(i=>i.catalogReference.catalogItemId)).size,10);

  h = harness({items:[{_id:'legacy-hardware',source:{catalogReference:{appId:'215238eb-22a5-4c36-9e7b-e7c08025e04e',catalogItemId:HARDWARE}}},{_id:'obd-preserved',source:{catalogReference:{appId:'215238eb-22a5-4c36-9e7b-e7c08025e04e',catalogItemId:'obd'}}}]});
  await h.send({action:'addToCart',quantity:1});
  assert.equal(h.adds.length,1);assert.deepEqual(Array.from(h.removals[0]),['legacy-hardware']);assert.equal(h.navigation,1);
  h = harness({removeError:true,items:[{_id:'legacy-hardware',source:{catalogReference:{appId:'215238eb-22a5-4c36-9e7b-e7c08025e04e',catalogItemId:HARDWARE}}}]});
  await h.send({action:'addToCart',quantity:6});assert.equal(h.navigation,0);assert.match(h.messages.at(-1).message,/review/);

  let release;const wait = new Promise(resolve => {release=resolve;});
  h = harness({wait});const first=h.send({action:'addToCart',quantity:1});
  await h.send({action:'addToCart',quantity:1});release();await first;
  assert.equal(h.adds.length,1);

  h = harness({addError:true});await h.send({action:'addToCart',quantity:1});
  assert.equal(h.navigation,0);assert.equal(h.messages.at(-1).added,false);
  h = harness({refreshError:true});await h.send({action:'addToCart',quantity:1});
  assert.equal(h.messages.at(-1).added,true);assert.equal(h.navigation,0);
  h = harness({trackingError:true});await h.send({action:'addToCart',quantity:1});
  assert.equal(h.navigation,1);
  h = harness({readError:{httpStatus:404}});await h.send({action:'addToCart',quantity:1});
  assert.equal(h.adds.length,1);
  h = harness({readError:{httpStatus:403}});await h.send({action:'addToCart',quantity:1});
  assert.equal(h.adds.length,0);
  for (const quantity of [1,6,10]) {
    h = harness();await h.send({action:'buyNow',quantity});
    assert.equal(h.buys[0].catalogItems.length,quantity);assert.equal(h.adds.length,0);
    assert.equal(new Set(h.buys[0].catalogItems.map(i=>i.catalogReference.catalogItemId)).size,quantity);
    assert.ok(h.buys[0].catalogItems.every(i=>i.quantity===1&&i.catalogReference.appId===APP));
    assert.equal(h.checkoutUrls.length,1);
  }
  h = harness({createError:true});await h.send({action:'buyNow',quantity:6});assert.equal(h.checkoutUrls.length,0);
  h = harness();await h.send({action:'getPurchaseCapabilities'});assert.equal(h.messages[0].version,'aio-plans-v3');
  await h.send(null);

  const html = fs.readFileSync(path.join(root,'accugps_aio_camera.html'),'utf8');
  for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    if (!match[0].includes('application/ld+json')) new vm.Script(match[1]);
  }
  const cartCode = html.slice(html.indexOf(' var ctaBuy='),html.indexOf(' function reportHeight'));
  const elements = {};
  function element() { return {style:{},hidden:false,textContent:'',disabled:false,handlers:{},setAttribute(){},addEventListener(name,fn){this.handlers[name]=fn;},insertAdjacentElement(){}}; }
  for (const id of ['cta-buy','cta-buy-now','qty-minus','qty-plus']) elements[id]=element();
  const parent = {postMessage(m){ui.sent.push(m);}};
  const ui = {sent:[],listeners:{}};
  const document = {getElementById(id){return elements[id];},createElement(){return element();}};
  const window = {parent,top:{location:{}},setTimeout(fn){ui.timeout=fn;return 1;},clearTimeout(){},setInterval(fn){ui.poll=fn;return 2;},clearInterval(){},addEventListener(name,fn){ui.listeners[name]=fn;}};
  const context = {window,document,qty:1};
  vm.runInNewContext(cartCode,context);
  assert.equal(elements['cta-buy-now'].disabled,true);
  elements['cta-buy-now'].handlers.click();assert.equal(ui.sent.filter(m=>m.action==='buyNow').length,0);
  ui.listeners.message({source:parent,data:{action:'purchaseBridgeReady',version:'old'}});
  assert.equal(elements['cta-buy'].disabled,true);
  ui.listeners.message({source:parent,data:{action:'purchaseBridgeReady',version:'aio-plans-v3'}});
  ui.sent=[];
  elements['cta-buy'].handlers.click();elements['cta-buy'].handlers.click();
  assert.equal(ui.sent.length,1);assert.equal(elements['cta-buy'].disabled,true);
  ui.listeners.message({source:{},data:{action:'cartResult',ok:true}});
  assert.equal(elements['cta-buy'].disabled,true);
  ui.listeners.message({source:parent,data:{action:'cartResult',ok:true,added:true,message:'Added'}});
  assert.equal(elements['cta-buy'].disabled,false);assert.equal(context.viewCart.hidden,false);
  context.qty=3;context.showCameraTotals();elements['cta-buy'].handlers.click();assert.equal(ui.sent.length,2);
  assert.equal(ui.sent[1].quantity,3);assert.equal(elements['cta-buy-now'].disabled,true);
  assert.match(context.cameraTotals.textContent,/\$561 hardware once/);
  assert.match(context.cameraTotals.textContent,/\$81\/month total/);
  ui.listeners.message({source:parent,data:{action:'cartResult',ok:true,added:true,message:'Added'}});
  context.qty=6;context.showCameraTotals();elements['cta-buy-now'].handlers.click();
  assert.equal(ui.sent[2].action,'buyNow');assert.equal(ui.sent[2].quantity,6);
  assert.match(context.cameraTotals.textContent,/\$1122 hardware once/);
  assert.match(context.cameraTotals.textContent,/\$162\/month total/);
  ui.listeners.message({source:parent,data:{action:'cartResult',ok:true,message:'Opening checkout'}});
  context.qty=11;elements['cta-buy'].handlers.click();assert.equal(ui.sent.length,3);
  assert.match(context.cartStatus.textContent,/1 to 10/);
  assert.ok(!cartCode.includes('/pricing-plans'));
  assert.ok(!html.includes("window.top.location.href='https://www.accugps.com/pricing-plans'"));
  console.log('AIO purchase checks passed: both CTA quantities (including 6), separate plans, legacy hardware replacement, unrelated product preservation, duplicate prevention, failures, version handshake, iframe feedback and syntax.');
})().catch(error => {console.error(error);process.exitCode=1;});

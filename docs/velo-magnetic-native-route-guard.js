// Insert at the start of the existing $w.onReady in Product Page.ie8j9.js.
// Preserve the LTE guard and all other existing product behavior.
if (new URL(wixLocationFrontend.url).pathname.replace(/\/+$/, '') === '/product-page/accugps-magnetic-asset-tracker') {
  wixLocationFrontend.to('https://www.accugps.com/accugps-magnetic-asset-tracker');
  return;
}

// Inserted at the start of the first onReady in Product Page.ie8j9.js.
// Preserve existing LTE/Magnetic guards and unrelated product behavior.
if (new URL(wixLocationFrontend.url).pathname.replace(/\/+$/, '') === '/product-page/accugps-t-234-4g-asset-tracker') {
  wixLocationFrontend.to('https://www.accugps.com/accugps-t-234-4g-asset-tracker');
  return;
}

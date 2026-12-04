// Insert at the start of the existing $w.onReady callback in Product Page.ie8j9.js.
// Retain the existing imports and all other product behavior.
// Docs: https://dev.wix.com/docs/velo/apis/wix-location-frontend/to
if (new URL(wixLocationFrontend.url).pathname.replace(/\/+$/, '') === '/product-page/accugps-4g-lte-gps-tracker') {
  wixLocationFrontend.to('https://www.accugps.com/accugps-4g-lte-tracker');
  return;
}

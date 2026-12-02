// Backup copied from the Wix IDE OBD PDP.ldaho.js before the December 2 package draft.
import { cart } from 'wix-stores-frontend';
import wixLocation from 'wix-location';

const OBD_PRODUCT_ID = 'd473bb1f-ab95-0657-082f-f0226f7b3fe5';

$w.onReady(function () {
  $w('#html1').onMessage(async (event) => {
    const data = event.data;
    if (data.action === 'addToCart') {
      const productId = data.productId || OBD_PRODUCT_ID;
      try {
        await cart.addProducts([{ productId: productId, quantity: data.quantity || 1 }]);
        console.log('Added to cart successfully');
        cart.showMiniCart();
      } catch (err) { console.error('Add to cart failed:', err); }
    }
    if (data.action === 'buyNow') {
      const productId = data.productId || OBD_PRODUCT_ID;
      try {
        await cart.addProducts([{ productId: productId, quantity: data.quantity || 1 }]);
        wixLocation.to('/checkout');
      } catch (err) {
        console.error('Buy now failed:', err);
        cart.showMiniCart();
      }
    }
    if (data.action === 'scrollTo') {
      try {
        const iframePos = $w('#html1').getPosition();
        window.scrollTo({ top: iframePos.y + data.top, behavior: 'smooth' });
      } catch (err) { console.error('scrollTo failed:', err); }
    }
    if (data.action === 'setHeight') { $w('#html1').height = data.height; }
  });
});

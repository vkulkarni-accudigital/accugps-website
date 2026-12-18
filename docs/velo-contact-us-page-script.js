// Wix Velo PAGE code for the new Contact Us page (replaces native /customer-care).
// Bridges the embedded HTML form (accugps_contact_us.html) to the backend.
// Set HTML_ID to the actual HTML Component's id once placed in Studio.
import { submitContactUsRequest } from 'backend/contactUs.web';

const HTML_ID = '#html1';

$w.onReady(() => {
  const frame = $w(HTML_ID);
  const ready = () => frame.postMessage({ action: 'contactFormReady' });
  ready(); // the embed also polls with contactFormHello until it gets this

  frame.onMessage(async (event) => {
    const msg = event.data || {};
    if (msg.action === 'contactFormHello') return ready();
    if (msg.action !== 'contactUsRequest') return;
    let ok = false;
    try {
      ok = (await submitContactUsRequest(msg.data)).ok === true;
    } catch (err) {
      console.error('contactUsRequest failed', err);
    }
    frame.postMessage({ action: 'contactFormResult', ok });
  });
});

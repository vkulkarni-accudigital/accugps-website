// Wix Velo PAGE code for the new Contact Us page (replaces native /customer-care).
// Bridges the embedded HTML form (accugps_contact_us.html) to the backend, and
// keeps feeding the existing Zoho CRM attribution pipeline the native page used
// (field__* keys + UTMs from wix-storage), so lead attribution keeps working.
// Set HTML_ID to the actual HTML Component's id once placed in Studio (observed as #html7).
import { local } from 'wix-storage';
import { submitContactUsRequest } from 'backend/contactUs.web';
import { sendAttribution } from 'backend/zoho.web';

const HTML_ID = '#html7';

function buildAttributionPayload(data) {
  let utms = {};
  try {
    const raw = local.getItem('accu_utms');
    if (raw) utms = JSON.parse(raw);
  } catch (_) {}

  return {
    data: {
      contact: {
        email: data.email,
        name: { first: data.firstName, last: data.lastName },
        company: data.company,
        phone: data.phone,
      },
      // field__ format, matching the Zoho Flow's existing field mappings
      field__email_5139: data.email,
      field__first_name_abae: data.firstName,
      field__last_name_d97c: data.lastName,
      field__phone_4c77: data.phone,
      field__company_name_7636: data.company,
      field__company_website: data.website,
      field__long_answer_3524: data.about,
      field__fleet_size: data.fleetSize,
      field__utm_source: utms.utm_source || '',
      field__utm_medium: utms.utm_medium || '',
      field__utm_campaign: utms.utm_campaign || '',
      field__gclid: utms.gclid || '',
      field__fbclid: utms.fbclid || '',
      formName: 'Contact us',
    },
  };
}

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

    // Fire-and-forget: keep feeding the existing Zoho attribution pipeline,
    // same as the native form did. Does not block the user-facing result.
    const payload = buildAttributionPayload(msg.data);
    sendAttribution(payload)
      .then((r) => console.log('[AccuGPS Attribution] Sent, status:', r.status))
      .catch((e) => console.error('[AccuGPS Attribution] Failed:', e));
  });
});

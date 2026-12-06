// Wix Velo PAGE code for the AI plugin page (draft, NOT installed or published).
// Bridges the embedded HTML form (concepts/accugps_ai_plugin_v1.html) to the backend.
// Set HTML_ID to the page's HTML component ID in Studio before installing.
import { submitPluginBetaRequest } from 'backend/pluginBeta.web';

const HTML_ID = '#html1';

$w.onReady(() => {
  const frame = $w(HTML_ID);
  const ready = () => frame.postMessage({ action: 'pluginFormReady' });
  ready(); // the embed also polls with pluginFormHello until it gets this

  frame.onMessage(async (event) => {
    const msg = event.data || {};
    if (msg.action === 'pluginFormHello') return ready();
    if (msg.action !== 'pluginBetaRequest') return;
    let ok = false;
    try {
      ok = (await submitPluginBetaRequest(msg.data)).ok === true;
    } catch (err) {
      console.error('pluginBetaRequest failed', err);
    }
    frame.postMessage({ action: 'pluginFormResult', ok });
  });
});

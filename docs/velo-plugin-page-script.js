// Wix Velo PAGE code for the AI plugin page (Studio page AI Plugin, /ai-plugin, page id eowwl).
// Bridges the embedded HTML form (concepts/accugps_ai_plugin_v1.html) to the backend.
// HTML component #html7 loads accugps_ai_plugin.html from GitHub Pages.
import { submitPluginBetaRequest } from 'backend/pluginBeta.web';

const HTML_ID = '#html7';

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

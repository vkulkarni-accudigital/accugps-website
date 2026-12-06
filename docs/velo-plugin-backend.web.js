// Wix Velo BACKEND web module: backend/pluginBeta.web.js
// Validates the AI plugin beta request server-side (the browser message can be forged),
// stores it in the CMS collection PluginBetaRequests, and creates a Wix CRM contact.
// Built-in Velo modules only (no npm packages to install).
// CMS collection "PluginBetaRequests", text fields:
//   name, company, email, phone, fleet, customer, plan, assistant, notes, status
// Collection permissions: visitors/members none (writes below use suppressAuth).
import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { contacts } from 'wix-crm-backend';

const ENUMS = {
  fleet: ['1-20', '21-50', '51-100', '101+'],
  customer: ['Yes', 'Not yet'],
  plan: ['Connect beta', 'Intelligence waitlist', 'Both'],
  assistant: ['ChatGPT', 'Claude', 'Not sure yet'],
};
const LIMITS = { name: 80, company: 100, email: 120, phone: 30, notes: 600 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(raw) {
  const d = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const k of [...Object.keys(LIMITS), ...Object.keys(ENUMS)]) {
    out[k] = String(d[k] ?? '').trim().slice(0, LIMITS[k] || 40);
  }
  if (!out.name || !out.company || !EMAIL.test(out.email)) return null;
  for (const [k, allowed] of Object.entries(ENUMS)) if (!allowed.includes(out[k])) return null;
  return out;
}

export const submitPluginBetaRequest = webMethod(Permissions.Anyone, async (raw) => {
  const item = clean(raw);
  if (!item) return { ok: false };
  await wixData.insert('PluginBetaRequests', { ...item, status: 'New' }, { suppressAuth: true });

  const [first, ...rest] = item.name.split(/\s+/);
  const info = {
    name: { first, last: rest.join(' ') },
    company: item.company,
    emails: [{ tag: 'WORK', email: item.email }],
  };
  if (item.phone) info.phones = [{ tag: 'UNTAGGED', phone: item.phone }];
  try {
    // Fails harmlessly if the email already belongs to a contact; the request is still stored.
    await contacts.createContact(info, { allowDuplicates: false, suppressAuth: true });
  } catch (err) {
    console.warn('Contact not created; request is still stored', err?.message);
  }
  return { ok: true };
});

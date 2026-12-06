// Wix Velo BACKEND web module: backend/pluginBeta.web.js (draft, NOT installed or published).
// Validates the AI plugin beta request server-side (the browser message can be forged),
// stores it in the CMS collection PluginBetaRequests, and creates a Wix CRM contact.
// Packages (Wix package manager): @wix/web-methods, @wix/essentials, @wix/data, @wix/crm
// CMS collection "PluginBetaRequests", text fields:
//   name, company, email, phone, fleet, customer, plan, assistant, notes, status
// Collection permissions: all Admin only (writes below use auth.elevate).
import { Permissions, webMethod } from '@wix/web-methods';
import { auth } from '@wix/essentials';
import { items } from '@wix/data';
import { contacts } from '@wix/crm';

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

const insertItem = auth.elevate(items.insert);
const createContact = auth.elevate(contacts.createContact);

export const submitPluginBetaRequest = webMethod(Permissions.Anyone, async (raw) => {
  const item = clean(raw);
  if (!item) return { ok: false };
  await insertItem('PluginBetaRequests', { ...item, status: 'New' });

  const [first, ...rest] = item.name.split(/\s+/);
  const info = {
    name: { first, last: rest.join(' ') },
    company: item.company,
    emails: { items: [{ tag: 'WORK', email: item.email }] },
  };
  if (item.phone) info.phones = { items: [{ tag: 'UNTAGGED', phone: item.phone }] };
  try {
    await createContact(info); // fails harmlessly if the email already belongs to a contact
  } catch (err) {
    console.warn('Contact not created; request is still stored', err?.message);
  }
  return { ok: true };
});

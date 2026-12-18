// Wix Velo BACKEND web module: backend/contactUs.web.js
// Validates the Contact Us submission server-side (the browser message can be forged),
// stores it in the CMS collection ContactUsRequests, and creates a Wix CRM contact.
// Built-in Velo modules only (no npm packages to install).
// CMS collection "ContactUsRequests", text fields:
//   firstName, lastName, email, phone, company, website, about, fleetSize, status
// Collection permissions: visitors/members none (writes below use suppressAuth).
import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { contacts } from 'wix-crm-backend';

const REQUIRED = ['firstName', 'lastName', 'email', 'phone', 'about'];
const LIMITS = {
  firstName: 50, lastName: 50, email: 120, phone: 30,
  company: 100, website: 200, about: 1000, fleetSize: 10,
};
const FLEET_SIZES = ['', '0-9', '10-19', '20-40', '40+'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(raw) {
  const d = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const k of Object.keys(LIMITS)) out[k] = String(d[k] ?? '').trim().slice(0, LIMITS[k]);
  for (const k of REQUIRED) if (!out[k]) return null;
  if (!EMAIL.test(out.email)) return null;
  if (!FLEET_SIZES.includes(out.fleetSize)) return null;
  return out;
}

export const submitContactUsRequest = webMethod(Permissions.Anyone, async (raw) => {
  const item = clean(raw);
  if (!item) return { ok: false };
  await wixData.insert('ContactUsRequests', { ...item, status: 'New' }, { suppressAuth: true });

  const info = {
    name: { first: item.firstName, last: item.lastName },
    emails: [{ tag: 'WORK', email: item.email }],
    phones: [{ tag: 'UNTAGGED', phone: item.phone }],
  };
  if (item.company) info.company = item.company;
  try {
    // Fails harmlessly if the email already belongs to a contact; the request is still stored.
    await contacts.createContact(info, { allowDuplicates: false, suppressAuth: true });
  } catch (err) {
    console.warn('Contact not created; request is still stored', err?.message);
  }
  return { ok: true };
});

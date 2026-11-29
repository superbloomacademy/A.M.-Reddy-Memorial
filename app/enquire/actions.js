'use server';

import { z } from 'zod';
import { checkFormToken, clientIp, hashIp, rateLimit, referenceNumber, verifyTurnstile } from '@/lib/security';
import { save, notify } from '@/lib/store';

const LEVELS = ['Diploma', 'B.Tech', 'B.Tech (Lateral entry)', 'M.Tech'];
const ENTRANCE = ['AP EAPCET', 'AP POLYCET', 'AP ECET', 'AP PGECET', 'GATE', 'Management quota', 'Not yet decided'];

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter the student’s full name.').max(80).regex(/^[\p{L} .'-]+$/u, 'Use letters only.'),
  phone: z.string().trim().transform((s) => s.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')).pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.')),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email address.').max(120)]),
  level: z.enum(LEVELS, { errorMap: () => ({ message: 'Choose a programme level.' }) }),
  branch: z.string().trim().min(2, 'Choose a branch.').max(100),
  entrance: z.enum(ENTRANCE, { errorMap: () => ({ message: 'Choose an option.' }) }),
  rank: z.union([z.literal(''), z.string().trim().regex(/^\d{1,7}$/, 'Rank must be a number.')]),
  district: z.string().trim().min(2, 'Enter your district.').max(60),
  town: z.string().trim().max(80),
  consent: z.literal('yes', { errorMap: () => ({ message: 'Please agree so we can contact you.' }) }),
});

export async function submitEnquiry(prev, formData) {
  const fields = Object.fromEntries(['name', 'phone', 'email', 'level', 'branch', 'entrance', 'rank', 'district', 'town', 'consent'].map((k) => [k, String(formData.get(k) ?? '')]));

  // 1. Bot checks: honeypot, signed render time, Turnstile, rate limits.
  if (formData.get('website')) return { ok: true, ref: referenceNumber('ENQ') }; // silently drop bots
  if (!checkFormToken(formData.get('_t'))) return { ok: false, message: 'The form expired or was sent too quickly. Please try again.', fields };
  const ip = await clientIp();
  if (!(await verifyTurnstile(formData.get('cf-turnstile-response'), ip))) return { ok: false, message: 'Please complete the verification check.', fields };
  if (!(await rateLimit(`enq:ip:${ip}`, 5, 10 * 60 * 1000))) return { ok: false, message: 'Too many enquiries from this connection. Please call +91 95502 54554.', fields };

  // 2. Validate on the server (never trust the browser).
  const parsed = schema.safeParse(fields);
  if (!parsed.success) {
    return { ok: false, message: 'Please correct the highlighted fields.', errors: parsed.error.flatten().fieldErrors, fields };
  }
  const data = parsed.data;
  if (!(await rateLimit(`enq:phone:${data.phone}`, 3, 24 * 60 * 60 * 1000))) {
    return { ok: true, ref: null, message: 'We already have your enquiry. Our team will call you shortly.' };
  }

  // 3. Store (personal fields encrypted at rest when a key is configured).
  const ref = referenceNumber('ENQ');
  try {
    await save(
      'enquiries',
      { ref, ...data, consentAt: new Date().toISOString(), ipHash: hashIp(ip), createdAt: new Date().toISOString(), status: 'new' },
      ['name', 'phone', 'email']
    );
  } catch (err) {
    console.error('enquiry save failed', err);
    return { ok: false, message: 'Sorry, we could not send your enquiry just now. Please try again, or call us on +91 95502 54554.', fields };
  }
  // A failed staff notification must not lose a saved enquiry.
  await notify(`New admission enquiry ${ref}: ${data.level} / ${data.branch}`, `A new enquiry (${ref}) was received for ${data.level} – ${data.branch} from ${data.district}. Open the admissions dashboard to view contact details.`).catch((err) => console.error('enquiry notify failed', err));

  return { ok: true, ref, name: data.name.split(' ')[0] };
}

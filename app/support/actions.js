'use server';

import { z } from 'zod';
import { checkFormToken, clientIp, hashIp, rateLimit, referenceNumber, verifyTurnstile } from '@/lib/security';
import { save, saveUpload, notify } from '@/lib/store';

const CATEGORIES = [
  'Academic / teaching',
  'Examination / results',
  'Fees / scholarship',
  'Hostel / canteen / transport',
  'Infrastructure / facilities',
  'Discrimination (SC/ST cell)',
  'Ragging',
  'Sexual harassment (ICC)',
  'Other',
];

const schema = z.object({
  role: z.enum(['Student', 'Parent', 'Staff', 'Other'], { errorMap: () => ({ message: 'Choose who you are.' }) }),
  name: z.string().trim().min(2, 'Enter your name.').max(80),
  rollNo: z.string().trim().max(20).regex(/^[A-Za-z0-9/-]*$/, 'Letters and numbers only.'),
  phone: z.string().trim().transform((s) => s.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')).pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.')),
  email: z.string().trim().email('Enter a valid email so we can update you.').max(120),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: 'Choose a category.' }) }),
  subject: z.string().trim().min(5, 'Add a short subject.').max(120),
  description: z.string().trim().min(30, 'Please describe the grievance (at least 30 characters).').max(4000),
  consent: z.literal('yes', { errorMap: () => ({ message: 'Please confirm the declaration.' }) }),
});

// Vercel rejects request bodies over 4.5 MB, and the rest of the form needs room too.
const MAX_FILE = 3 * 1024 * 1024;
/** Verify file type from its first bytes (magic numbers), never from the name. */
function sniff(buf) {
  if (buf.subarray(0, 5).toString() === '%PDF-') return 'pdf';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  return null;
}

export async function submitGrievance(prev, formData) {
  const keys = ['role', 'name', 'rollNo', 'phone', 'email', 'category', 'subject', 'description', 'consent'];
  const fields = Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? '')]));

  if (formData.get('website')) return { ok: true, ref: referenceNumber('GRV') };
  if (!checkFormToken(formData.get('_t'), 5000)) return { ok: false, message: 'The form expired or was sent too quickly. Please try again.', fields };
  const ip = await clientIp();
  if (!(await verifyTurnstile(formData.get('cf-turnstile-response'), ip))) return { ok: false, message: 'Please complete the verification check.', fields };
  if (!(await rateLimit(`grv:ip:${ip}`, 3, 30 * 60 * 1000))) return { ok: false, message: 'Too many submissions. Please try again later or contact the grievance cell directly.', fields };

  const parsed = schema.safeParse(fields);
  if (!parsed.success) return { ok: false, message: 'Please correct the highlighted fields.', errors: parsed.error.flatten().fieldErrors, fields };

  // Optional attachment
  let attachment = null;
  const file = formData.get('attachment');
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > MAX_FILE) return { ok: false, message: 'Attachment must be 3 MB or smaller.', errors: { attachment: ['Max 3 MB.'] }, fields };
    const buf = Buffer.from(await file.arrayBuffer());
    const type = sniff(buf);
    if (!type) return { ok: false, message: 'Attachment must be a PDF, JPG or PNG file.', errors: { attachment: ['PDF, JPG or PNG only.'] }, fields };
    // Random name, private folder outside /public. Production: private object storage + signed URLs.
    try {
      attachment = { key: await saveUpload(buf, type), type, bytes: buf.length };
    } catch (err) {
      console.error('grievance attachment save failed', err);
      return { ok: false, message: 'Sorry, we could not save your attachment just now. Please try again, or call the college office on 08647 247190.', fields };
    }
  }

  const ref = referenceNumber('GRV');
  const d = parsed.data;
  try {
    await save(
      'grievances',
      { ref, ...d, attachment, ipHash: hashIp(ip), createdAt: new Date().toISOString(), status: 'received' },
      ['name', 'phone', 'email', 'rollNo', 'description', 'subject']
    );
  } catch (err) {
    console.error('grievance save failed', err);
    return { ok: false, message: 'Sorry, we could not save your grievance just now. Please try again in a few minutes, or call the college office on 08647 247190.', fields };
  }
  // A failed staff notification must not lose a saved grievance.
  await notify(`New grievance ${ref} (${d.category})`, `A new grievance (${ref}) in category "${d.category}" was submitted by a ${d.role.toLowerCase()}. Open the grievance register to view details.`).catch((err) => console.error('grievance notify failed', err));
  return { ok: true, ref };
}

'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { submitGrievance } from '@/app/support/actions';
import { Field, inputCls, describedBy } from './Field';
import Turnstile from './Turnstile';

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

export default function GrievanceForm({ token, nonce }) {
  const [state, action, pending] = useActionState(submitGrievance, null);
  const f = state?.fields || {};
  const e = state?.errors || {};
  const [category, setCategory] = useState(f.category || '');
  const [count, setCount] = useState((f.description || '').length);
  const msgRef = useRef(null);
  useEffect(() => {
    if (state && !state.ok) msgRef.current?.focus();
  }, [state]);

  if (state?.ok) {
    return (
      <div className="cut-corner border border-leaf-600 bg-leaf-50 p-8" role="status">
        <CheckCircle2 className="h-10 w-10 text-leaf-600" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl font-bold">Grievance received</h2>
        <p className="mt-2">
          Your reference number is <span className="rounded bg-surface px-2 py-1 font-mono font-bold">{state.ref}</span>. Please keep it for follow-up. The Grievance Redressal
          Committee will contact you by email or phone.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      {state && !state.ok && (
        <div ref={msgRef} tabIndex={-1} role="alert" className="rounded-md border border-ribbon-600 bg-ribbon-50 p-4 font-medium text-accent">
          {state.message}
        </div>
      )}
      <input type="hidden" name="_t" value={token} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="role" label="I am a" required error={e.role?.[0]}>
          <select id="role" name="role" defaultValue={f.role} required className={inputCls(e.role)} aria-invalid={!!e.role}>
            <option value="">Choose…</option>
            {['Student', 'Parent', 'Staff', 'Other'].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field id="rollNo" label="Roll number / staff ID" error={e.rollNo?.[0]}>
          <input id="rollNo" name="rollNo" defaultValue={f.rollNo} maxLength={20} className={inputCls(e.rollNo)} aria-invalid={!!e.rollNo} />
        </Field>
        <Field id="name" label="Full name" required error={e.name?.[0]}>
          <input id="name" name="name" defaultValue={f.name} autoComplete="name" maxLength={80} required className={inputCls(e.name)} aria-invalid={!!e.name} />
        </Field>
        <Field id="phone" label="Mobile number" required error={e.phone?.[0]}>
          <input id="phone" name="phone" type="tel" inputMode="numeric" defaultValue={f.phone} autoComplete="tel-national" maxLength={14} required className={inputCls(e.phone)} aria-invalid={!!e.phone} />
        </Field>
        <Field id="email" label="Email" required error={e.email?.[0]}>
          <input id="email" name="email" type="email" defaultValue={f.email} autoComplete="email" maxLength={120} required className={inputCls(e.email)} aria-invalid={!!e.email} />
        </Field>
        <Field id="category" label="Category" required error={e.category?.[0]}>
          <select id="category" name="category" value={category} onChange={(ev) => setCategory(ev.target.value)} required className={inputCls(e.category)} aria-invalid={!!e.category}>
            <option value="">Choose…</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      {(category === 'Ragging' || category === 'Sexual harassment (ICC)') && (
        <div className="flex gap-3 rounded-md border border-gold-500 bg-gold-300/20 p-4 text-[15px]" role="note">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-ribbon-600" aria-hidden="true" />
          <p>
            {category === 'Ragging' ? (
              <>
                If you are in danger, call the <strong>national anti-ragging helpline 1800-180-5522</strong> (24×7) or the women helpline <strong>+91 95502 54554</strong>. See the{' '}
                <Link href="/support#anti-ragging" className="font-semibold underline">Anti-Ragging Committee</Link> page.
              </>
            ) : (
              <>
                Complaints of sexual harassment go confidentially to the{' '}
                <Link href="/support#icc" className="font-semibold underline">Internal Complaints Committee</Link>. Women helpline: <strong>+91 95502 54554</strong>.
              </>
            )}
          </p>
        </div>
      )}

      <Field id="subject" label="Subject" required error={e.subject?.[0]}>
        <input id="subject" name="subject" defaultValue={f.subject} maxLength={120} required className={inputCls(e.subject)} aria-invalid={!!e.subject} />
      </Field>
      <Field id="description" label="Describe your grievance" required hint={`${count}/4000 characters. Include dates, places and people involved.`} error={e.description?.[0]}>
        <textarea
          id="description"
          name="description"
          defaultValue={f.description}
          rows={7}
          maxLength={4000}
          required
          onChange={(ev) => setCount(ev.target.value.length)}
          className={`${inputCls(e.description)} h-auto py-3`}
          aria-invalid={!!e.description}
          aria-describedby={describedBy('description', true, e.description)}
        />
      </Field>
      <Field id="attachment" label="Supporting document" hint="PDF, JPG or PNG, max 5 MB." error={e.attachment?.[0]}>
        <input
          id="attachment"
          name="attachment"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-ink-900 file:px-4 file:py-2.5 file:font-semibold file:text-white"
          aria-describedby={describedBy('attachment', true, e.attachment)}
        />
      </Field>
      <label className="flex items-start gap-3 text-[15px]">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--ribbon-600)]" aria-invalid={!!e.consent} />
        <span>
          I declare that the information given is true. I understand it will be shared only with the relevant committee, as described in the{' '}
          <Link href="/privacy-policy" className="font-semibold text-accent underline">privacy policy</Link>. <span className="text-accent" aria-hidden="true">*</span>
          {e.consent && <span className="mt-1 block text-sm font-medium text-accent">{e.consent[0]}</span>}
        </span>
      </label>
      <Turnstile nonce={nonce} />
      <button type="submit" disabled={pending} className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-ink-900 px-8 text-lg font-semibold text-white hover:bg-ink-700 disabled:opacity-70">
        {pending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {pending ? 'Submitting…' : 'Submit grievance'}
      </button>
    </form>
  );
}

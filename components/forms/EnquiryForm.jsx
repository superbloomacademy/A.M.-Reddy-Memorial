'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { submitEnquiry } from '@/app/enquire/actions';
import { Field, inputCls, describedBy } from './Field';
import Turnstile from './Turnstile';

const BRANCHES = {
  Diploma: ['Civil Engineering', 'Electrical & Electronics Engineering', 'Mechanical Engineering', 'Electronics & Communication Engineering', 'Computer Engineering'],
  'B.Tech': [
    'Computer Science & Engineering',
    'CSE – Artificial Intelligence & Machine Learning',
    'CSE – Data Science',
    'Artificial Intelligence & Robotics',
    'Cyber Security',
    'Electronics & Communication Engineering',
    'Electrical & Electronics Engineering',
    'Civil Engineering',
    'Mechanical Engineering',
    'Agricultural Engineering',
  ],
  'M.Tech': ['Transportation Engineering', 'Computer Science & Engineering', 'VLSI'],
};
BRANCHES['B.Tech (Lateral entry)'] = BRANCHES['B.Tech'];
const ENTRANCE = ['AP EAPCET', 'AP POLYCET', 'AP ECET', 'AP PGECET', 'GATE', 'Management quota', 'Not yet decided'];

export default function EnquiryForm({ token, defaultBranch = '', nonce }) {
  const [state, action, pending] = useActionState(submitEnquiry, null);
  const f = state?.fields || {};
  const e = state?.errors || {};
  const guessLevel = defaultBranch && BRANCHES['M.Tech'].includes(defaultBranch) && !BRANCHES['B.Tech'].includes(defaultBranch) ? 'M.Tech' : defaultBranch ? 'B.Tech' : '';
  const [level, setLevel] = useState(f.level || guessLevel);
  const msgRef = useRef(null);

  useEffect(() => {
    if (state && !state.ok) msgRef.current?.focus();
  }, [state]);

  if (state?.ok) {
    return (
      <div className="cut-corner border border-leaf-600 bg-leaf-50 p-8" role="status" aria-live="polite">
        <CheckCircle2 className="h-10 w-10 text-leaf-600" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl font-bold">{state.name ? `Thank you, ${state.name}.` : 'Thank you.'}</h2>
        <p className="mt-2 text-lg">{state.message || 'Our admissions team will call you within one working day.'}</p>
        {state.ref && (
          <p className="mt-4">
            Your reference number: <span className="rounded bg-surface px-2 py-1 font-mono font-bold">{state.ref}</span>
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://wa.me/919550254554" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-ink-900 px-5 py-3 font-semibold text-white">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
          </a>
          <Link href="/courses" className="inline-flex items-center rounded-md border border-ink-700 px-5 py-3 font-semibold">
            Explore programmes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-8">
      {state && !state.ok && (
        <div ref={msgRef} tabIndex={-1} role="alert" className="rounded-md border border-ribbon-600 bg-ribbon-50 p-4 font-medium text-accent">
          {state.message}
        </div>
      )}
      <input type="hidden" name="_t" value={token} />
      {/* Honeypot: hidden from people, filled by bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="space-y-5">
        <legend className="title-block mb-2 text-accent">Step 1 · Student details</legend>
        <Field id="name" label="Student's full name" required error={e.name?.[0]}>
          <input id="name" name="name" defaultValue={f.name} autoComplete="name" required maxLength={80} className={inputCls(e.name)} aria-invalid={!!e.name} aria-describedby={describedBy('name', null, e.name)} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="phone" label="Mobile number" required hint="10-digit number. We'll call you on this." error={e.phone?.[0]}>
            <div className="flex">
              <span className="flex h-12 items-center rounded-l-md border border-r-0 border-line bg-surface-2 px-3 font-mono text-sm">+91</span>
              <input id="phone" name="phone" type="tel" inputMode="numeric" defaultValue={f.phone} autoComplete="tel-national" required maxLength={14} className={`${inputCls(e.phone)} rounded-l-none`} aria-invalid={!!e.phone} aria-describedby={describedBy('phone', true, e.phone)} />
            </div>
          </Field>
          <Field id="email" label="Email" error={e.email?.[0]}>
            <input id="email" name="email" type="email" defaultValue={f.email} autoComplete="email" maxLength={120} className={inputCls(e.email)} aria-invalid={!!e.email} aria-describedby={describedBy('email', null, e.email)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="title-block mb-2 text-accent">Step 2 · Programme of interest</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="level" label="Programme level" required error={e.level?.[0]}>
            <select id="level" name="level" value={level} onChange={(ev) => setLevel(ev.target.value)} required className={inputCls(e.level)} aria-invalid={!!e.level}>
              <option value="">Choose…</option>
              {Object.keys(BRANCHES).map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
          <Field id="branch" label="Preferred branch" required error={e.branch?.[0]}>
            <select id="branch" name="branch" defaultValue={f.branch || defaultBranch} key={level} required className={inputCls(e.branch)} aria-invalid={!!e.branch} disabled={!level}>
              <option value="">{level ? 'Choose…' : 'Choose a level first'}</option>
              {(BRANCHES[level] || []).map((b) => (
                <option key={b}>{b}</option>
              ))}
              {level && <option>Not sure yet, please advise</option>}
            </select>
          </Field>
          <Field id="entrance" label="Admission route" required error={e.entrance?.[0]}>
            <select id="entrance" name="entrance" defaultValue={f.entrance} required className={inputCls(e.entrance)} aria-invalid={!!e.entrance}>
              <option value="">Choose…</option>
              {ENTRANCE.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
          <Field id="rank" label="Entrance rank" hint="If you have it." error={e.rank?.[0]}>
            <input id="rank" name="rank" inputMode="numeric" defaultValue={f.rank} maxLength={7} className={inputCls(e.rank)} aria-invalid={!!e.rank} aria-describedby={describedBy('rank', true, e.rank)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="title-block mb-2 text-accent">Step 3 · Location & consent</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="district" label="District" required error={e.district?.[0]}>
            <input id="district" name="district" defaultValue={f.district} list="districts" autoComplete="address-level2" required maxLength={60} className={inputCls(e.district)} aria-invalid={!!e.district} />
            <datalist id="districts">
              {['Palnadu', 'Guntur', 'Prakasam', 'Bapatla', 'NTR', 'Krishna', 'Nellore', 'Anantapur', 'Kurnool'].map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </Field>
          <Field id="town" label="Town / village">
            <input id="town" name="town" defaultValue={f.town} maxLength={80} className={inputCls(false)} />
          </Field>
        </div>
        <div>
          <label className="flex items-start gap-3 text-[15px]">
            <input type="checkbox" name="consent" value="yes" defaultChecked={f.consent === 'yes'} required className="mt-1 h-5 w-5 shrink-0 accent-[var(--ribbon-600)]" aria-invalid={!!e.consent} aria-describedby={e.consent ? 'consent-err' : undefined} />
            <span>
              I agree that A.M. Reddy College may contact me by phone, SMS or WhatsApp about admissions. My details are used only for this purpose, as described in the{' '}
              <Link href="/privacy-policy" className="font-semibold text-accent underline">
                privacy policy
              </Link>
              . <span className="text-accent" aria-hidden="true">*</span>
            </span>
          </label>
          {e.consent && (
            <p id="consent-err" className="mt-1 text-sm font-medium text-accent">
              {e.consent[0]}
            </p>
          )}
        </div>
        <Turnstile nonce={nonce} />
      </fieldset>

      <button type="submit" disabled={pending} className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-ribbon-600 px-8 text-lg font-semibold text-white transition-colors hover:bg-ribbon-700 disabled:opacity-70 sm:w-auto">
        {pending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {pending ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}

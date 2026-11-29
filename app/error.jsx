'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { AlertTriangle, Phone, RotateCcw } from 'lucide-react';

/** Friendly message for unexpected errors (lost connection, server hiccup). */
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;

  return (
    <section className="bp-grid min-h-[60vh] border-b border-line">
      <div role="alert" className="mx-auto max-w-[760px] px-4 py-16 text-center lg:py-24">
        <AlertTriangle className="mx-auto h-12 w-12 text-ribbon-600" aria-hidden="true" />
        <h1 className="mt-4 text-3xl font-bold sm:text-5xl">{offline ? 'You seem to be offline.' : 'Something went wrong.'}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          {offline
            ? 'Check your internet connection and try again. Anything you typed in a form has not been sent yet.'
            : 'Sorry, this page could not load properly. Please try again. If it keeps happening, call the college office.'}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => reset()} className="inline-flex h-12 items-center gap-2 rounded-md bg-ink-900 px-6 font-semibold text-white hover:bg-ink-700">
            <RotateCcw className="h-5 w-5" aria-hidden="true" /> Try again
          </button>
          <a href="tel:08647247190" className="inline-flex h-12 items-center gap-2 rounded-md border border-ink-700 px-6 font-semibold hover:bg-ink-50">
            <Phone className="h-5 w-5" aria-hidden="true" /> 08647 247190
          </a>
          <Link href="/" className="inline-flex h-12 items-center px-4 font-semibold text-accent underline">
            Home page
          </Link>
        </div>
      </div>
    </section>
  );
}

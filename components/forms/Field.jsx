/** Accessible form field: visible label, hint, error linked with aria-describedby. */
export function Field({ id, label, required, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label} {required ? <span className="text-accent" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm font-medium text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputCls = (err) =>
  `h-12 w-full rounded-md border bg-surface px-3 text-base outline-none transition-colors focus:border-ink-700 focus:ring-2 focus:ring-ink-200 ${err ? 'border-ribbon-600' : 'border-line'}`;

export const describedBy = (id, hint, error) => (error ? `${id}-err` : hint ? `${id}-hint` : undefined);

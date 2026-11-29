import { FileText, Download, AlertTriangle } from 'lucide-react';

function fmt(bytes) {
  if (!bytes) return '';
  if (bytes < 1048576) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1048576).toFixed(bytes > 10 * 1048576 ? 0 : 1)} MB`;
}

/** One downloadable document: title, meta (date/year/size) and an explicit size warning for big scans. */
export default function DocumentRow({ doc }) {
  const size = fmt(doc.bytes);
  const big = doc.bytes > 15 * 1048576;
  if (doc.broken) {
    return (
      <li className="flex items-start gap-3 border-b border-line py-3 last:border-b-0">
        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="font-medium text-muted">{doc.title}</p>
          <p className="mt-0.5 text-sm text-muted">
            File unavailable. Please contact the college office on <a href="tel:08647247190" className="font-semibold text-accent underline">08647 247190</a> for a copy.
          </p>
        </div>
      </li>
    );
  }
  return (
    <li className="group flex items-start gap-3 border-b border-line py-3 last:border-b-0">
      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-ribbon-600" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-fg decoration-ribbon-600 underline-offset-4 group-hover:underline"
        >
          {doc.title}
          <span className="sr-only"> (PDF{size ? `, ${size}` : ''}, opens in a new tab)</span>
        </a>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 font-mono text-[11px] uppercase tracking-wider text-muted">
          {doc.date && <span>{doc.date}</span>}
          <span>PDF{size ? ` · ${size}` : ''}</span>
          {big && (
            <span className="inline-flex items-center gap-1 text-accent">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" /> Large file
            </span>
          )}
        </p>
      </div>
      <a
        href={doc.href}
        download
        className="hidden shrink-0 items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold text-muted hover:border-ink-700 hover:text-fg sm:inline-flex"
        aria-label={`Download ${doc.title}`}
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
      </a>
    </li>
  );
}

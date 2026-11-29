import Image from 'next/image';
import Link from 'next/link';
import { assetHref, isBrokenDoc } from '@/lib/content';
import DocumentRow from './DocumentRow';
import { linkify } from './AutoLink';

/**
 * Renders migrated content blocks (see scripts/extract-legacy.mjs) as clean,
 * accessible HTML. No raw HTML from the old site is ever injected.
 */
export function Segs({ segs }) {
  return segs.map((s, i) => {
    // Plain text gets its phone numbers / emails turned into links.
    let node = s.href ? s.text : linkify(s.text, `s${i}-`);
    if (s.strong) node = <strong key={`s${i}`}>{node}</strong>;
    if (s.href) {
      const href = assetHref(s.href);
      if (isBrokenDoc(href)) {
        return (
          <span key={i} className="text-muted">
            {node} <em className="text-sm">(file unavailable)</em>
          </span>
        );
      }
      if (/^(https?:|mailto:|tel:)/.test(href)) {
        const external = /^https?:/.test(href);
        return (
          <a key={i} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {node}
          </a>
        );
      }
      return (
        <Link key={i} href={href}>
          {node}
        </Link>
      );
    }
    return <span key={i}>{node}</span>;
  });
}

const cellText = (segs) => segs.map((s) => s.text).join('').trim();

function Table({ block }) {
  let head = block.head;
  let rows = block.rows;
  // First row of bold cells acts as the header when <th> was not used.
  if (!head && rows.length > 1 && rows[0].every((c) => c.length && c.every((s) => s.strong))) {
    head = rows[0].map(cellText);
    rows = rows.slice(1);
  }
  const cell = (c) =>
    c.length === 1 && c[0].doc && isBrokenDoc(assetHref(c[0].href)) ? (
      <span className="text-sm text-muted">File unavailable</span>
    ) : c.length === 1 && c[0].doc ? (
      <a href={assetHref(c[0].href)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-accent underline underline-offset-4">
        {/^(download|view)/i.test(c[0].text) ? 'View PDF' : c[0].text}
      </a>
    ) : (
      <Segs segs={c} />
    );
  // Serial-number columns ("S.No") add nothing on a phone card.
  const isSerial = (h) => /^s\.?\s*no\.?$/i.test((h || '').trim());

  return (
    <div className="not-prose">
      {/* Phones and small tablets: each row becomes a card, so nothing scrolls sideways. */}
      <ul className="grid gap-3 md:hidden">
        {rows.map((r, i) => (
          <li key={i} className="rounded-sm border border-line bg-surface p-4">
            <dl className="grid gap-2 text-[15px]">
              {r.map((c, j) =>
                (head && isSerial(head[j])) || !cellText(c) && !c.some((s) => s.href) ? null : (
                  <div key={j} className={head ? 'grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3' : ''}>
                    {head && <dt className="text-sm text-muted">{head[j]}</dt>}
                    <dd className={`min-w-0 break-words ${!head && j === 0 ? 'font-semibold' : ''}`}>{cell(c)}</dd>
                  </div>
                )
              )}
            </dl>
          </li>
        ))}
      </ul>
      <table className="hidden w-full border-collapse text-left text-[15px] md:table">
        {head && (
          <thead>
            <tr className="border-b-2 border-ink-700">
              {head.map((h, i) => (
                <th key={i} scope="col" className="title-block whitespace-nowrap px-3 py-3 font-semibold text-muted">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line align-top odd:bg-surface even:bg-transparent">
              {r.map((c, j) => (
                <td key={j} className="break-words px-3 py-2.5">
                  {cell(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LegacyContent({ blocks, skipImages = false, minLevel = 2, idPrefix = '' }) {
  const out = [];
  let imgRun = [];
  const flushImages = (key) => {
    if (!imgRun.length) return;
    const imgs = imgRun;
    imgRun = [];
    if (skipImages) return;
    out.push(
      <div key={`img${key}`} className={`not-prose grid gap-3 ${imgs.length > 1 ? 'grid-cols-2 md:grid-cols-3' : ''}`}>
        {imgs.map((b, i) => (
          <figure key={i} className="overflow-hidden rounded-sm border border-line bg-surface">
            <Image
              src={b.src}
              alt={b.alt || ''}
              width={1200}
              height={800}
              sizes={imgs.length > 1 ? '(min-width: 768px) 33vw, 50vw' : '(min-width: 1024px) 800px, 100vw'}
              className={`h-auto w-full ${imgs.length > 1 ? 'aspect-[4/3] object-cover' : 'max-h-[520px] object-contain'}`}
            />
          </figure>
        ))}
      </div>
    );
  };

  blocks.forEach((b, i) => {
    if (b.t === 'img') {
      imgRun.push(b);
      return;
    }
    flushImages(i);
    switch (b.t) {
      case 'h': {
        const Tag = `h${Math.min(6, Math.max(b.level, minLevel))}`;
        out.push(
          <Tag key={i} id={(idPrefix ? idPrefix + '-' : '') + slugify(b.text)}>
            {b.text.replace(/:$/, '')}
          </Tag>
        );
        break;
      }
      case 'p':
        out.push(
          <p key={i}>
            <Segs segs={b.segs} />
          </p>
        );
        break;
      case 'ul':
      case 'ol': {
        const Tag = b.t;
        out.push(
          <Tag key={i}>
            {b.items.map((it, j) => (
              <li key={j}>
                <Segs segs={it} />
              </li>
            ))}
          </Tag>
        );
        break;
      }
      case 'table':
        out.push(<Table key={i} block={b} />);
        break;
      case 'docs':
        out.push(
          <ul key={i} className="not-prose !mt-4 rounded-sm border border-line bg-surface px-4">
            {b.items.map((d, j) => (
              <DocumentRow key={j} doc={{ ...d, href: assetHref(d.href), broken: isBrokenDoc(assetHref(d.href)) }} />
            ))}
          </ul>
        );
        break;
      default:
        break;
    }
  });
  flushImages('end');
  return <div className="prose-amrn">{out}</div>;
}

export function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
}

/** Headings for an on-page table of contents. */
export function tocFrom(blocks) {
  return blocks.filter((b) => b.t === 'h' && b.level <= 3).map((b) => ({ id: slugify(b.text), text: b.text.replace(/:$/, '') }));
}

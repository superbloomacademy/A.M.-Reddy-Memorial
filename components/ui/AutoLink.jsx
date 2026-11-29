/**
 * Turns phone numbers and email addresses inside plain text into tap-to-call /
 * tap-to-email links. Used for migrated content and long-form pages so no
 * contact detail on the site is "dead" text.
 */
const PATTERN =
  /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|((?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b)|(\b0\d{2,4}[\s-]?\d{6,8}\b)/g;

const telHref = (raw) => {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) return `tel:+91${digits.slice(1)}`;
  return `tel:+91${digits.slice(-10)}`;
};

export function linkify(text, keyPrefix = 'l') {
  if (!text || typeof text !== 'string' || !/[@\d]/.test(text)) return text;
  const out = [];
  let last = 0;
  let m;
  PATTERN.lastIndex = 0;
  while ((m = PATTERN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [match, email] = m;
    const clean = email ? match.replace(/\.$/, '') : match;
    const trailing = match.slice(clean.length);
    out.push(
      <a key={`${keyPrefix}${m.index}`} href={email ? `mailto:${clean}` : telHref(clean)} className="whitespace-nowrap font-medium text-accent underline underline-offset-2">
        {clean}
      </a>
    );
    if (trailing) out.push(trailing);
    last = m.index + match.length;
  }
  if (!out.length) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function AutoLink({ children }) {
  return <>{linkify(children)}</>;
}

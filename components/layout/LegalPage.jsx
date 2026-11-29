import InnerPage from './InnerPage';
import { linkify } from '@/components/ui/AutoLink';

/** Simple long-form page. `sections` = [{ h, p: [] | string }] */
export default function LegalPage({ path, title, intro, updated, sections }) {
  return (
    <InnerPage path={path} title={title} intro={intro} toc={sections.map((s, i) => ({ id: `s${i}`, text: s.h }))}>
      <div className="prose-amrn">
        <p className="title-block text-muted">Last updated: {updated}</p>
        {sections.map((s, i) => (
          <section key={s.h}>
            <h2 id={`s${i}`}>{s.h}</h2>
            {(Array.isArray(s.p) ? s.p : [s.p]).map((t) => (
              <p key={t}>{linkify(t)}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((l) => (
                  <li key={l}>{linkify(l)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </InnerPage>
  );
}

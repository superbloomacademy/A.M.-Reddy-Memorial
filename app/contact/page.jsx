import Link from 'next/link';
import { Bus, Mail, MapPin, Navigation, Phone, Plane, Train } from 'lucide-react';
import InnerPage from '@/components/layout/InnerPage';
import { college, keyContacts, departments } from '@/content/site';

export const metadata = {
  title: 'Contact & directions',
  description: 'Phone numbers, email, department contacts and directions for A.M. Reddy Memorial College of Engineering & Technology, Vinukonda Road, Narasaraopet 522601.',
  alternates: { canonical: '/contact' },
};

const icons = [Bus, Train, Plane];

export default function ContactPage() {
  const directory = [...keyContacts, ...departments.filter((d) => d.hod).map((d) => ({ role: `HoD, ${d.name}`, name: d.hod, phone: d.phone, email: d.email }))];

  return (
    <InnerPage
      path="/contact"
      title="Contact & directions"
      intro="Preferred by engineering aspirants from Guntur, Prakasam, Palnadu, Anantapur and nearby districts. Here's how to reach us."
      wide
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="cut-corner border border-line bg-surface p-6 lg:col-span-1">
          <p className="title-block text-accent">Campus address</p>
          <address className="mt-3 not-italic">
            <p className="font-display text-xl font-bold">A.M. Reddy Memorial College of Engineering &amp; Technology</p>
            <p className="mt-2 text-muted">
              {college.address.line1}
              <br />
              {college.address.city} – {college.address.pin}
              <br />
              {college.address.district} District, {college.address.state}
            </p>
          </address>
          <ul className="mt-5 space-y-3 text-[15px]">
            <li><a href="tel:08647247190" className="flex items-center gap-3 font-semibold hover:text-accent"><Phone className="h-4 w-4 text-ribbon-600" aria-hidden="true" /> {college.phones.office} (office)</a></li>
            <li><a href="tel:+919550254554" className="flex items-center gap-3 font-semibold hover:text-accent"><Phone className="h-4 w-4 text-ribbon-600" aria-hidden="true" /> {college.phones.admissions} (admissions)</a></li>
            <li><a href={`mailto:${college.emails.principal}`} className="flex items-center gap-3 break-all font-semibold hover:text-accent"><Mail className="h-4 w-4 shrink-0 text-ribbon-600" aria-hidden="true" /> {college.emails.principal}</a></li>
          </ul>
          <a href={college.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink-900 px-5 py-3 font-semibold text-white hover:bg-ink-700">
            <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions in Google Maps
          </a>
        </div>

        <div className="bp-grid-dark cut-corner relative overflow-hidden p-6 text-white lg:col-span-2">
          <p className="title-block text-gold-500">§ Getting here</p>
          <ul className="mt-6 space-y-6">
            {college.distances.map((d, i) => {
              const Icon = icons[i];
              return (
                <li key={d.label} className="flex items-center gap-4">
                  <Icon className="h-6 w-6 shrink-0 text-gold-500" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-semibold">{d.label}</p>
                    <div className="dim mt-2" style={{ width: `${Math.min(100, 20 + d.km * 0.8)}%` }} aria-hidden="true">
                      <span />
                    </div>
                  </div>
                  <p className="font-mono text-2xl font-bold">{d.km} km</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 flex items-start gap-2 text-sm text-ink-200">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" /> Narasaraopet is the headquarters of Palnadu district, well connected by bus and train. The airport is about a two-hour drive.
          </p>
        </div>
      </div>

      <section className="mt-14" aria-labelledby="dir">
        <h2 id="dir" className="font-display text-3xl font-bold">Contact directory</h2>
        {/* Phones: one card per contact. Wider screens: a table. Nothing scrolls sideways. */}
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:hidden">
          {directory.map((c) => (
            <li key={c.role} className="rounded-sm border border-line bg-surface p-4">
              <p className="title-block text-accent">{c.role}</p>
              <p className="mt-1 font-semibold">{c.name}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {String(c.phone).split(',').map((p) => (
                  <a key={p} href={`tel:+91${p.trim()}`} className="tap font-mono font-medium text-accent underline">{p.trim()}</a>
                ))}
              </div>
              <a href={`mailto:${c.email}`} className="tap mt-1 block break-all text-sm text-accent underline">{c.email}</a>
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden rounded-sm border border-line bg-surface md:block">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Key contacts</caption>
            <thead>
              <tr className="border-b-2 border-ink-700">
                {['Office', 'Name', 'Phone', 'Email'].map((h) => (
                  <th key={h} scope="col" className="title-block px-4 py-3 text-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {directory.map((c) => (
                <tr key={c.role} className="border-b border-line align-top">
                  <th scope="row" className="px-4 py-3 font-semibold">{c.role}</th>
                  <td className="px-4 py-3">{c.name}</td>
                  <td className="px-4 py-3 font-mono text-sm">
                    {String(c.phone).split(',').map((p) => (
                      <a key={p} href={`tel:+91${p.trim()}`} className="tap block whitespace-nowrap font-medium text-accent underline">{p.trim()}</a>
                    ))}
                  </td>
                  <td className="px-4 py-3 text-sm"><a href={`mailto:${c.email}`} className="tap break-all text-accent underline">{c.email}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-3">
        {[
          ['Admission enquiry', 'Get a call-back from our counsellors.', '/enquire'],
          ['Raise a grievance', 'Students, parents and staff.', '/support'],
          ['Right to Information', 'RTI officer and process.', '/accreditation#rti'],
        ].map(([t, d, href]) => (
          <Link key={href} href={href} className="cut-corner-sm border border-line bg-surface p-5 hover:border-ink-700">
            <p className="font-display text-lg font-bold">{t}</p>
            <p className="mt-1 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </section>
    </InnerPage>
  );
}

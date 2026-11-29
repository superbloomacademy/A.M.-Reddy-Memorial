import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { headers } from 'next/headers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Fab from '@/components/layout/Fab';
import CommandPalette from '@/components/layout/CommandPalette';
import RevealObserver from '@/components/layout/RevealObserver';
import { getNotices } from '@/lib/content';
import { SITE_URL, college } from '@/content/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', weight: ['500', '600', '700'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-jb', weight: ['400', '500', '600'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'A.M. Reddy Memorial College of Engineering & Technology | Narasaraopet',
    template: '%s | A.M. Reddy College, Narasaraopet',
  },
  description:
    'Autonomous, AICTE-approved engineering college in Narasaraopet, Palnadu (AP), affiliated to JNTUK. Diploma, B.Tech and M.Tech programmes. EAPCET code AMRN.',
  applicationName: 'AMRN',
  openGraph: {
    type: 'website',
    siteName: 'A.M. Reddy Memorial College of Engineering & Technology',
    locale: 'en_IN',
    images: [{ url: '/legacy/assets/img/clg_img.jpeg', width: 1599, height: 899, alt: 'A.M. Reddy College campus, Narasaraopet' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/legacy/assets/img/logo.png', apple: '/legacy/assets/img/logo.png' },
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0a1a3f' },
    { media: '(prefers-color-scheme: dark)', color: '#060e24' },
  ],
};

/** Runs before paint so the saved/OS theme never flashes. */
const themeScript = `(function(){try{var t=localStorage.getItem('amrn-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollegeOrUniversity',
  name: college.name,
  alternateName: ['AMRN', 'A.M. Reddy Engineering College'],
  url: SITE_URL,
  logo: `${SITE_URL}/legacy/assets/img/logo.png`,
  foundingDate: String(college.established),
  telephone: '+91-8647-247190',
  email: college.emails.principal,
  address: {
    '@type': 'PostalAddress',
    streetAddress: college.address.line1,
    addressLocality: college.address.city,
    addressRegion: college.address.state,
    postalCode: college.address.pin,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: college.geo.lat, longitude: college.geo.lng },
  sameAs: Object.values(college.social),
};

export default async function RootLayout({ children }) {
  const nonce = (await headers()).get('x-nonce') || undefined;
  const notices = getNotices()
    .slice(0, 6)
    .map(({ title, href, date }) => ({ title, href, date }));

  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only z-[100] rounded-md bg-ink-900 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to main content
        </a>
        <Header notices={notices} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Fab phone={college.phones.admissions} whatsapp={college.whatsapp} />
        <CommandPalette />
        <RevealObserver />
      </body>
    </html>
  );
}

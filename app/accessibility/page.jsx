import LegalPage from '@/components/layout/LegalPage';

export const metadata = {
  title: 'Accessibility statement',
  description: 'How the A.M. Reddy College website is built to work for everyone, including screen reader and keyboard users, and how to report a barrier.',
  alternates: { canonical: '/accessibility' },
};

export default function Accessibility() {
  return (
    <LegalPage
      path="/accessibility"
      title="Accessibility statement"
      intro="We want everyone, including people with disabilities, to be able to use this website."
      updated="30 November 2026"
      sections={[
        { h: 'Our standard', p: 'This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.' },
        {
          h: 'What we have done',
          list: [
            'Every page works with a keyboard alone, with a visible focus indicator and a "Skip to main content" link.',
            'Text and controls meet colour-contrast requirements in both light and dark themes.',
            'Animations are switched off when your device is set to reduce motion.',
            'Forms have visible labels and clear error messages, and errors are announced to screen readers.',
            'Text can be enlarged to 200% without loss of content.',
          ],
        },
        { h: 'Known limitations', p: 'Some older PDF documents are scanned images and may not be readable by screen readers. We are replacing them with accessible versions. If you need a document in another format, contact us and we will help.' },
        { h: 'Feedback', p: 'If you find a barrier on this website, email principal@amreddyengineering.ac.in or call 08647 247190. We aim to respond within five working days.' },
      ]}
    />
  );
}

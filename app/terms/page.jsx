import LegalPage from '@/components/layout/LegalPage';

export const metadata = {
  title: 'Terms of use',
  description: 'Terms for using the A.M. Reddy College website, its documents and online forms, including accuracy of information and acceptable use.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of use"
      intro="Terms that apply to your use of the official website of A.M. Reddy Memorial College of Engineering & Technology."
      updated="30 November 2026"
      sections={[
        { h: 'Information on this website', p: 'We make every effort to keep information accurate and up to date. Admission rules, intake, fees and schedules are subject to the regulations of AICTE, JNTU Kakinada, APSCHE and the Government of Andhra Pradesh. Official notifications and allotment orders prevail over the content of this website.' },
        { h: 'Documents', p: 'Documents are published for information and statutory disclosure. They may not be altered or republished in a misleading way.' },
        { h: 'Acceptable use', p: 'Do not attempt to disrupt the website, submit false information through its forms, or access data you are not authorised to access. Misuse may be reported to the authorities.' },
        { h: 'External links', p: 'Links to external websites are provided for convenience. The college is not responsible for their content.' },
        { h: 'Contact', p: 'Questions about these terms: principal@amreddyengineering.ac.in.' },
      ]}
    />
  );
}

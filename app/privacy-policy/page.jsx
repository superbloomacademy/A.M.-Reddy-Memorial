import LegalPage from '@/components/layout/LegalPage';

export const metadata = {
  title: 'Privacy policy',
  description: 'How A.M. Reddy College collects, uses and protects the personal data you share through enquiry and grievance forms on this website.',
  alternates: { canonical: '/privacy-policy' },
};

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy policy"
      intro="How A.M. Reddy Memorial College of Engineering & Technology collects, uses and protects personal data on this website, in line with the Digital Personal Data Protection Act, 2023."
      updated="30 November 2026"
      sections={[
        { h: 'Who we are', p: 'A.M. Reddy Memorial College of Engineering & Technology (AMRN), Vinukonda Road, Petlurivaripalem, Narasaraopet – 522601, Andhra Pradesh, sponsored by the A.M. Reddy Educational Society, is the data fiduciary for personal data collected through this website.' },
        {
          h: 'What we collect',
          p: 'We collect only what we need for the purpose you choose:',
          list: [
            'Admission enquiry: name, mobile number, optional email, programme of interest, admission route, optional rank, district and town.',
            'Grievance form: your role, name, optional roll number, mobile, email, the grievance details and any document you attach.',
            'Technical data: a one-way hash of your IP address (to prevent spam and abuse). We do not store your raw IP address with your submission.',
          ],
        },
        { h: 'Why we use it', p: ['Enquiry data is used only to contact you about admissions. Grievance data is shared only with the committee responsible for resolving it.', 'We do not sell personal data or share it with advertisers.'] },
        { h: 'Consent', p: 'Each form asks for your explicit consent before submission. You can withdraw consent at any time by writing to the Grievance Officer below. Withdrawal does not affect processing done before it.' },
        { h: 'How long we keep it', list: ['Admission enquiries: up to 24 months, then deleted.', 'Grievances: as required by the grievance redressal policy and applicable regulations.', 'Security logs: up to 12 months.'] },
        { h: 'How we protect it', p: 'Data is sent over HTTPS, validated on our servers, stored with restricted access, and sensitive fields are encrypted at rest. Uploaded documents are kept in private storage that is not publicly accessible.' },
        { h: 'Cookies', p: 'This website stores only your light/dark theme preference in your browser. We do not use advertising cookies. If analytics are enabled in future, they will run only after you consent.' },
        { h: 'Your rights', p: 'You may ask to access, correct or erase your personal data, or nominate another person to exercise your rights, by contacting the Grievance Officer. If you are not satisfied with our response, you may approach the Data Protection Board of India.' },
        { h: 'Grievance Officer', p: 'Office of the Principal, A.M. Reddy Memorial College of Engineering & Technology, Narasaraopet – 522601. Email: principal@amreddyengineering.ac.in · Phone: 08647 247190.' },
      ]}
    />
  );
}

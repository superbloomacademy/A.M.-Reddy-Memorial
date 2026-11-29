/**
 * Navigation: plain links only, no dropdowns. Every page is one click from
 * the menu; sections inside a page are reached with its "On this page" list.
 */
export const mainNav = [
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Academics', href: '/academics' },
  { label: 'Campus Life', href: '/campus-life' },
  { label: 'Placements', href: '/placements' },
  { label: 'Contact', href: '/contact' },
];

export const utilityNav = [
  { label: 'Notices', href: '/notices' },
  { label: 'Exams & Results', href: '/exams' },
  { label: 'Accreditation', href: '/accreditation' },
  { label: 'Student Support', href: '/support' },
  { label: 'Documents', href: '/documents' },
];

/** Footer columns */
export const footerNav = [
  {
    title: 'Study',
    links: [
      { label: 'Courses', href: '/courses' },
      { label: 'Admissions', href: '/admissions' },
      { label: 'Fee structure', href: '/admissions#fees' },
      { label: 'Placements', href: '/placements' },
      { label: 'Enquire', href: '/enquire' },
    ],
  },
  {
    title: 'Students',
    links: [
      { label: 'Notices', href: '/notices' },
      { label: 'Exams & results', href: '/exams' },
      { label: 'Academic calendar', href: '/academics#calendars' },
      { label: 'Student support', href: '/support' },
      { label: 'Anti-ragging', href: '/support#anti-ragging' },
      { label: 'Committees', href: '/committees' },
    ],
  },
  {
    title: 'Disclosures',
    links: [
      { label: 'Accreditation', href: '/accreditation' },
      { label: 'Mandatory disclosure', href: '/accreditation#mandatory-disclosure' },
      { label: 'NAAC', href: '/accreditation#naac' },
      { label: 'NIRF', href: '/accreditation#nirf' },
      { label: 'AICTE approvals', href: '/accreditation#aicte' },
      { label: 'RTI', href: '/accreditation#rti' },
    ],
  },
];

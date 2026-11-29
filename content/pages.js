/**
 * SITE STRUCTURE: the single source of truth.
 *
 * The site is deliberately flat: every page lives one level deep (/about,
 * /academics, /exams …). Instead of many small sub-pages, each page is split
 * into sections that the visitor scrolls through or jumps to (/about#leadership).
 *
 * `from` lists the migrated content (keys of content/legacy/pages.json) shown
 * in a section. Sections marked `collapsible` start closed, which keeps
 * document-heavy pages (accreditation, committees) short and scannable.
 */

export const PAGES = {
  about: {
    href: '/about',
    title: 'About AMRN',
    intro: 'Who we are, what we stand for and who leads the college.',
    sections: [
      { id: 'overview', title: 'The college', from: ['/about/'] },
      { id: 'vision-mission', title: 'Vision & mission', from: ['/about/vision-mission/'] },
      {
        id: 'leadership',
        title: 'Leadership',
        from: ['/about/leadership/president/', '/about/leadership/correspondent/', '/about/leadership/principal/', '/about/leadership/finance-officer/'],
      },
      { id: 'governing-body', title: 'Governing body', from: ['/about/governing-body/'] },
      { id: 'administrative-staff', title: 'Administrative staff', from: ['/about/administrative-staff/'], collapsible: true },
      { id: 'development-plan', title: 'Institutional development plan', from: ['/about/institutional-development-plan/'], collapsible: true },
      { id: 'annual-reports', title: 'Annual reports', from: ['/about/annual-reports/'], collapsible: true },
    ],
  },

  courses: {
    href: '/courses',
    title: 'Courses & departments',
    intro: 'Pick a level, find your branch and compare up to three courses side by side.',
    // #diploma, #btech and #mtech are anchors on the level cards inside "Find a course".
    sections: [
      { id: 'find', title: 'Find a course' },
      { id: 'departments', title: 'Departments' },
      { id: 'heads', title: 'Heads of department', from: ['/departments/'] },
    ],
  },

  admissions: {
    href: '/admissions',
    title: 'Admissions 2026-27',
    intro: 'How to join AMRN, what it costs and who to talk to, all on one page.',
    sections: [
      { id: 'how-to-join', title: 'How to join' },
      { id: 'process', title: 'Admission process', from: ['/admissions/process/'] },
      { id: 'fees', title: 'Fee structure', from: ['/admissions/fee-structure/'] },
      { id: 'refund-policy', title: 'Fee refund policy', from: ['/admissions/refund-policy/'], collapsible: true },
      { id: 'prospectus', title: 'Prospectus', from: ['/admissions/prospectus/'] },
      { id: 'application-form', title: 'Application form', from: ['/admissions/apply/'] },
      { id: 'committee', title: 'Admission committee', from: ['/admissions/committee/'], collapsible: true },
      { id: 'faq', title: 'Questions' },
    ],
  },

  academics: {
    href: '/academics',
    title: 'Academics',
    intro: 'Calendars, the library, innovation, industry partnerships and the bodies that shape what you learn.',
    // Built by app/academics/page.jsx. The old R&D cell page was empty; its URL points to #incubation (STANDALONE).
    sections: [
      { id: 'calendars', title: 'Academic calendar', from: ['/academics/calendars/'] },
      { id: 'library', title: 'Library', from: ['/academics/library/'] },
      { id: 'incubation', title: 'Innovation & incubation', from: ['/research/incubation-centre/'] },
      { id: 'collaborations', title: 'MoUs & partners', from: ['/academics/collaborations/'] },
      {
        id: 'board-of-studies',
        title: 'Board of studies',
        from: ['/academics/board-of-studies/', '/academics/board-of-studies/btech/', '/academics/board-of-studies/mtech/'],
      },
      { id: 'academic-council', title: 'Academic council', from: ['/academics/academic-council/'] },
      { id: 'feedback', title: 'Feedback system', from: ['/academics/feedback/'] },
    ],
  },

  exams: {
    href: '/exams',
    title: 'Exams & results',
    intro: 'Results, schedules and notifications from the Controller of Examinations.',
    sections: [
      { id: 'results', title: 'Results', from: ['/examinations/results/'] },
      { id: 'schedules', title: 'Exam schedules', from: ['/examinations/schedules/'] },
      { id: 'notifications', title: 'Exam notifications', from: ['/examinations/notifications/'] },
      { id: 'syllabus', title: 'Syllabus', from: ['/examinations/syllabus/'], collapsible: true },
      { id: 'exam-cell', title: 'Exam cell', from: ['/examinations/'], collapsible: true },
      { id: 'jntuk', title: 'JNTUK examinations', from: ['/examinations/jntuk/'], collapsible: true },
    ],
  },

  'campus-life': {
    href: '/campus-life',
    title: 'Campus life',
    intro: 'Festivals, tech fests, hostels, NSS volunteering and the alumni community on our 14.5-acre campus.',
    // Built by app/campus-life/page.jsx. Each celebration has its own link (#event-…), see STANDALONE.
    sections: [
      { id: 'events', title: 'Events & celebrations', from: ['/campus-life/events/'] },
      { id: 'hostels', title: 'Hostels', from: ['/campus-life/hostels/'] },
      { id: 'nss', title: 'NSS', from: ['/campus-life/nss/'] },
      { id: 'alumni', title: 'Alumni', from: ['/alumni/', '/alumni/join/'] },
    ],
  },

  support: {
    href: '/support',
    title: 'Student support',
    intro: 'Raise a grievance online, or reach the cell that can help. Every complaint is handled confidentially.',
    sections: [
      { id: 'grievance', title: 'Raise a grievance' },
      { id: 'anti-ragging', title: 'Anti-ragging', from: ['/student-support/anti-ragging/'], collapsible: true },
      { id: 'icc', title: 'Internal Complaints Committee', from: ['/student-support/internal-complaints-committee/'], collapsible: true },
      { id: 'sc-st-cell', title: 'SC & ST cell', from: ['/student-support/sc-st-cell/'], collapsible: true },
      { id: 'women-welfare', title: 'Women welfare', from: ['/student-support/women-welfare/'], collapsible: true },
      { id: 'counselling', title: 'Counselling', from: ['/student-support/counselling/'], collapsible: true },
      { id: 'grievance-committee', title: 'Grievance committee', from: ['/student-support/grievance/'], collapsible: true },
      { id: 'ombudsperson', title: 'Ombudsperson', from: ['/student-support/ombudsperson/'], collapsible: true },
    ],
  },

  accreditation: {
    href: '/accreditation',
    title: 'Accreditation & disclosures',
    intro: 'Every approval, accreditation report and statutory disclosure in one place. Open a section to see its documents.',
    sections: [
      { id: 'naac', title: 'NAAC', from: ['/accreditation/naac/'], collapsible: true },
      { id: 'naac-ssr', title: 'NAAC self-study report', from: ['/accreditation/naac/ssr/'], collapsible: true },
      { id: 'naac-dvv', title: 'NAAC DVV', from: ['/accreditation/naac/dvv/'], collapsible: true },
      { id: 'nba', title: 'NBA', from: ['/accreditation/nba/', '/accreditation/nba/esar/'], collapsible: true },
      { id: 'nirf', title: 'NIRF', from: ['/accreditation/nirf/'], collapsible: true },
      { id: 'aicte', title: 'AICTE approvals', from: ['/accreditation/aicte-approvals/'], collapsible: true },
      { id: 'iqac', title: 'IQAC', from: ['/accreditation/iqac/'], collapsible: true },
      { id: 'mandatory-disclosure', title: 'Mandatory disclosure', from: ['/disclosures/mandatory-disclosure/'], collapsible: true },
      { id: 'rti', title: 'Right to information', from: ['/disclosures/rti/'], collapsible: true },
      { id: 'ugc-undertaking', title: 'UGC undertaking', from: ['/disclosures/ugc-undertaking/'], collapsible: true },
    ],
  },

  committees: {
    href: '/committees',
    title: 'Committees',
    intro: 'The academic and administrative committees of the college. Open one to see its members and functions.',
    sections: [
      ['anti-drug', 'Anti-drug'],
      ['canteen', 'Canteen'],
      ['college-academic', 'College academic'],
      ['disciplinary', 'Disciplinary'],
      ['finance', 'Finance'],
      ['grievance-redressal', 'Grievance redressal'],
      ['hostel', 'Hostel'],
      ['iiic', 'Industry–institute interaction'],
      ['library', 'Library'],
      ['maintenance', 'Maintenance'],
      ['professional-science', 'Professional societies'],
      ['public-relations', 'Public relations'],
      ['social-welfare', 'Social welfare'],
      ['sports-games', 'Sports & games'],
      ['transport', 'Transport'],
    ].map(([id, title]) => ({ id, title, from: [`/committees/${id}/`], collapsible: true })),
  },
};

/** Pages built from the generic sectioned template (app/[page]/page.jsx). */
export const GENERIC_PAGES = ['exams', 'accreditation', 'committees'];

/** Standalone pages (no sections). */
export const STANDALONE = {
  '/placements/': '/placements',
  '/notices/': '/notices',
  '/contact/': '/contact',
  '/admissions/enquire/': '/enquire',
  '/programs/': '/courses',
  '/programs/diploma/': '/courses#diploma',
  '/programs/btech/': '/courses#btech',
  '/programs/mtech/': '/courses#mtech',
  '/committees/': '/committees',
  '/research/': '/academics#incubation',
  '/campus-life/': '/campus-life',
  '/campus-life/events/btech-freshers-day-2026/': '/campus-life#event-btech-freshers-day-2026',
  '/campus-life/events/diploma-freshers-day-2026/': '/campus-life#event-diploma-freshers-day-2026',
  '/campus-life/events/dussehra-day-2026/': '/campus-life#event-dussehra-day-2026',
  '/campus-life/events/krishna-janmashtami-day-2026/': '/campus-life#event-krishna-janmashtami-day-2026',
  '/campus-life/events/teachers-day-2026/': '/campus-life#event-teachers-day-2026',
  '/student-support/': '/support',
  '/disclosures/': '/accreditation#mandatory-disclosure',
  '/about/leadership/': '/about#leadership',
};

/**
 * New URL for every piece of migrated content, e.g.
 * '/about/vision-mission/' → '/about#vision-mission',
 * '/departments/cse/'      → '/courses/cse'.
 */
export function buildUrlMap() {
  const map = { ...STANDALONE };
  for (const page of Object.values(PAGES)) {
    page.sections.forEach((s, i) => {
      for (const key of s.from || []) if (!map[key]) map[key] = i === 0 && !s.collapsible ? page.href : `${page.href}#${s.id}`;
    });
  }
  return map;
}

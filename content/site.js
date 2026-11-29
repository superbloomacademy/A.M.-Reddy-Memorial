/**
 * Core facts about the college. Every value comes from the current website
 * (amreddyengineering.ac.in, crawled 2026-11-29). Items marked VERIFY conflict
 * between pages on the old site, see docs/02-content-inventory.md §5.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://amreddyengineering.ac.in';

/** Where PDFs are served from until they are migrated to object storage. */
export const DOCS_BASE = process.env.NEXT_PUBLIC_DOCS_BASE || 'https://amreddyengineering.ac.in';

export const college = {
  name: 'A.M. Reddy Memorial College of Engineering & Technology',
  shortName: 'AMRN',
  tagline: 'Imparting Excellence',
  established: 2007, // VERIFY: About page says 07-06-2007, Governing Body page says 2008
  society: 'A.M. Reddy Educational Society',
  status: ['Autonomous', 'AICTE approved', 'Affiliated to JNTU Kakinada'],
  campusAcres: 14.5,
  libraryVolumes: '17,000+',
  solarKw: 5,
  address: {
    line1: 'Vinukonda Road, Petlurivaripalem',
    city: 'Narasaraopet',
    district: 'Palnadu',
    state: 'Andhra Pradesh',
    pin: '522601',
  },
  geo: { lat: 16.17808274081038, lng: 80.00385831417121 },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=16.17808274081038%2C80.00385831417121',
  phones: {
    office: '08647 247190',
    admissions: '+91 95502 54554',
    admissions2: '+91 98664 77742',
    principal: '+91 98664 14252',
    diploma: '+91 99891 23388',
    womenHelpline: '+91 95502 54554',
  },
  whatsapp: '919550254554', // admissions enquiry number listed on the current site
  emails: {
    principal: 'principal@amreddyengineering.ac.in',
    dean: 'dean@amreddyengineering.ac.in',
    examCell: 'amrnexamcell.autonomous@amreddyengineering.ac.in',
  },
  counselling: [
    { exam: 'AP EAPCET', code: 'AMRN', for: 'B.Tech' },
    { exam: 'AP POLYCET', code: 'AMRN', for: 'Diploma' },
    { exam: 'AP ECET', code: 'AMRN', for: 'B.Tech lateral entry' },
    { exam: 'AP PGECET', code: 'AMRN1', for: 'M.Tech' },
  ],
  social: {
    facebook: 'https://facebook.com/amreddyinstitutionsofficial',
    instagram: 'https://www.instagram.com/amreddyinstitutionsofficial/',
    x: 'https://x.com/amreddyofficial',
  },
  distances: [
    { label: 'Narasaraopet central bus station', km: 7 },
    { label: 'Narasaraopet railway station', km: 9 },
    { label: 'Vijayawada (Gannavaram) airport', km: 100 },
  ],
};

export const leadership = [
  {
    id: 'chairman',
    name: 'Sri A. Srinivasa Reddy',
    role: 'Chairman, A.M. Reddy Educational Society',
    photo: '/legacy/assets/img/key-persons/Srinivasa-Reddy.png',
    href: '/about#leadership',
  },
  {
    id: 'correspondent',
    name: 'Dr. Atluri Santhi',
    role: 'Secretary & Correspondent',
    photo: '/legacy/assets/img/key-persons/secretary.jpg',
    href: '/about#leadership',
    quote:
      'Engineering education plays a vital and most significant role in nation building. Engineers create new inventions using the best engineering technologies to make human life more comfortable, secure and productive.',
  },
  {
    id: 'principal',
    name: 'Dr. Ch. Mallikarjun', // VERIFY spelling: Mallikarjun / Mallikharjun
    role: 'Principal',
    qualifications: 'M.Tech., Ph.D.',
    photo: '/legacy/assets/img/key-persons/principal.jpg',
    href: '/about#leadership',
    phone: '+91 98664 14252',
    quote:
      'Students are provided with opportunities for interaction with experts from industry through guest lectures, industrial visits, project works and internships. Our spacious green campus, good library and peaceful atmosphere make learning a wonderful experience.',
  },
  {
    id: 'diploma-principal',
    name: 'Dr. K. Krishna Reddy',
    role: 'Principal, Polytechnic (Diploma)',
    qualifications: 'M.Tech., Ph.D.',
    photo: '/legacy/assets/img/key-persons/diploma-principal.jpg',
    href: '/courses#diploma',
    phone: '+91 99891 23388',
  },
];

export const keyContacts = [
  { name: 'Dr. Ch. Mallikarjun', role: 'Principal', email: 'principal@amreddyengineering.ac.in', phone: '9866414252' },
  { name: 'Dr. K. Krishna Reddy', role: 'Principal, Polytechnic (Diploma)', email: 'principal.amreddydiploma2013@gmail.com', phone: '9989123388' },
  { name: 'Dr. A. Kishore Reddy', role: 'Dean of Academics', email: 'dean@amreddyengineering.ac.in', phone: '7396576418' },
  { name: 'Dr. K. Sreekar Chand', role: 'Controller of Examinations', email: 'amrnexamcell.autonomous@amreddyengineering.ac.in', phone: '9121214710' },
  { name: 'Mrs. P.V. Padmavathi / Mr. M. Koti Reddy', role: 'Admissions Enquiry', email: 'padmavati.pv@gmail.com', phone: '9550254554, 9866477742' },
  { name: 'Mr. K. Krishna Reddy / Mr. A. Venkat Reddy', role: 'City Office', email: 'krishna.koteru519@gmail.com', phone: '9989123388, 9959835065' },
  { name: 'Mr. P. Nagur Meeriah', role: 'Training & Placement Officer', email: 'tpoamr@gmail.com', phone: '9704800713' },
  { name: 'Mr. K. Govardhan Reddy', role: 'Scholarship Section & Transport In-charge', email: 'raghavareddy095@gmail.com', phone: '9573762346' },
];

/**
 * HoD names follow each department's HoD page and the old "Department Heads" page (Nov 2026).
 * VERIFY phone numbers for CSE, Cyber Security and EEE: they may belong to the previous HoDs.
 */
/** 11 departments. `legacy` = path of migrated content in content/legacy/pages.json */
export const departments = [
  { slug: 'cse', name: 'Computer Science & Engineering', short: 'CSE', icon: '/legacy/assets/img/cse-branch.png', hod: 'Dr. Merugu Anand Kumar', email: 'amrncse@amreddyengineering.ac.in', phone: '9985994890', group: 'Computing', established: 2007, hodPhoto: '/legacy/assets/img/hods/CSE_HoD.jpg' },
  { slug: 'cse-aiml', name: 'CSE – Artificial Intelligence & Machine Learning', short: 'CSE (AI&ML)', icon: '/legacy/assets/img/robo.png', group: 'Computing' },
  { slug: 'cse-data-science', name: 'CSE – Data Science', short: 'CSE (DS)', icon: '/legacy/assets/img/ds.png', group: 'Computing' },
  { slug: 'ai-robotics', name: 'Artificial Intelligence & Robotics', short: 'AI&R', icon: '/legacy/assets/img/robo.png', group: 'Computing' },
  { slug: 'cyber-security', name: 'Cyber Security', short: 'CS', icon: '/legacy/assets/img/cse-cs.png', hod: 'Dr. M.E. Prasad', email: 'amrncs@amreddyengineering.ac.in', phone: '9949783781', group: 'Computing', hodPhoto: '/legacy/assets/img/hods/CSE_CS_HoD.jpg' },
  { slug: 'ece', name: 'Electronics & Communication Engineering', short: 'ECE', icon: '/legacy/assets/img/ece-branch.png', hod: 'Mr. P.S.K. Ganesh Kumar', email: 'amrnece@amreddyengineering.ac.in', phone: '9849966554', group: 'Core', hodPhoto: '/legacy/assets/img/hods/ECE_HoD.jpg' },
  { slug: 'eee', name: 'Electrical & Electronics Engineering', short: 'EEE', icon: '/legacy/assets/img/eee-branch.png', hod: 'Dr. K. Krishna Reddy', email: 'amrneee@amreddyengineering.ac.in', phone: '8897554588', group: 'Core', hodPhoto: '/legacy/assets/img/hods/EEE_HoD.jpg' },
  { slug: 'civil-engineering', name: 'Civil Engineering', short: 'CE', icon: '/legacy/assets/img/civil-branch.png', hod: 'Dr. K. Sreekar Chand', email: 'amrncivil@amreddyengineering.ac.in', phone: '7013447854', group: 'Core', hodPhoto: '/legacy/assets/img/hods/CE_HoD.jpg' },
  { slug: 'mechanical-engineering', name: 'Mechanical Engineering', short: 'ME', icon: '/legacy/assets/img/me-branch.png', hod: 'Mr. K. Vijaya Kumar', email: 'amrnmech@amreddyengineering.ac.in', phone: '8712345043', group: 'Core', hodPhoto: '/legacy/assets/img/hods/MECH_HoD.jpg' },
  { slug: 'agricultural-engineering', name: 'Agricultural Engineering', short: 'AG', icon: '/legacy/assets/img/age-branch.png', hod: 'Mr. B. Chinna Babu', group: 'Core', hodPhoto: '/legacy/assets/img/hods/AG_HoD.jpg' },
  { slug: 'humanities-sciences', name: 'Humanities & Sciences', short: 'H&S', icon: '/legacy/assets/img/cloud.png', hod: 'Dr. G. Bhaskar Reddy', email: 'amrnshd@amreddyengineering.ac.in', phone: '7981279255', group: 'Foundation', hodPhoto: '/legacy/assets/img/hods/BSH_HoD.jpg' },
];

/** Programs and intake, from the "Courses Offered" page. */
export const programs = {
  diploma: {
    label: 'Diploma',
    title: 'Diploma in Engineering (Polytechnic)',
    duration: '3 years',
    entrance: 'AP POLYCET',
    eligibility: 'Pass in SSC / 10th class',
    blurb: 'Build a strong foundation in engineering through practical, laboratory-focused learning, with a pathway to B.Tech through ECET lateral entry.',
    items: [
      { name: 'Civil Engineering', intake: 60, dept: 'civil-engineering', syllabus: '/assets/pdfs/admissions/courses offered/diploma/C20_DCE.pdf' },
      { name: 'Electrical & Electronics Engineering', intake: 60, dept: 'eee', syllabus: '/assets/pdfs/admissions/courses offered/diploma/C20_DEEE.pdf' },
      { name: 'Mechanical Engineering', intake: 60, dept: 'mechanical-engineering', syllabus: '/assets/pdfs/admissions/courses offered/diploma/C20_DME.pdf' },
      { name: 'Electronics & Communication Engineering', intake: 120, dept: 'ece', syllabus: '/assets/pdfs/admissions/courses offered/diploma/C20_DECE.pdf' },
      { name: 'Computer Engineering', intake: 120, dept: 'cse', syllabus: '/assets/pdfs/admissions/courses offered/diploma/C20_CSE.pdf' },
    ],
  },
  btech: {
    label: 'B.Tech',
    title: 'Bachelor of Technology',
    duration: '4 years',
    entrance: 'AP EAPCET (code AMRN) · ECET for lateral entry',
    eligibility: 'Intermediate (MPC) or equivalent, with a valid EAPCET rank',
    blurb: 'Undergraduate engineering with an autonomous curriculum, industry-linked labs, internships and placement training from the first year.',
    items: [
      { name: 'Computer Science & Engineering', intake: 180, dept: 'cse', syllabus: '/assets/pdfs/admissions/courses offered/btech/R20-CSE-Syllabus.pdf' },
      { name: 'CSE – Artificial Intelligence & Machine Learning', intake: 120, dept: 'cse-aiml' },
      { name: 'Electronics & Communication Engineering', intake: 120, dept: 'ece', syllabus: '/assets/pdfs/admissions/courses offered/btech/R20-ECE-Syllabus.pdf' },
      { name: 'Cyber Security', intake: 30, dept: 'cyber-security' },
      { name: 'Civil Engineering', intake: 30, dept: 'civil-engineering', syllabus: '/assets/pdfs/admissions/courses offered/btech/R20-Civil-Engg-Syllabus.pdf' },
      { name: 'Electrical & Electronics Engineering', intake: 30, dept: 'eee', syllabus: '/assets/pdfs/admissions/courses offered/btech/R20-EEE-Syllabus.pdf' },
      { name: 'CSE – Data Science', intake: null, dept: 'cse-data-science' },
      { name: 'Artificial Intelligence & Robotics', intake: null, dept: 'ai-robotics' },
      { name: 'Agricultural Engineering', intake: null, dept: 'agricultural-engineering', syllabus: '/assets/pdfs/admissions/courses offered/btech/R20-Agri-Engg-Syllabus.pdf' },
      { name: 'Mechanical Engineering', intake: null, dept: 'mechanical-engineering' },
    ],
  },
  mtech: {
    label: 'M.Tech',
    title: 'Master of Technology',
    duration: '2 years',
    entrance: 'AP PGECET (code AMRN1) / GATE',
    eligibility: 'B.Tech / B.E. in a relevant discipline',
    blurb: 'Postgraduate specialisations with research-led teaching, project work and access to the college R&D cell and incubation centre.',
    items: [
      { name: 'Transportation Engineering', intake: 18, dept: 'civil-engineering', syllabus: '/assets/pdfs/admissions/courses offered/mtech/M-Tech-Transportation-Engineering-Syllabus.pdf' },
      { name: 'Computer Science & Engineering', intake: 18, dept: 'cse' },
      { name: 'VLSI', intake: 18, dept: 'ece' },
    ],
  },
};

/** Recruiter logos used on the current site. */
export const recruiters = Array.from({ length: 8 }, (_, i) => `/legacy/assets/img/recruiters/recruiters-${i + 1}.png`);

export const gallery = [
  { src: '/legacy/assets/img/clg_img.jpeg', alt: 'Academic block and sports ground with hills in the background', w: 1599, h: 899 },
  { src: '/legacy/assets/img/gallery/gallery1.jpg', alt: 'Central courtyard and academic buildings', w: 800, h: 533 },
  { src: '/legacy/assets/img/gallery/home/freshers-day.jpg', alt: 'Freshers Day celebrations', w: 0, h: 0 },
  { src: '/legacy/assets/img/gallery/home/dussehra-day.jpg', alt: 'Dussehra celebrations on campus', w: 0, h: 0 },
  { src: '/legacy/assets/img/gallery/home/teachers-day.jpeg', alt: "Teachers' Day celebrations", w: 0, h: 0 },
  { src: '/legacy/assets/img/gallery/home/krishna.jpeg', alt: 'Krishna Janmashtami celebrations', w: 0, h: 0 },
  { src: '/legacy/assets/img/slide/slide01.jpg', alt: 'MoU signing with the Ratan Tata Innovation Hub', w: 1350, h: 470 },
  { src: '/legacy/assets/img/gallery/home/DSC00606.jpeg', alt: 'Students on campus', w: 0, h: 0 },
];

export const events = [
  { title: 'B.Tech Freshers Day Celebrations', href: '/campus-life#event-btech-freshers-day-2026', img: '/legacy/assets/img/gallery/home/freshers-day.jpg', tag: 'Cultural' },
  { title: 'Dussehra Day Celebrations', href: '/campus-life#event-dussehra-day-2026', img: '/legacy/assets/img/gallery/home/dussehra-day.jpg', tag: 'Festival' },
  { title: "Teachers' Day Celebrations", href: '/campus-life#event-teachers-day-2026', img: '/legacy/assets/img/gallery/home/teachers-day.jpeg', tag: 'Cultural' },
  { title: 'Krishna Janmashtami Celebrations', href: '/campus-life#event-krishna-janmashtami-day-2026', img: '/legacy/assets/img/gallery/home/krishna.jpeg', tag: 'Festival' },
  { title: 'Diploma Freshers Day Celebrations', href: '/campus-life#event-diploma-freshers-day-2026', img: '/legacy/assets/img/gallery/home/DSC00606.jpeg', tag: 'Cultural' },
];

/** FAQ: answers use only facts published on the current site. */
export const faqs = [
  { q: 'What is the EAPCET counselling code for A.M. Reddy College?', a: 'The institute code is AMRN for AP EAPCET, POLYCET and ECET counselling, and AMRN1 for AP PGECET (M.Tech).' },
  { q: 'Is the college approved and affiliated?', a: 'Yes. AMRN is approved by AICTE, New Delhi, affiliated to Jawaharlal Nehru Technological University Kakinada (JNTUK), and is an autonomous institution. AICTE approval letters from 2007-08 onwards are published on the AICTE approvals page.' },
  { q: 'Which B.Tech branches are offered?', a: 'Computer Science & Engineering (180 seats), CSE – AI & ML (120), Electronics & Communication Engineering (120), Cyber Security (30), Civil Engineering (30) and Electrical & Electronics Engineering (30), along with Data Science, AI & Robotics, Agricultural and Mechanical Engineering. See the Programs page for the latest intake.' },
  { q: 'Does the college offer Diploma (Polytechnic) courses?', a: 'Yes. Diploma programmes in Civil (60), EEE (60), Mechanical (60), ECE (120) and Computer Engineering (120) are offered through AP POLYCET.' },
  { q: 'Which M.Tech specialisations are available?', a: 'M.Tech in Transportation Engineering, Computer Science & Engineering and VLSI, with 18 seats each, through AP PGECET (code AMRN1).' },
  { q: 'Where is the campus and how do I get there?', a: 'The 14.5-acre campus is on Vinukonda Road, Petlurivaripalem, Narasaraopet (Palnadu district), about 7 km from Narasaraopet bus station and 9 km from the railway station. College transport covers surrounding towns.' },
  { q: 'Are hostel and transport facilities available?', a: 'Yes. The campus has hostel accommodation, a canteen and college bus transport. See the Hostels page or contact the transport in-charge for routes.' },
  { q: 'How do I contact the admissions office?', a: 'Call +91 95502 54554 or +91 98664 77742, message us on WhatsApp, or submit the online enquiry form. Our admissions team will call you back.' },
  { q: 'Where can I see examination results and notifications?', a: 'The Examinations section lists exam notifications, schedules, syllabus and results published by the Controller of Examinations.' },
  { q: 'How do I raise a grievance?', a: 'Students, parents and staff can use the online grievance form under Student Support. Anti-ragging, Internal Complaints Committee and SC/ST cell contacts are listed on their pages.' },
];

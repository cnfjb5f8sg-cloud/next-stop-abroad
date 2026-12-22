// Course & University Finder data.
// Every published value below was read on the official course page linked in its record on 21 December 2026.
// Rules: no course, fee, ranking or date is invented. A null field means the page did not publish it for
// international students when checked, and the site shows "confirm on the official page" instead.
// Records with status 'pending' are kept for the review workflow and are never shown to students.
window.NSP = window.NSP || {};
(() => {
const S = (n, u) => [n, u];
const B = (bn, en) => [bn, en];

const subjects = {
  it: B('আইটি ও কম্পিউটিং', 'IT and computing'),
  data: B('ডেটা সায়েন্স', 'Data science'),
  nurse: B('নার্সিং', 'Nursing'),
  acc: B('অ্যাকাউন্টিং ও বিজনেস', 'Accounting and business'),
  eng: B('ইঞ্জিনিয়ারিং', 'Engineering'),
  ece: B('আর্লি চাইল্ডহুড', 'Early childhood'),
  teach: B('শিক্ষকতা', 'Teaching'),
  sw: B('সোশ্যাল ওয়ার্ক', 'Social work'),
  care: B('কেয়ার ও স্বাস্থ্য সহায়তা', 'Care and health support'),
  cook: B('রান্না ও হসপিটালিটি', 'Cookery and hospitality'),
  elec: B('ইলেকট্রিক্যাল ট্রেড', 'Electrical trades')
};
// PR Explorer career links use these keys; 'it' also matches data science courses.
const subjectAlias = { it: ['it', 'data'] };

const levels = {
  dip: B('ডিপ্লোমা / অ্যাডভান্সড ডিপ্লোমা', 'Diploma / advanced diploma'),
  ug: B('ব্যাচেলর', 'Bachelor'),
  pg: B('মাস্টার্স', 'Master’s')
};

const courses = [
  {
    id: 'uow-mcs', status: 'published', c: 'au', inst: 'University of Wollongong', short: 'UOW',
    name: 'Master of Computer Science', lvl: 'pg', subj: ['it'], code: 'CRICOS 083839K',
    city: B('Wollongong ও Liverpool (NSW)', 'Wollongong and Liverpool (NSW)'), area: 'regional',
    areaNote: B('Wollongong ক্যাম্পাস; আঞ্চলিক সুবিধা যোগ্যতা নিজে যাচাই করো', 'Wollongong campus; check any regional-study eligibility yourself'),
    years: 2, dur: B('২ বছর ফুল-টাইম (আগের পড়াশোনার ক্রেডিটে কম হতে পারে)', '2 years full-time (may be shorter with credit for prior study)'),
    fee: { amt: 22728, cur: 'AUD', per: 'session', yr: '2027' }, perYear: 45456,
    perYearNote: B('প্রতি সেশন AUD 22,728 × বছরে ২ সেশন (পেজের মোট কোর্স ফি AUD 90,912 ÷ ২ বছর)', 'AUD 22,728 per session × 2 sessions a year (the page’s total course fee of AUD 90,912 ÷ 2 years)'),
    total: { amt: 90912, cur: 'AUD', yr: '2027' },
    intakes: B('Autumn 2027 (১ মার্চ ২০২৭ ক্লাস শুরু) · Spring 2027', 'Autumn 2027 (classes start 1 March 2027) · Spring 2027'), months: [3, 7],
    eng: { ielts: 6.5, band: 6.0, txt: B('IELTS Academic ৬.৫, প্রতিটি অংশে ৬.০', 'IELTS Academic 6.5 overall, 6.0 in each band') },
    entry: null, deposit: null, sch: null,
    src: [S('UOW – Master of Computer Science', 'https://www.uow.edu.au/study/courses/master-of-computer-science/'), S('UOW – Key dates', 'https://www.uow.edu.au/student/dates/')],
    checked: '2026-12-21'
  },
  {
    id: 'uow-bn', status: 'published', c: 'au', inst: 'University of Wollongong', short: 'UOW',
    name: 'Bachelor of Nursing', lvl: 'ug', subj: ['nurse'], code: 'CRICOS 113585H',
    city: B('Wollongong সহ একাধিক NSW ক্যাম্পাস', 'Wollongong and other NSW campuses'), area: 'regional',
    areaNote: B('কোন ক্যাম্পাসে আন্তর্জাতিক শিক্ষার্থী নেয়, পেজের ফি টেবিলে দেখো', 'Check the page’s international fee table for which campuses take international students'),
    years: 3, dur: B('৩ বছর ফুল-টাইম', '3 years full-time'),
    fee: { amt: 21888, cur: 'AUD', per: 'session', yr: '2027' }, perYear: 43776,
    perYearNote: B('প্রতি সেশন AUD 21,888 × বছরে ২ সেশন (পেজের মোট কোর্স ফি AUD 131,328 ÷ ৩ বছর)', 'AUD 21,888 per session × 2 sessions a year (the page’s total course fee of AUD 131,328 ÷ 3 years)'),
    total: { amt: 131328, cur: 'AUD', yr: '2027' },
    intakes: B('Autumn 2027 · নার্সিংয়ের আলাদা Spring A সেশনও দেখানো আছে, আন্তর্জাতিকদের জন্য খোলা কিনা নিশ্চিত করো', 'Autumn 2027 · a nursing-specific Spring A session is also listed; confirm it is open to international students'), months: [3, 7],
    eng: { ielts: 7.0, band: 6.5, txt: B('IELTS Academic ৭.০; অংশভিত্তিক ন্যূনতম ৬.৫–৭.০ (পেজে দেখো)। নার্সিং কাউন্সিলের (ANMAC) ইংরেজি মানও লাগবে', 'IELTS Academic 7.0 overall; band minimums 6.5–7.0 (see the page). The nursing accreditation (ANMAC) English standard also applies') },
    entry: B('বাধ্যতামূলক ক্লিনিক্যাল প্লেসমেন্ট আছে; তার জন্য আলাদা শর্ত লাগে', 'Compulsory clinical placements with their own requirements'), deposit: null, sch: null,
    note: B('পেজের আবেদনের তারিখগুলো দেশীয় (UAC); আন্তর্জাতিক তারিখ UOW-এর International students পেজে', 'Application dates on the page are domestic (UAC); international dates are on UOW’s international students page'),
    src: [S('UOW – Bachelor of Nursing', 'https://www.uow.edu.au/study/courses/bachelor-of-nursing/')],
    checked: '2026-12-21'
  },
  {
    id: 'wsu-mds', status: 'published', c: 'au', inst: 'Western Sydney University', short: 'WSU',
    name: 'Master of Data Science', lvl: 'pg', subj: ['data', 'it'], code: 'CRICOS 089442E',
    city: B('Parramatta South (সিডনি)', 'Parramatta South (Sydney)'), area: 'metro',
    years: 2, dur: B('২ বছর ফুল-টাইম', '2 years full-time'),
    fee: null, perYear: null, total: null,
    feeNote: B('পেজে শুধু দেশীয় শিক্ষার্থীর আনুমানিক ফি; আন্তর্জাতিক ফি WSU-কে জিজ্ঞেস করো', 'The page shows an indicative domestic fee only; ask WSU for the international fee'),
    intakes: B('১ মার্চ ২০২৭ · ১৯ জুলাই ২০২৭', '1 March 2027 · 19 July 2027'), months: [3, 7],
    eng: null, entry: null, deposit: null, sch: null,
    src: [S('WSU – Master of Data Science', 'https://www.westernsydney.edu.au/future/study/courses/postgraduate/master-of-data-science')],
    checked: '2026-12-21'
  },
  {
    id: 'unsw-mit', status: 'published', c: 'au', inst: 'UNSW Sydney', short: 'UNSW',
    name: 'Master of Information Technology', lvl: 'pg', subj: ['it'], code: 'CRICOS 061294J',
    city: B('Kensington (সিডনি)', 'Kensington (Sydney)'), area: 'metro',
    years: 2, dur: B('২ বছর ফুল-টাইম (২০২৮-এর আগে কোন ইনটেকে শুরু করছ তার ওপর বদলাতে পারে)', '2 years full-time (may vary with the intake you start in before 2028)'),
    fee: null, perYear: null, total: null,
    feeNote: B('পেজের ফি-ব্লকগুলো দেশীয় শিক্ষার্থীর; আন্তর্জাতিক ফি অফিশিয়াল পেজে নিজের প্রোফাইল বেছে দেখো', 'The fee blocks on the page are for domestic students; choose the international profile on the official page'),
    intakes: B('Term 1 (১৫ ফেব্রুয়ারি ২০২৭) · Term 2 (৩১ মে) · Term 3 (১৩ সেপ্টেম্বর)', 'Term 1 (15 February 2027) · Term 2 (31 May) · Term 3 (13 September)'), months: [2, 5, 9],
    eng: null, entry: null, deposit: null, sch: null,
    src: [S('UNSW – Master of Information Technology', 'https://www.unsw.edu.au/study/postgraduate/master-of-information-technology'), S('UNSW – Academic calendar', 'https://www.unsw.edu.au/student/managing-your-studies/key-dates/academic-calendar')],
    checked: '2026-12-21'
  },
  {
    id: 'seneca-cpa', status: 'published', c: 'ca', inst: 'Seneca Polytechnic', short: 'Seneca',
    name: 'Computer Programming & Analysis (CPA)', lvl: 'dip', subj: ['it'], code: B('অ্যাডভান্সড ডিপ্লোমা', 'Ontario College Advanced Diploma'),
    city: B('Newnham ক্যাম্পাস, টরন্টো (Ontario)', 'Newnham Campus, Toronto (Ontario)'), area: 'metro',
    years: 3, dur: B('৬ সেমিস্টার (৩ বছর)', '6 semesters (3 years)'),
    fee: { amt: 9885.02, cur: 'CAD', per: 'semester', yr: '2026-27' }, perYear: 19770.04,
    perYearNote: B('প্রতি সেমিস্টার CAD 9,885.02 (টিউশন ও আনুষঙ্গিক) × বছরে ২ সেমিস্টার। বই ও প্রোগ্রাম ফি মিলিয়ে সেমিস্টারে মোট CAD 10,095.02', 'CAD 9,885.02 per semester (tuition and ancillary) × 2 semesters a year. With books and the program fee the semester total is CAD 10,095.02'),
    total: null,
    intakes: B('জানুয়ারি · মে · সেপ্টেম্বর', 'January · May · September'), months: [1, 5, 9],
    eng: null, entry: null, deposit: null, sch: 'Seneca Entrance Scholarship',
    note: B('আন্তর্জাতিক শিক্ষার্থীদের জন্য পার্ট-টাইম নেই। PGWP-যোগ্যতা নিজের প্রোগ্রাম ও IRCC নিয়মে যাচাই করো', 'Part-time study is not available to international students. Check PGWP eligibility for your program against IRCC rules'),
    src: [S('Seneca – Computer Programming & Analysis', 'https://www.senecapolytechnic.ca/programs/fulltime/CPA.html'), S('Seneca – CPA costs', 'https://www.senecapolytechnic.ca/programs/fulltime/CPA/costs.html')],
    checked: '2026-12-21'
  },
  {
    id: 'akl-mit', status: 'published', c: 'nz', inst: 'University of Auckland', short: 'Auckland',
    name: 'Master of Information Technology', lvl: 'pg', subj: ['it'], code: 'MInfoTech',
    city: B('অকল্যান্ড', 'Auckland'), area: 'metro',
    years: 1.5, dur: B('১২০, ১৮০ বা ২৪০ পয়েন্ট, আগের যোগ্যতার ওপর নির্ভর করে (অনার্স বা পোস্টগ্র্যাজুয়েট ডিপ্লোমা থাকলে ১২০; স্নাতক ডিগ্রি থাকলে ১৮০ বা ২৪০)। পেজে পূর্ণকালীন সময় "Varies" লেখা; খরচের হিসাবে ১৮০ পয়েন্ট ধরে আনুমানিক ১.৫ বছর নেওয়া হয়েছে।', '120, 180 or 240 points depending on your previous qualification (120 with an honours degree or postgraduate diploma; 180 or 240 with a bachelor’s degree). The page gives full-time duration as “Varies”; cost estimates here assume 180 points, about 1.5 years.'),
    fee: { amt: 57974, cur: 'NZD', per: 'year', yr: '2027' }, perYear: 57974,
    perYearNote: B('এর সাথে Student Services Fee প্রায় NZD 1,158', 'Plus a Student Services Fee of about NZD 1,158'),
    total: null,
    intakes: B('Semester One (১ মার্চ ২০২৭) · Semester Two (১৯ জুলাই ২০২৭)', 'Semester One (1 March 2027) · Semester Two (19 July 2027)'), months: [3, 7],
    eng: { ielts: 6.5, band: 6.0, txt: B('IELTS Academic ৬.৫, কোনো অংশ ৬.০-এর কম নয়', 'IELTS Academic 6.5, no band below 6.0') },
    entry: null, deposit: null, sch: null,
    src: [S('Auckland – Master of Information Technology', 'https://www.auckland.ac.nz/en/study/study-options/find-a-study-option/master-of-information-technology-minfotech.html')],
    checked: '2026-12-21'
  },
  {
    id: 'qm-mds', status: 'published', c: 'uk', inst: 'Queen Mary University of London', short: 'Queen Mary',
    name: 'MSc Data Science', lvl: 'pg', subj: ['data', 'it'], code: 'MSc',
    city: B('Mile End, লন্ডন', 'Mile End, London'), area: 'metro',
    years: 1, dur: B('১ বছর ফুল-টাইম', '1 year full-time'),
    fee: { amt: 36950, cur: 'GBP', per: 'year', yr: '2027-28' }, perYear: 36950,
    total: { amt: 36950, cur: 'GBP', yr: '2027-28' },
    intakes: B('সেপ্টেম্বর ২০২৭', 'September 2027'), months: [9],
    eng: { ielts: 6.5, band: 6.0, txt: B('IELTS Academic ৬.৫, প্রতিটি অংশে ৬.০ (Band 4)', 'IELTS Academic 6.5 overall with 6.0 in each band (Band 4)') },
    entry: null, deposit: { amt: 2000, cur: 'GBP', txt: B('শর্তসাপেক্ষ অফারে £2,000 ডিপোজিট; টিউশন থেকে কাটা হয় কিনা পেজে দেখো', '£2,000 deposit on a conditional offer; check on the page how it counts towards tuition') },
    sch: 'Queen Mary Global Excellence Scholarship',
    src: [S('Queen Mary – MSc Data Science', 'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/data-science-msc/'), S('Queen Mary – PGT key dates', 'https://www.qmul.ac.uk/postgraduate/taught/deadlines/')],
    checked: '2026-12-21'
  },
  {
    id: 'cov-mds', status: 'published', c: 'uk', inst: 'Coventry University', short: 'Coventry',
    name: 'Data Science MSc', lvl: 'pg', subj: ['data', 'it'], code: 'EEST036',
    city: B('কভেন্ট্রি', 'Coventry'), area: 'regional',
    areaNote: B('লন্ডনের বাইরে, তাই ভিসার জীবনযাত্রার হিসাব কম হারে', 'Outside London, so the lower visa living-cost rate applies'),
    years: 1, dur: B('১ বছর ফুল-টাইম; প্লেসমেন্টসহ ২ বছর পর্যন্ত', '1 year full-time; up to 2 years with a professional placement'),
    fee: { amt: 19500, cur: 'GBP', per: 'year', yr: '2026-27' }, perYear: 19500,
    perYearNote: B('প্লেসমেন্ট পেলে আলাদা £1,900 প্লেসমেন্ট ফি', 'A separate £1,900 placement fee if a placement is secured'),
    total: { amt: 19500, cur: 'GBP', yr: '2026-27' },
    intakes: B('জানুয়ারি · মার্চ · মে · জুলাই ২০২৭', 'January · March · May · July 2027'), months: [1, 3, 5, 7],
    eng: { ielts: 6.5, band: 5.5, txt: B('IELTS ৬.৫, কোনো অংশ ৫.৫-এর কম নয়', 'IELTS 6.5 overall, no component below 5.5') },
    entry: null, deposit: null, sch: null,
    note: B('আন্তর্জাতিক ফি প্রতি বছর বাড়তে পারে, তবে মূল্যস্ফীতির হারের চেয়ে ৫%-এর বেশি নয় (পেজ অনুযায়ী)', 'International fees may rise each year, by no more than 5% above inflation (per the page)'),
    src: [S('Coventry – Data Science MSc', 'https://www.coventry.ac.uk/course-structure/pg/ees/data-science-msc/'), S('Coventry – Apply as an international student', 'https://www.coventry.ac.uk/international-students-hub/apply/')],
    checked: '2026-12-21'
  },
  // Review queue: kept out of the student-facing list until every key field is confirmed.
  {
    id: 'uc-mads', status: 'pending', c: 'nz', inst: 'University of Canterbury', short: 'Canterbury',
    name: 'Master of Applied Data Science', lvl: 'pg', subj: ['data'],
    reason: B('পেজে শুধু ২০২৬ সালের ফি, আন্তর্জাতিক ফি স্পষ্ট নয়', 'The page shows 2026 fees only and the international fee is unclear'),
    src: [S('Canterbury – Master of Applied Data Science', 'https://www.canterbury.ac.nz/study/academic-study/qualifications/master-of-applied-data-science')],
    checked: '2026-12-21'
  },
  {
    id: 'uel-mbd', status: 'pending', c: 'uk', inst: 'University of East London', short: 'UEL',
    name: 'Course page could not be read', lvl: 'pg', subj: ['data'],
    reason: B('সাইটটা স্বয়ংক্রিয় যাচাই আটকে দেয়; হাতে খুলে দেখতে হবে', 'The site blocks automated checks; it needs a manual review'),
    src: [S('UEL – Courses', 'https://www.uel.ac.uk/')], checked: '2026-12-21'
  }
];

// Visa living-cost evidence, as published by each government (see the Student info guide on the home page).
const funds = {
  au: { per: 'year', amt: 29710, cur: 'AUD', extra: { amt: 2000, txt: B('ভ্রমণের টাকা (বাংলাদেশ থেকে)', 'Travel funds (from Bangladesh)') }, txt: B('বছরে AUD 29,710', 'AUD 29,710 a year'), src: S('Home Affairs – Student visa 500', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500') },
  ca: { per: 'first', amt: 23448, cur: 'CAD', txt: B('প্রথম বছরে CAD 23,448 (Quebec বাদে), টিউশন আর যাতায়াত আলাদা', 'CAD 23,448 for the first year (outside Quebec), plus tuition and travel'), src: S('IRCC – Proof of financial support', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html') },
  nz: { per: 'year', amt: 20000, cur: 'NZD', txt: B('বছরে NZD 20,000', 'NZD 20,000 a year'), src: S('Immigration NZ – Student fund requirements', 'https://immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/') },
  uk: { per: 'month9', london: 1570, other: 1203, cur: 'GBP', txt: B('লন্ডনে মাসে £1,570, বাইরে £1,203, সর্বোচ্চ ৯ মাস', '£1,570 a month in London, £1,203 elsewhere, up to 9 months'), src: S('GOV.UK – Money you need', 'https://www.gov.uk/student-visa/money') }
};

window.NSC = { courses, subjects, subjectAlias, levels, funds, asof: B('২১ ডিসেম্বর ২০২৬', '21 December 2026'), whatsapp: '61451869353' };
})();

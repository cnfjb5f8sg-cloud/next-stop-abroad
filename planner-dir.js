// Intake Planner stage 2: institution intake directory and scholarship calendar.
// Every value below was read on the official page linked in its record on 21 December 2026.
// Dates are ISO strings. A missing field means the page did not publish it when checked.
(() => {
const S = (n, u) => [n, u];
const dir = [
  // Australia
  { c: 'au', inst: 'UNSW Sydney', campus: 'Kensington', lvl: ['সব লেভেল', 'All levels'], rows: [
    { in: '2027-02', name: ['Term 1', 'Term 1'], orient: ['2027-02-08', '2027-02-12'], start: '2027-02-15' },
    { in: '2027-05', name: ['Term 2', 'Term 2'], orient: ['2027-05-24', '2027-05-28'], start: '2027-05-31' },
    { in: '2027-09', name: ['Term 3', 'Term 3'], orient: ['2027-09-06', '2027-09-10'], start: '2027-09-13' }],
    dl: ['আন্তর্জাতিক আবেদনের নির্দিষ্ট শেষ তারিখ নেই; Applicant Portal-এ Offer Round অনুযায়ী অফার হয়, অনুষদের কোটা ভরে গেলে পরের টার্মে যায়।', 'No fixed international closing date; offers follow the Applicant Portal offer rounds, and once a faculty quota fills, applications move to the next term.'],
    note: ['২০২৮ থেকে UNSW-এর একাডেমিক ক্যালেন্ডার বদলাচ্ছে (Flex-Semester)।', 'UNSW’s academic calendar changes from 2028 (Flex-Semester).'],
    src: [S('UNSW – Academic calendar', 'https://www.unsw.edu.au/student/managing-your-studies/key-dates/academic-calendar'), S('UNSW – Closing dates', 'https://www.unsw.edu.au/study/how-to-apply/application-deadline-dates')] },
  { c: 'au', inst: 'University of Wollongong', campus: 'Wollongong', lvl: ['সব লেভেল', 'All levels'], rows: [
    { in: '2027-03', name: ['Autumn session', 'Autumn session'], orient: ['2027-02-22'], start: '2027-03-01', enrol: '2027-03-12' },
    { in: '2027-07', name: ['Spring session', 'Spring session'], orient: ['2027-07-19'], start: '2027-07-26', enrol: '2027-08-06' }],
    dl: ['এই পেজে আন্তর্জাতিক আবেদনের শেষ তারিখ নেই; কোর্সের পেজ দেখো।', 'This page gives no international closing date; check the course page.'],
    note: ['Orientation-এর তারিখ মানে সেই সপ্তাহের শুরু। "শেষ enrol" মানে নিজে বিষয় যোগ করার শেষ দিন।', 'Orientation dates are the start of that week. "Last enrolment" is the last day to add subjects yourself.'],
    src: [S('UOW – Key dates', 'https://www.uow.edu.au/student/dates/')] },
  { c: 'au', inst: 'Western Sydney University', campus: 'Parramatta and others', lvl: ['সব লেভেল', 'All levels'], rows: [
    { in: '2027-03', name: ['Autumn (Welcome Week)', 'Autumn (Welcome Week)'], orient: ['2027-02-22', '2027-02-26'] }],
    dl: ['প্রোগ্রাম অনুযায়ী আবেদন খোলে ও বন্ধ হয়; কিছু ২০২৭ প্রোগ্রাম এখনো খোলেনি।', 'Applications open and close by program; some 2027 programs are not open yet.'],
    src: [S('WSU – Orientation', 'https://www.westernsydney.edu.au/orientation'), S('WSU – Postgraduate applications', 'https://www.westernsydney.edu.au/future/study/how-to-apply/postgraduate-students')] },
  { c: 'au', inst: 'Deakin University', campus: 'Melbourne, Geelong and others', lvl: ['সব লেভেল', 'All levels'], rows: [
    { in: '2027-03', name: ['Trimester 1 (March)', 'Trimester 1 (March)'] },
    { in: '2027-07', name: ['Trimester 2 (July)', 'Trimester 2 (July)'] },
    { in: '2027-11', name: ['Trimester 3 (November)', 'Trimester 3 (November)'] }],
    dl: ['আন্তর্জাতিক আবেদনের শেষ তারিখ intake আর দেশ অনুযায়ী আলাদা, ভিসার সময় মাথায় রেখে।', 'International closing dates vary by intake and country, to allow time for visas.'],
    note: ['রিসার্চ ডিগ্রির ২০২৭ intake: ২৫ ফেব্রুয়ারি, ৬ মে, ১ জুলাই, ২৮ অক্টোবর।', 'Research degree intakes in 2027: 25 February, 6 May, 1 July, 28 October.'],
    src: [S('Deakin – Application dates', 'https://www.deakin.edu.au/study/how-to-apply/application-dates')] },
  // Canada
  { c: 'ca', inst: 'University of Toronto', campus: 'St. George, Mississauga, Scarborough', lvl: ['ব্যাচেলর', 'Undergraduate'], rows: [
    { in: '2027-09', name: ['Fall 2027', 'Fall 2027'], early: '2026-11-07', deadline: '2027-01-15' }],
    dl: ['আন্তর্জাতিক আবেদন: আগাম আবেদনের পরামর্শকৃত তারিখ ৭ নভেম্বর ২০২৬, শেষ তারিখ ১৫ জানুয়ারি ২০২৭ (বেশিরভাগ অনুষদে)।', 'International applicants: recommended early date 7 November 2026, deadline 15 January 2027 (most faculties).'],
    src: [S('U of T – Dates & deadlines', 'https://future.utoronto.ca/deadlines')] },
  { c: 'ca', inst: 'York University', campus: 'Toronto', lvl: ['ব্যাচেলর', 'Undergraduate'], rows: [
    { in: '2027-05', name: ['Summer 2027 (May)', 'Summer 2027 (May)'], deadline: '2027-04-01' },
    { in: '2027-09', name: ['Fall 2027 (September)', 'Fall 2027 (September)'], deadline: '2027-03-24' }],
    dl: ['Winter 2027 আন্তর্জাতিক শিক্ষার্থীদের জন্য বন্ধ। প্রোগ্রাম ভরে না যাওয়া পর্যন্ত আবেদন দেখা হয়।', 'Winter 2027 is closed to international students. Applications are assessed until each program is full.'],
    src: [S('York – Undergraduate deadlines', 'https://futurestudents.yorku.ca/requirements/deadlines')] },
  { c: 'ca', inst: 'University of Manitoba (University 1)', campus: 'Winnipeg', lvl: ['প্রথম বর্ষ (University 1)', 'First year (University 1)'], rows: [
    { in: '2027-09', name: ['Fall 2027', 'Fall 2027'], opens: ['অক্টোবরের শুরু', 'Early October'], deadline: '2027-05-01' }],
    dl: ['আন্তর্জাতিক direct entry: Fall-এর শেষ তারিখ ১ মে; Winter-এর ১ অক্টোবর (আসন থাকলে)। আবেদন ফি CAD 130।', 'International direct entry: Fall deadline 1 May; Winter 1 October (space permitting). Application fee CAD 130.'],
    src: [S('UM – University 1', 'https://umanitoba.ca/explore/programs-of-study/university-1')] },
  { c: 'ca', inst: 'Memorial University of Newfoundland', campus: 'St. John’s', lvl: ['ব্যাচেলর', 'Undergraduate'], rows: [
    { in: '2027-09', name: ['Fall 2027', 'Fall 2027'], opens: ['১০ সেপ্টেম্বর ২০২৬', '10 September 2026'], early: '2027-03-01', docs: '2027-08-20', deadline: '2027-09-09' }],
    dl: ['১ মার্চ "priority" তারিখ; আন্তর্জাতিক শিক্ষার্থীদের ক্লাস শুরুর অন্তত ১২ সপ্তাহ আগে আবেদনের পরামর্শ।', '1 March is the priority date; international students are advised to apply at least 12 weeks before the semester starts.'],
    src: [S('Memorial – Admission deadlines', 'https://www.mun.ca/undergrad/admissions/admission-deadlines/')] },
  { c: 'ca', inst: 'Seneca Polytechnic', campus: 'Toronto', lvl: ['ডিপ্লোমা ও Graduate Certificate', 'Diplomas and graduate certificates'], rows: [
    { in: '2027-05', name: ['May 2027', 'May 2027'], opens: ['জুন ২০২৬', 'June 2026'] },
    { in: '2027-09', name: ['September 2027', 'September 2027'], opens: ['অক্টোবর ২০২৬', 'October 2026'] }],
    dl: ['ক্লাসের প্রথম দিন পর্যন্ত ভর্তি দেয়, তবে প্রোগ্রাম ভরে গেলে আবেদন নেয় না। পুরো টিউশনের শেষ তারিখ অফার লেটারে থাকে। আবেদন ফি CAD 90।', 'Admits up to the first day of classes, but stops when a program is full. The full-tuition deadline is on the offer letter. Application fee CAD 90.'],
    src: [S('Seneca – International offers', 'https://www.senecapolytechnic.ca/international/programs/international-offers-of-admission.html'), S('Seneca – Admissions FAQ', 'https://www.senecapolytechnic.ca/international/apply/how-to-apply/FAQ.html')] },
  // New Zealand
  { c: 'nz', inst: 'University of Auckland', campus: 'Auckland', lvl: ['ব্যাচেলর ও মাস্টার্স', 'Undergraduate and postgraduate'], rows: [
    { in: '2027-07', name: ['Semester Two 2027', 'Semester Two 2027'], deadline: '2027-06-08' }],
    dl: ['Semester One 2027-এর সাধারণ শেষ তারিখ ছিল ৮ ডিসেম্বর ২০২৬ (আন্তর্জাতিক পোস্টগ্র্যাজুয়েট ১ ডিসেম্বর)। পরে আসা আবেদন আসন থাকলে দেখা হয়।', 'Semester One 2027 closed on 8 December 2026 (international postgraduate 1 December). Later applications are considered only if places remain.'],
    src: [S('Auckland – 2027 closing dates', 'https://www.auckland.ac.nz/en/about-us/about-the-university/the-university/official-publications/university-calendar/current-calendar/key-university-dates/closing-dates-for-admission.html'), S('Auckland – Postgraduate closing dates', 'https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/postgraduate-application-closing-dates.html')] },
  { c: 'nz', inst: 'Massey University', campus: 'Palmerston North, Auckland, Wellington', lvl: ['সাধারণ যোগ্যতা', 'Standard qualifications'], rows: [
    { in: '2027-02', name: ['Semester One 2027', 'Semester One 2027'], deadline: '2026-10-31', orient: ['2027-02-15', '2027-02-19'], start: '2027-02-22' },
    { in: '2027-07', name: ['Semester Two 2027', 'Semester Two 2027'], deadline: '2027-05-01', orient: ['2027-07-05', '2027-07-09'], start: '2027-07-12' }],
    dl: ['নতুন আন্তর্জাতিক শিক্ষার্থীদের তারিখ; পরে আসা আবেদন আসন থাকলে দেখা হয়।', 'Dates for new international students; later applications are considered if places remain.'],
    src: [S('Massey – Admission due dates', 'https://www.massey.ac.nz/study/admission-and-enrolment/key-admission-and-course-enrolment-dates/admission-application-due-dates/'), S('Massey – Key dates', 'https://www.massey.ac.nz/study/key-dates-for-semesters-exam-periods-other-events/')] },
  { c: 'nz', inst: 'University of Canterbury', campus: 'Christchurch', lvl: ['সব লেভেল', 'All levels'], rows: [
    { in: '2027-02', name: ['Semester One 2027', 'Semester One 2027'], deadline: '2026-12-01', start: '2027-02-22' },
    { in: '2027-07', name: ['Semester Two 2027', 'Semester Two 2027'], deadline: '2027-05-01', start: '2027-07-19' }],
    dl: ['আন্তর্জাতিক শিক্ষার্থীদের সুপারিশকৃত শেষ তারিখ; দেরিতে আবেদনে ভিসা সময়মতো না হওয়ার ঝুঁকি আছে।', 'Recommended closing dates for international students; late applicants risk not getting a visa in time.'],
    src: [S('UC – Enrolment dates', 'https://www.canterbury.ac.nz/study/study-support-info/dates-and-timetables/enrolment-dates'), S('UC – Key university dates', 'https://www.canterbury.ac.nz/study/study-support-info/dates-and-timetables/key-university-dates')] },
  // United Kingdom
  { c: 'uk', inst: 'Coventry University', campus: 'Coventry', lvl: ['আন্তর্জাতিক আবেদন', 'International applications'], rows: [
    { in: '2027-03', name: ['March 2027', 'March 2027'], deadline: '2027-01-27', cond: '2027-02-01', enrol: '2027-03-22' },
    { in: '2027-05', name: ['May 2027', 'May 2027'], deadline: '2027-04-05', cond: '2027-04-08', enrol: '2027-06-01' },
    { in: '2027-07', name: ['July 2027', 'July 2027'], deadline: '2027-05-25', cond: '2027-05-28', enrol: '2027-07-19' }],
    dl: ['সেপ্টেম্বর ২০২৭-এর আন্তর্জাতিক তারিখ এই পেজে এখনো নেই।', 'September 2027 international dates are not on this page yet.'],
    src: [S('Coventry – Apply as an international student', 'https://www.coventry.ac.uk/international-students-hub/apply/')] },
  { c: 'uk', inst: 'Queen Mary University of London', campus: 'London', lvl: ['মাস্টার্স (taught)', 'Postgraduate taught'], rows: [
    { in: '2027-09', name: ['September 2027', 'September 2027'], opens: ['১৪ সেপ্টেম্বর ২০২৬', '14 September 2026'], deadline: '2027-09-20', cas: '2027-09-13', orient: ['2027-09-13'] }],
    dl: ['Student visa লাগে এমন আবেদনকারীর শেষ তারিখ; কিছু প্রোগ্রামে আগে বন্ধ হয়। ATAS লাগলে পরামর্শকৃত শেষ তারিখ ১২ জুলাই ২০২৭।', 'Deadline for applicants who need a Student visa; some programmes close earlier. If you need ATAS, the advisory deadline is 12 July 2027.'],
    note: ['CAS চাওয়ার শেষ দিন আর Welcome Week দুটোই ১৩ সেপ্টেম্বর ২০২৭। ভিসার সময় মাথায় রেখে অনেক আগে আবেদন করো।', 'The CAS request deadline and Welcome Week are both 13 September 2027. Apply well before, to leave time for the visa.'],
    src: [S('Queen Mary – PGT key dates', 'https://www.qmul.ac.uk/postgraduate/taught/deadlines/')] },
  { c: 'uk', inst: 'University of East London', campus: 'London', lvl: ['আন্তর্জাতিক আবেদন', 'International applications'], rows: [
    { in: '2027-09', name: ['September 2027', 'September 2027'] }],
    dl: ['সেপ্টেম্বর ২০২৭-এর আবেদন, CAS আর শুরুর তারিখ এখনো প্রকাশিত হয়নি; নিশ্চিত হলে পেজে দেওয়া হবে।', 'September 2027 application, CAS and start dates are not published yet; the page will be updated once confirmed.'],
    src: [S('UEL – International admission deadlines', 'https://www.uel.ac.uk/international/international-admission-deadlines')] }
];

const sch = [
  { c: 'uk', name: 'Chevening Scholarship', by: ['যুক্তরাজ্য সরকার', 'UK government'], lvl: ['মাস্টার্স', 'Master’s'], val: ['অফিশিয়াল পেজে দেখো', 'See the official page'], status: 'closed', when: ['২০২৭–২৮ চক্রের আবেদন বন্ধ। এই চক্রে আবেদন খুলেছিল আগস্ট ২০২৬-এ, বন্ধ হয়েছে অক্টোবর ২০২৬-এ।', 'The 2027–28 round is closed. It opened in August 2026 and closed in October 2026.'], how: ['অন্তত ২ বছরের কাজের অভিজ্ঞতা লাগে, আর পড়া শেষে অন্তত ২ বছর নিজের দেশে ফেরার অঙ্গীকার।', 'Needs at least two years of work experience and a commitment to return home for at least two years.'], src: [S('Chevening – Bangladesh', 'https://www.chevening.org/scholarship/bangladesh/'), S('Chevening – Timeline', 'https://www.chevening.org/scholarships/application-timeline/')] },
  { c: 'uk', name: 'Commonwealth Master’s Scholarships', by: ['Commonwealth Scholarship Commission', 'Commonwealth Scholarship Commission'], lvl: ['মাস্টার্স', 'Master’s'], val: ['অফিশিয়াল পেজে দেখো', 'See the official page'], status: 'closed', when: ['২০২৭/২৮ শিক্ষাবর্ষের আবেদন ২০ অক্টোবর ২০২৬ বন্ধ হয়েছে।', 'Applications for 2027/28 closed on 20 October 2026.'], how: ['CSC আর জাতীয় nominating agency দুই জায়গাতেই আবেদন করতে হয়; সরাসরি আবেদন নেওয়া হয় না।', 'You apply to both the CSC and a national nominating agency; direct applications are not accepted.'], src: [S('CSC – Commonwealth Master’s Scholarships', 'https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/')] },
  { c: 'uk', name: 'Queen Mary Global Excellence Scholarship', by: ['Queen Mary University of London', 'Queen Mary University of London'], lvl: ['মাস্টার্স (taught), সেপ্টেম্বর ২০২৭', 'Postgraduate taught, September 2027'], val: ['£8,000', '£8,000'], status: 'open', date: '2027-04-30', when: ['এপ্রিল ২০২৭ পর্যন্ত, যতক্ষণ বৃত্তি থাকে (rolling)।', 'Until April 2027, awarded on a rolling basis.'], how: ['First class বা সমমানের ডিগ্রি, overseas fee status আর অফার লাগে; অফারের পরে ফর্ম পাঠানো হয়।', 'Needs a first-class degree or equivalent, overseas fee status and an offer; the form is sent after the offer.'], src: [S('Queen Mary – Global Excellence Scholarship', 'https://www.qmul.ac.uk/scholarships/items/global-excellence-scholarship--postgraduate-taught-september-2027.html')] },
  { c: 'ca', name: 'York President’s International Scholarship of Excellence', by: ['York University', 'York University'], lvl: ['ব্যাচেলর, Fall 2027', 'Undergraduate, Fall 2027'], val: ['প্রতিষ্ঠানের পেজে দেখো', 'See the university page'], status: 'open', date: '2027-01-27', when: ['শিক্ষার্থীর আবেদনের শেষ তারিখ ২৭ জানুয়ারি ২০২৭; মনোনয়ন ও রেফারেন্স ৪ ফেব্রুয়ারি ২০২৭।', 'Student deadline 27 January 2027; nomination and reference 4 February 2027.'], how: ['আগে York-এ ভর্তির আবেদন করে রেফারেন্স নম্বর নিতে হয়।', 'Apply to York first to get your reference number.'], src: [S('York – PISE guides', 'https://futurestudents.yorku.ca/presidents-international-scholarship-excellence-application-guides')] },
  { c: 'ca', name: 'Seneca Entrance Scholarship', by: ['Seneca Polytechnic', 'Seneca Polytechnic'], lvl: ['ফুল-টাইম প্রোগ্রাম', 'Full-time programs'], val: ['CAD 5,000 পর্যন্ত', 'Up to CAD 5,000'], status: 'auto', when: ['সেপ্টেম্বর ২০২৬, জানুয়ারি ২০২৭ বা মে ২০২৭-এ শুরু হওয়া প্রোগ্রামে।', 'For programs starting September 2026, January 2027 or May 2027.'], how: ['শর্ত পূরণ করলে আলাদা আবেদন ছাড়াই পাওয়া যায়।', 'Automatic if you meet the criteria.'], src: [S('Seneca – Entrance scholarship', 'https://www.senecapolytechnic.ca/international/entrance-scholarship-for-all-international-students.html')] }
];

Object.assign(window.NSP, { dir, sch, dirAsof: ['২১ ডিসেম্বর ২০২৬', '21 December 2026'] });
})();

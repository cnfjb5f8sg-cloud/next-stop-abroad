// Intake Planner content. Pairs are [Bangla, English].
// Official figures were checked on 21 December 2026 against the pages in SRC.
// Intake months are general patterns, not institution deadlines.
window.NSP = (() => {
const SRC = {
  au500: ['Home Affairs – Student visa (subclass 500)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
  auPrio: ['Home Affairs – Student visa processing priorities', 'https://immi.homeaffairs.gov.au/Visa-subsite/Pages/Processing-times/student-visa-processing-priorities.aspx'],
  auTimes: ['Home Affairs – Global visa processing times', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times'],
  studyAu: ['Study Australia', 'https://www.studyaustralia.gov.au/'],
  cricos: ['CRICOS', 'https://cricos.education.gov.au/'],
  caSp: ['IRCC – Study permit', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html'],
  caFin: ['IRCC – Proof of financial support', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html'],
  caPal: ['IRCC – PAL/TAL', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/provincial-attestation-letter.html'],
  caDli: ['IRCC – Designated learning institutions', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html'],
  caPgwp: ['IRCC – PGWP eligibility', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html'],
  caTimes: ['IRCC – Check processing times', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html'],
  eduCa: ['EduCanada', 'https://www.educanada.ca/'],
  nzFps: ['Immigration NZ – Fee Paying Student Visa', 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/'],
  nzFunds: ['Immigration NZ – Student fund requirements', 'https://immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/'],
  nzqa: ['NZQA', 'https://www.nzqa.govt.nz/'],
  studyNz: ['Study with New Zealand', 'https://www.studywithnewzealand.govt.nz/'],
  ukMain: ['GOV.UK – Student visa', 'https://www.gov.uk/student-visa'],
  ukMoney: ['GOV.UK – Money you need', 'https://www.gov.uk/student-visa/money'],
  ukTb: ['GOV.UK – TB test countries', 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk'],
  ukIhs: ['GOV.UK – Health surcharge', 'https://www.gov.uk/healthcare-immigration-application/how-much-pay'],
  ucas: ['UCAS', 'https://www.ucas.com/'],
  studyUk: ['Study UK – British Council', 'https://study-uk.britishcouncil.org/'],
  ukcisa: ['UKCISA', 'https://www.ukcisa.org.uk/']
};

const ASOF = ['২১ ডিসেম্বর ২০২৬', '21 December 2026'];
const MONTHS = [['জানু', 'Jan'], ['ফেব্রু', 'Feb'], ['মার্চ', 'Mar'], ['এপ্রিল', 'Apr'], ['মে', 'May'], ['জুন', 'Jun'], ['জুলাই', 'Jul'], ['আগস্ট', 'Aug'], ['সেপ্টে', 'Sep'], ['অক্টো', 'Oct'], ['নভে', 'Nov'], ['ডিসে', 'Dec']];

// Country intake patterns. m: month index (0 = January). major: main intake.
const countries = {
  au: {
    name: ['অস্ট্রেলিয়া', 'Australia'], loc: ['অস্ট্রেলিয়ায়', 'Australia'], cur: 'AUD', visa: ['Student visa (subclass 500)', 'Student visa (subclass 500)'],
    land: ['সিডনি অপেরা হাউস ও হারবার ব্রিজ', 'Sydney Opera House and Harbour Bridge'],
    intakes: [{ m: 1, major: true, t: ['ফেব্রুয়ারি–মার্চ: প্রথম সেমিস্টার', 'February–March: first semester'] }, { m: 6, major: true, t: ['জুলাই: দ্বিতীয় সেমিস্টার', 'July: second semester'] }, { m: 10, t: ['অক্টোবর–নভেম্বর: নির্দিষ্ট কিছু প্রতিষ্ঠানে', 'October–November: selected institutions'] }],
    calendar: ['বেশিরভাগ বিশ্ববিদ্যালয় দুই সেমিস্টারে চলে, কিছু বিশ্ববিদ্যালয় তিনটা trimester-এ। TAFE আর ভোকেশনাল কলেজে বছরে কয়েকবার ভর্তি হয়, প্রতিষ্ঠান নিজের তারিখ ঠিক করে।', 'Most universities run two semesters and some run three trimesters. TAFE and vocational colleges take students several times a year on their own dates.'],
    providers: [[['বিশ্ববিদ্যালয়', 'Universities'], ['ব্যাচেলর, মাস্টার্স, রিসার্চ; মূল ভর্তি ফেব্রুয়ারি ও জুলাই', 'Bachelor’s, master’s, research; main starts February and July']], [['উচ্চশিক্ষা ইনস্টিটিউট', 'Higher education institutes'], ['ডিগ্রি ও ডিপ্লোমা, প্রায়ই trimester', 'Degrees and diplomas, often in trimesters']], [['TAFE ও ভোকেশনাল কলেজ', 'TAFE and vocational colleges'], ['Certificate থেকে Advanced Diploma; বছরে কয়েকটা intake', 'Certificate to Advanced Diploma; several intakes a year']], [['Foundation প্রোগ্রাম', 'Foundation programs'], ['বিশ্ববিদ্যালয়ে ঢোকার আগের প্রস্তুতি; একাধিক শুরুর তারিখ', 'Preparation before university; several start dates']], [['রিসার্চ (MPhil, PhD)', 'Research (MPhil, PhD)'], ['সুপারভাইজার ও বৃত্তির উপর শুরুর তারিখ নির্ভর করে', 'Start depends on supervisor and scholarship']]],
    check: [['CRICOS-এ প্রতিষ্ঠান ও কোর্স নিবন্ধিত কি না', 'Is the provider and course on CRICOS?'], SRC.cricos],
    srcs: [SRC.studyAu, SRC.cricos, SRC.au500]
  },
  ca: {
    name: ['কানাডা', 'Canada'], loc: ['কানাডায়', 'Canada'], cur: 'CAD', visa: ['Study permit', 'Study permit'],
    land: ['CN টাওয়ার ও ম্যাপল পাতা', 'CN Tower and maple leaves'],
    intakes: [{ m: 8, major: true, t: ['সেপ্টেম্বর: Fall, প্রধান intake', 'September: Fall, the main intake'] }, { m: 0, major: true, t: ['জানুয়ারি: Winter', 'January: Winter'] }, { m: 4, t: ['মে: Spring/Summer, প্রতিষ্ঠান অনুযায়ী', 'May: Spring/Summer, depending on institution'] }],
    calendar: ['বিশ্ববিদ্যালয়ে মূল ভর্তি সেপ্টেম্বরে, কিছু প্রোগ্রামে জানুয়ারিতে। কলেজ ও পলিটেকনিকে সাধারণত সেপ্টেম্বর, জানুয়ারি ও মে। প্রতিটা প্রদেশের নিজস্ব নিয়ম আর খরচ আছে, Quebec-এ আলাদা CAQ লাগে।', 'Universities start mainly in September, some programs in January. Colleges and polytechnics usually start in September, January and May. Each province has its own rules and costs, and Quebec needs a separate CAQ.'],
    providers: [[['বিশ্ববিদ্যালয়', 'Universities'], ['ব্যাচেলর, মাস্টার্স, PhD; মূলত সেপ্টেম্বর', 'Bachelor’s, master’s, PhD; mainly September']], [['কলেজ ও পলিটেকনিক', 'Colleges and polytechnics'], ['ডিপ্লোমা, Graduate Certificate, কিছু ডিগ্রি; তিনটা intake', 'Diplomas, graduate certificates, some degrees; three intakes']], [['ভোকেশনাল প্রোগ্রাম', 'Vocational programs'], ['প্রদেশ ও প্রতিষ্ঠান অনুযায়ী', 'By province and institution']], [['Quebec-এর প্রতিষ্ঠান', 'Quebec institutions'], ['CAQ আর Quebec-এর নিজস্ব টাকার শর্ত', 'CAQ and Quebec’s own funds rules']]],
    check: [['প্রতিষ্ঠান DLI তালিকায় আছে কি না, আর প্রোগ্রাম PGWP-যোগ্য কি না', 'Is the school a DLI, and is the program PGWP-eligible?'], SRC.caDli],
    srcs: [SRC.eduCa, SRC.caSp, SRC.caDli]
  },
  nz: {
    name: ['নিউজিল্যান্ড', 'New Zealand'], loc: ['নিউজিল্যান্ডে', 'New Zealand'], cur: 'NZD', visa: ['Fee Paying Student Visa', 'Fee Paying Student Visa'],
    land: ['স্কাই টাওয়ার ও সবুজ পাহাড়', 'Sky Tower and green hills'],
    intakes: [{ m: 1, major: true, t: ['ফেব্রুয়ারি–মার্চ: প্রথম সেমিস্টার', 'February–March: first semester'] }, { m: 6, major: true, t: ['জুলাই: দ্বিতীয় সেমিস্টার', 'July: second semester'] }, { m: 9, t: ['প্রতিষ্ঠান অনুযায়ী বাড়তি intake', 'Extra provider-specific intakes'] }],
    calendar: ['বিশ্ববিদ্যালয় দুই সেমিস্টারে চলে, ফেব্রুয়ারি–মার্চ আর জুলাই। পলিটেকনিক ও প্রাইভেট প্রতিষ্ঠানে আরও কয়েকটা শুরুর তারিখ থাকে। NZQCF লেভেল দেখে বোঝা যায় কোর্সটা কোন স্তরের।', 'Universities run two semesters, February–March and July. Polytechnics and private providers have more start dates. The NZQCF level tells you what level a course is.'],
    providers: [[['৮টা বিশ্ববিদ্যালয়', '8 universities'], ['Auckland · AUT · Waikato · Massey · Victoria University of Wellington · Canterbury · Lincoln · Otago', 'Auckland · AUT · Waikato · Massey · Victoria University of Wellington · Canterbury · Lincoln · Otago']], [['পলিটেকনিক ও ফলিত শিক্ষা', 'Polytechnics and applied education'], ['Certificate, Diploma, ডিগ্রি; একাধিক intake', 'Certificates, diplomas, degrees; several intakes']], [['প্রাইভেট প্রতিষ্ঠান', 'Private training establishments'], ['NZQA-তে নিবন্ধন যাচাই করতে হবে', 'Check NZQA registration']], [['পোস্টগ্র্যাজুয়েট ও রিসার্চ', 'Postgraduate and research'], ['Graduate Diploma থেকে PhD', 'Graduate diploma to PhD']]],
    check: [['NZQA-তে প্রতিষ্ঠান ও যোগ্যতার লেভেল', 'Provider and qualification level on NZQA'], SRC.nzqa],
    srcs: [SRC.studyNz, SRC.nzqa, SRC.nzFps]
  },
  uk: {
    name: ['যুক্তরাজ্য', 'United Kingdom'], loc: ['যুক্তরাজ্যে', 'the United Kingdom'], cur: 'GBP', visa: ['Student visa', 'Student visa'],
    land: ['বিগ বেন ও পুরোনো বিশ্ববিদ্যালয় ভবন', 'Big Ben and historic university buildings'],
    intakes: [{ m: 8, major: true, t: ['সেপ্টেম্বর–অক্টোবর: প্রধান intake', 'September–October: the main intake'] }, { m: 0, t: ['জানুয়ারি–ফেব্রুয়ারি: দ্বিতীয় intake', 'January–February: second intake'] }, { m: 4, t: ['মে: নির্দিষ্ট কিছু প্রতিষ্ঠান ও কোর্সে', 'May: selected institutions and courses'] }],
    calendar: ['মূল শিক্ষাবর্ষ শুরু সেপ্টেম্বর–অক্টোবরে। ব্যাচেলরের আবেদন সাধারণত UCAS দিয়ে হয়, মাস্টার্সে সাধারণত সরাসরি বিশ্ববিদ্যালয়ে। Foundation, International Year One, Top-up আর Pre-masters প্রোগ্রামের শুরুর তারিখ আলাদা।', 'The main academic year starts in September–October. Undergraduate applications usually go through UCAS; postgraduate applications usually go straight to the university. Foundation, International Year One, top-up and pre-masters programs have their own start dates.'],
    providers: [[['ব্যাচেলর', 'Undergraduate'], ['সাধারণত UCAS দিয়ে আবেদন', 'Usually applied for through UCAS']], [['মাস্টার্স (taught)', 'Postgraduate taught'], ['সরাসরি বিশ্ববিদ্যালয়ে; সেপ্টেম্বর ও জানুয়ারি', 'Direct to the university; September and January']], [['Foundation · IY1 · Pre-masters', 'Foundation · IY1 · Pre-masters'], ['প্রায়ই একাধিক শুরুর তারিখ', 'Often several start dates']], [['Top-up ডিগ্রি', 'Top-up degrees'], ['ডিপ্লোমা থেকে ব্যাচেলর শেষ করা', 'Finishing a bachelor’s from a diploma']], [['রিসার্চ (PhD)', 'Research (PhD)'], ['শুরুর তারিখ সুপারভাইজার ও বৃত্তির উপর', 'Start depends on supervisor and funding']]],
    check: [['বিশ্ববিদ্যালয় Student sponsor লাইসেন্সধারী কি না', 'Is the university a licensed Student sponsor?'], SRC.ukMain],
    srcs: [SRC.ucas, SRC.studyUk, SRC.ukMain]
  }
};

// Milestone explanations. n name, w what, y why, s when to start, d documents, x common mistake.
const K = {
  assess: { n: ['একাডেমিক যোগ্যতা যাচাই', 'Academic eligibility assessment'], w: ['তোমার SSC, HSC বা ডিগ্রির ফল, বিষয় আর গ্যাপ দেখে কোন লেভেলে ভর্তি সম্ভব তা ঠিক করা।', 'Working out which level you can enter from your results, subjects and any gap.'], y: ['ভুল লেভেলে আবেদন করলে সময় আর আবেদন ফি দুটোই নষ্ট হয়।', 'Applying at the wrong level wastes time and application fees.'], s: ['লক্ষ্য intake-এর ১২–১৫ মাস আগে।', '12–15 months before your target intake.'], d: ['মার্কশিট, সার্টিফিকেট, CV, গ্যাপের প্রমাণ', 'Transcripts, certificates, CV, gap evidence'], x: ['শুধু র‍্যাংকিং দেখে বিশ্ববিদ্যালয় বাছাই করা, ভর্তির শর্ত না পড়ে।', 'Choosing by ranking alone without reading the entry requirements.'] },
  select: { n: ['কোর্স ও প্রতিষ্ঠান বাছাই', 'Course and institution selection'], w: ['বিষয়, প্রতিষ্ঠান, শহর আর খরচ মিলিয়ে ৩–৫টার একটা ছোট তালিকা।', 'A shortlist of 3–5 options by subject, institution, city and cost.'], y: ['ক্যারিয়ার, বাজেট আর ভিসার শর্ত একসাথে মিলতে হয়।', 'Career, budget and visa rules all need to line up.'], s: ['intake-এর ১০–১২ মাস আগে।', '10–12 months before the intake.'], d: ['বাজেট, শর্টলিস্ট, প্রতিটা কোর্সের পেজ', 'Budget, shortlist, each course page'], x: ['প্রতিষ্ঠান সরকারি তালিকায় নিবন্ধিত কি না যাচাই না করা।', 'Not checking the institution is on the official register.'] },
  province: { n: ['প্রদেশ ও শহর বাছাই', 'Province and city selection'], w: ['কোন প্রদেশে পড়বে তা ঠিক করা।', 'Choosing the province you will study in.'], y: ['খরচ, PAL/TAL-এর নিয়ম আর Quebec-এর CAQ প্রদেশভেদে আলাদা।', 'Costs, PAL/TAL rules and Quebec’s CAQ differ by province.'], s: ['কোর্স বাছাইয়ের সাথেই।', 'Alongside course selection.'], d: ['প্রদেশের খরচের তুলনা', 'Cost comparison by province'], x: ['Quebec-এ CAQ লাগবে সেটা না জেনে আবেদন করা।', 'Applying in Quebec without planning for the CAQ.'] },
  dli: { n: ['DLI যাচাই', 'Designated Learning Institution check'], w: ['শুধু DLI তালিকার প্রতিষ্ঠানই study permit-এর জন্য ভর্তি দিতে পারে।', 'Only designated learning institutions can admit study permit students.'], y: ['DLI না হলে study permit পাওয়া যাবে না।', 'Without a DLI there is no study permit.'], s: ['আবেদনের আগে।', 'Before you apply.'], d: ['IRCC-র DLI তালিকা', 'IRCC’s DLI list'], x: ['একই নামের অন্য ক্যাম্পাসকে DLI ধরে নেওয়া।', 'Assuming another campus with a similar name is the DLI.'] },
  pgwp: { n: ['প্রোগ্রামের PGWP যোগ্যতা', 'Program PGWP eligibility'], w: ['পাস করার পর কাজের পারমিট (PGWP) পাওয়ার যোগ্য কি না দেখা।', 'Checking whether the program can lead to a Post-Graduation Work Permit.'], y: ['সব প্রোগ্রাম যোগ্য নয়; কলেজ প্রোগ্রামে field of study শর্ত আছে।', 'Not every program qualifies; college programs have a field-of-study rule.'], s: ['কোর্স বাছাইয়ের সময়।', 'While choosing the course.'], d: ['প্রোগ্রামের দৈর্ঘ্য ও কোড', 'Program length and code'], x: ['৮ মাসের কম প্রোগ্রাম নেওয়া, যা PGWP-যোগ্য নয়।', 'Taking a program under 8 months, which is not PGWP-eligible.'] },
  nzqa: { n: ['NZQA যোগ্যতা যাচাই', 'NZQA qualification research'], w: ['কোর্সটা NZQCF-এর কোন লেভেলে, আর প্রতিষ্ঠান NZQA-তে নিবন্ধিত কি না।', 'Which NZQCF level the course is and whether the provider is NZQA-registered.'], y: ['লেভেল দেখে পরে কাজের ভিসা আর পরিবারের সুযোগ বোঝা যায়।', 'The level affects later work visas and family options.'], s: ['কোর্স বাছাইয়ের সময়।', 'While choosing the course.'], d: ['কোর্সের লেভেল ও ক্রেডিট', 'Course level and credits'], x: ['লেভেল ৭ আর লেভেল ৯ গুলিয়ে ফেলা।', 'Mixing up level 7 and level 9 qualifications.'] },
  english: { n: ['IELTS/PTE প্রস্তুতি', 'IELTS or PTE preparation'], w: ['ভর্তি আর ভিসার জন্য গ্রহণযোগ্য ইংরেজি টেস্ট দেওয়া।', 'Taking an English test accepted for admission and the visa.'], y: ['বেশিরভাগ অফারে স্কোর লাগে; Australia ও UK-তে ভিসার নিজস্ব শর্তও আছে।', 'Most offers need a score; Australia and the UK also set visa rules.'], s: ['intake-এর ৮–১০ মাস আগে।', '8–10 months before the intake.'], d: ['পাসপোর্ট (টেস্ট বুকিংয়ের জন্য)', 'Passport (to book the test)'], x: ['ভিসায় গ্রহণযোগ্য টেস্ট কি না না দেখে টেস্ট দেওয়া।', 'Sitting a test without checking it is accepted for the visa.'] },
  englishCa: { n: ['ইংরেজি বা ফরাসি প্রস্তুতি', 'English or French preparation'], w: ['প্রতিষ্ঠানের চাহিদা মতো ভাষার টেস্ট দেওয়া।', 'Taking the language test your school asks for.'], y: ['ভর্তির জন্য লাগে, পরে PGWP-তে CLB 7 বা CLB 5 লাগে।', 'Needed for admission, and later the PGWP needs CLB 7 or CLB 5.'], s: ['intake-এর ৮–১০ মাস আগে।', '8–10 months before the intake.'], d: ['পাসপোর্ট', 'Passport'], x: ['PGWP-এর ভাষার শর্ত শেষ মুহূর্তে জানা।', 'Finding out about the PGWP language rule too late.'] },
  docs: { n: ['পাসপোর্ট ও একাডেমিক কাগজ', 'Passport and academic documents'], w: ['পাসপোর্ট, সার্টিফিকেট, মার্কশিট, রেফারেন্স আর SOP তৈরি রাখা।', 'Getting passport, certificates, transcripts, references and statement ready.'], y: ['অসম্পূর্ণ কাগজে আবেদন আটকে যায়।', 'Incomplete documents stall applications.'], s: ['intake-এর ৮–১০ মাস আগে।', '8–10 months before the intake.'], d: ['পাসপোর্ট, মার্কশিট, সার্টিফিকেট, SOP, রেফারেন্স লেটার', 'Passport, transcripts, certificates, statement, references'], x: ['বিভিন্ন কাগজে নামের বানান না মেলা, বা পাসপোর্টের মেয়াদ কম থাকা।', 'Name spellings that differ between documents, or a passport about to expire.'] },
  apply: { n: ['ভর্তির আবেদন', 'Admission application'], w: ['প্রতিষ্ঠানের পোর্টালে আবেদন জমা দেওয়া।', 'Submitting your application on the institution’s portal.'], y: ['অফার ছাড়া পরের কোনো ধাপ শুরু হয় না।', 'Nothing else can start without an offer.'], s: ['intake-এর ৬–৯ মাস আগে, প্রতিষ্ঠানের deadline-এর আগে।', '6–9 months before the intake, before the institution’s deadline.'], d: ['সব একাডেমিক কাগজ, ইংরেজির ফল, SOP', 'All academic documents, English results, statement'], x: ['আন্তর্জাতিক আর দেশীয় শিক্ষার্থীর deadline গুলিয়ে ফেলা।', 'Confusing international and domestic deadlines.'] },
  ucas: { n: ['UCAS বা সরাসরি আবেদন', 'UCAS or direct application'], w: ['ব্যাচেলরে সাধারণত UCAS, মাস্টার্সে সাধারণত সরাসরি বিশ্ববিদ্যালয়ে আবেদন।', 'Undergraduate usually through UCAS, postgraduate usually direct to the university.'], y: ['ভুল পথে আবেদন করলে সময় নষ্ট হয়।', 'Using the wrong route wastes time.'], s: ['intake-এর ৮–১১ মাস আগে।', '8–11 months before the intake.'], d: ['মার্কশিট, ইংরেজির ফল, personal statement, রেফারেন্স', 'Transcripts, English results, personal statement, reference'], x: ['UCAS-এর সময়সীমা না দেখা।', 'Missing the UCAS timeline.'] },
  offer: { n: ['শর্তসাপেক্ষ বা শর্তহীন অফার', 'Conditional or unconditional offer'], w: ['শর্তসাপেক্ষ অফার মানে কিছু শর্ত বাকি, যেমন ইংরেজির স্কোর বা চূড়ান্ত ফল। শর্তহীন মানে ভর্তি নিশ্চিত, শুধু গ্রহণ বাকি।', 'A conditional offer still has conditions such as an English score or final results; unconditional means only acceptance is left.'], y: ['অফারে লেখা শর্ত আর তারিখ পরের সব ধাপ ঠিক করে।', 'The conditions and dates on the offer set every later step.'], s: ['আবেদনের পর।', 'After you apply.'], d: ['অফার লেটার', 'Offer letter'], x: ['কোর্সের নাম, শুরুর তারিখ, ফি আর গ্রহণের deadline মিলিয়ে না দেখা।', 'Not checking course name, start date, fees and acceptance deadline.'] },
  conditions: { n: ['বাকি শর্ত পূরণ', 'Outstanding requirements'], w: ['অফারের বাকি শর্তগুলো জমা দেওয়া।', 'Sending whatever the offer still asks for.'], y: ['শর্ত পূরণ না হলে CoE, CAS বা LOA আসে না।', 'Without meeting them there is no CoE, CAS or LOA.'], s: ['অফার পাওয়ার সাথে সাথে।', 'As soon as the offer arrives.'], d: ['ইংরেজির ফল, চূড়ান্ত মার্কশিট', 'English results, final transcripts'], x: ['শর্তের deadline পার হয়ে যাওয়া।', 'Letting a condition deadline pass.'] },
  accept: { n: ['অফার গ্রহণ', 'Offer acceptance'], w: ['নির্ধারিত সময়ের মধ্যে অফার গ্রহণ করা।', 'Accepting the offer before its deadline.'], y: ['গ্রহণ না করলে সিট অন্যকে দেওয়া হতে পারে।', 'An unaccepted offer can lapse.'], s: ['অফারে লেখা deadline-এর আগে।', 'Before the deadline on the offer.'], d: ['অফার লেটার, ডিপোজিটের রসিদ', 'Offer letter, deposit receipt'], x: ['রিফান্ড নীতি না পড়ে ডিপোজিট দেওয়া।', 'Paying a deposit without reading the refund policy.'] },
  loa: { n: ['Letter of Acceptance (LOA)', 'Letter of Acceptance (LOA)'], w: ['DLI থেকে আসা ভর্তির চিঠি।', 'The acceptance letter from your DLI.'], y: ['study permit-এর আবেদনে এটা লাগে।', 'The study permit application needs it.'], s: ['শর্ত পূরণের পর।', 'After conditions are met.'], d: ['LOA', 'LOA'], x: ['LOA-তে নাম বা প্রোগ্রামের ভুল না দেখা।', 'Not checking your name and program on the LOA.'] },
  funds: { n: ['টাকার প্রমাণ প্রস্তুত', 'Financial evidence'], w: ['ভিসার জন্য নির্দিষ্ট পরিমাণ টাকা আর তার উৎস দেখানো।', 'Showing the set amount of money and where it came from.'], y: ['টাকার প্রমাণ দুর্বল হলে ভিসা refuse হতে পারে।', 'Weak financial evidence can lead to refusal.'], s: ['intake-এর ৬–৮ মাস আগে।', '6–8 months before the intake.'], d: ['ব্যাংক স্টেটমেন্ট, ঋণের কাগজ, sponsor-এর আয়ের প্রমাণ', 'Bank statements, loan papers, sponsor income evidence'], x: ['হঠাৎ বড় জমা দেখানো, কিন্তু উৎসের কাগজ না রাখা।', 'Large sudden deposits with no evidence of the source.'] },
  tuition: { n: ['টিউশন বা ডিপোজিট পরিশোধ', 'Tuition or deposit payment'], w: ['প্রতিষ্ঠানের চাওয়া টিউশন বা ডিপোজিট দেওয়া।', 'Paying the tuition or deposit the institution asks for.'], y: ['অনেক ক্ষেত্রে এর পরেই CoE, CAS বা LOA আসে।', 'Often the CoE, CAS or LOA follows this payment.'], s: ['অফার গ্রহণের সময়।', 'When you accept the offer.'], d: ['অফার লেটার, পেমেন্টের রসিদ', 'Offer letter, payment receipt'], x: ['রসিদ না রাখা, বা রিফান্ড নীতি না জানা।', 'Not keeping receipts or knowing the refund policy.'] },
  oshc: { n: ['Overseas Student Health Cover (OSHC)', 'Overseas Student Health Cover (OSHC)'], w: ['Australia-র বাধ্যতামূলক স্বাস্থ্য বিমা।', 'Australia’s required student health insurance.'], y: ['OSHC-এর তথ্য ছাড়া ভিসা আবেদন refuse হয়।', 'Visa applications without OSHC details are refused.'], s: ['CoE-এর আগে বা সাথে।', 'Before or with the CoE.'], d: ['পলিসি নম্বর, শুরুর ও শেষের তারিখ', 'Policy number, start and end dates'], x: ['ক্লাস শুরুর দিন থেকে কভার নেওয়া, পৌঁছানোর দিন থেকে নয়।', 'Starting cover from the course date instead of the arrival date.'] },
  coe: { n: ['Confirmation of Enrolment (CoE)', 'Confirmation of Enrolment (CoE)'], w: ['ভর্তি নিশ্চিত হওয়ার সরকারি ইলেকট্রনিক কাগজ।', 'The electronic record that confirms your enrolment.'], y: ['Student visa আবেদনে CoE লাগে।', 'The Student visa application needs it.'], s: ['গ্রহণ ও পেমেন্টের পর।', 'After acceptance and payment.'], d: ['CoE নম্বর', 'CoE number'], x: ['প্যাকেজ কোর্সে প্রতিটা কোর্সের CoE না নেওয়া।', 'Missing a CoE for each course in a package.'] },
  gs: { n: ['Genuine Student প্রস্তুতি', 'Genuine Student requirement'], w: ['কেন এই কোর্স, এই দেশ আর তোমার পরিকল্পনা কী, তা নিয়ে প্রশ্নের উত্তর; প্রতিটা ১৫০ শব্দের মধ্যে।', 'Answers about why this course, this country and your plans; 150 words each.'], y: ['এটা ভিসা মূল্যায়নের একটা মূল অংশ।', 'It is a core part of the visa assessment.'], s: ['ভিসা আবেদনের ৪–৬ সপ্তাহ আগে।', '4–6 weeks before the visa application.'], d: ['পড়াশোনা, কাজ ও পরিবারের প্রমাণ', 'Evidence of study, work and family ties'], x: ['অন্যের লেখা কপি করা, বা কাগজের সাথে না মেলা উত্তর।', 'Copied answers or answers that do not match the documents.'] },
  pal: { n: ['PAL, TAL বা CAQ', 'PAL, TAL or CAQ'], w: ['প্রদেশের attestation letter (PAL/TAL), আর Quebec-এ CAQ।', 'A provincial or territorial attestation letter, or a CAQ for Quebec.'], y: ['বেশিরভাগ study permit আবেদনে লাগে; public DLI-তে master’s ও PhD-তে লাগে না।', 'Most study permit applications need one; not master’s or PhD at a public DLI.'], s: ['LOA পাওয়ার পর, প্রতিষ্ঠানের মাধ্যমে।', 'After the LOA, through your school.'], d: ['LOA, প্রতিষ্ঠানের চাওয়া তথ্য', 'LOA, details your school asks for'], x: ['আগের বছরের PAL/TAL দিয়ে আবেদন করা; চলতি cap বছরের হতে হয়।', 'Using a PAL/TAL from an earlier cap year.'] },
  precas: { n: ['Pre-CAS যাচাই', 'Pre-CAS checks'], w: ['CAS দেওয়ার আগে বিশ্ববিদ্যালয়ের কাগজ যাচাই বা ইন্টারভিউ, যেখানে প্রযোজ্য।', 'Document checks or an interview before the CAS, where the university uses them.'], y: ['এখানে আটকে গেলে CAS আসে না।', 'Failing here means no CAS.'], s: ['অফার গ্রহণের পর।', 'After accepting the offer.'], d: ['টাকার প্রমাণ, মার্কশিট, পাসপোর্ট', 'Financial evidence, transcripts, passport'], x: ['কোর্স আর ক্যারিয়ারের পরিকল্পনা ব্যাখ্যা করতে না পারা।', 'Not being able to explain your course and career plan.'] },
  cas: { n: ['Confirmation of Acceptance for Studies (CAS)', 'Confirmation of Acceptance for Studies (CAS)'], w: ['বিশ্ববিদ্যালয়ের দেওয়া একটা রেফারেন্স নম্বর; এতে কোর্স ও পরিশোধিত ফি লেখা থাকে।', 'A reference number from your university showing your course and fees paid.'], y: ['Student visa আবেদনে CAS লাগে।', 'The Student visa application needs it.'], s: ['শর্ত, ডিপোজিট আর Pre-CAS শেষে।', 'After conditions, deposit and pre-CAS checks.'], d: ['CAS নম্বর', 'CAS number'], x: ['CAS-এর তথ্য পাসপোর্টের সাথে না মেলানো।', 'Not checking the CAS matches your passport.'] },
  tb: { n: ['TB টেস্ট বা ATAS', 'TB test or ATAS'], w: ['Bangladesh থেকে ৬ মাসের বেশি থাকতে চাইলে অনুমোদিত ক্লিনিকে TB টেস্ট; কিছু সংবেদনশীল বিষয়ে ATAS সার্টিফিকেট।', 'A TB test at an approved clinic for stays over 6 months from Bangladesh; an ATAS certificate for some sensitive subjects.'], y: ['এগুলো ছাড়া ভিসা আবেদন অসম্পূর্ণ।', 'The application is incomplete without them.'], s: ['ভিসা আবেদনের আগে; TB সার্টিফিকেট ৬ মাস বৈধ।', 'Before the visa application; the TB certificate is valid for 6 months.'], d: ['TB সার্টিফিকেট, ATAS (প্রযোজ্য হলে)', 'TB certificate, ATAS if needed'], x: ['অনুমোদিত নয় এমন ক্লিনিকে টেস্ট করানো।', 'Testing at a clinic that is not approved.'] },
  ihs: { n: ['Immigration Health Surcharge (IHS)', 'Immigration Health Surcharge (IHS)'], w: ['ভিসা আবেদনের সময় দেওয়া স্বাস্থ্যসেবার ফি; স্টুডেন্টদের জন্য বছরে £776।', 'The healthcare fee paid with the visa application; £776 a year for students.'], y: ['এটা দিলে NHS সেবা পাওয়া যায়।', 'It gives access to the NHS.'], s: ['ভিসা আবেদনের সাথে।', 'With the visa application.'], d: ['পেমেন্ট রেফারেন্স', 'Payment reference'], x: ['বাজেটে IHS ধরতে ভুলে যাওয়া।', 'Leaving the IHS out of the budget.'] },
  visa: { n: ['ভিসার আবেদন', 'Visa application'], w: ['দেশের student visa-র অনলাইন আবেদন জমা দেওয়া।', 'Submitting the online student visa application.'], y: ['ভিসা ছাড়া যাত্রা সম্ভব নয়।', 'You cannot travel without it.'], s: ['সব কাগজ হাতে আসার পর, দেশের অনুমোদিত সময়ের মধ্যে।', 'Once every document is ready, within the country’s permitted window.'], d: ['পাসপোর্ট, CoE/CAS/LOA/অফার, টাকার প্রমাণ, বিমা, ইংরেজির ফল', 'Passport, CoE/CAS/LOA/offer, financial evidence, insurance, English results'], x: ['কাগজ পুরো হওয়ার আগেই আবেদন করা।', 'Applying before the documents are complete.'] },
  medical: { n: ['মেডিকেল বা বায়োমেট্রিক', 'Medical or biometrics'], w: ['চাইলে মেডিকেল পরীক্ষা, আঙুলের ছাপ আর ছবি দেওয়া।', 'A medical exam, fingerprints and photo when asked.'], y: ['না দিলে প্রসেসিং থেমে থাকে।', 'Processing pauses until you do.'], s: ['অনুরোধ আসার সাথে সাথে।', 'As soon as you are asked.'], d: ['পাসপোর্ট, অ্যাপয়েন্টমেন্ট লেটার', 'Passport, appointment letter'], x: ['অনুরোধের ইমেইল দেরিতে দেখা।', 'Seeing the request email late.'] },
  aip: { n: ['Approval in Principle (AIP)', 'Approval in Principle (AIP)'], w: ['INZ কিছু আবেদনে আগে নীতিগত অনুমোদন দেয়, তারপর টিউশন পরিশোধ বা অন্য শর্ত চায়। সব আবেদন AIP পায় না।', 'INZ may approve some applications in principle, then ask for tuition payment or other conditions. Not every application gets AIP.'], y: ['AIP-এর deadline সাধারণত ১৪ দিন; মিস করলে আবেদন বাতিল হতে পারে।', 'The AIP deadline is usually 14 days; missing it will likely mean a decline.'], s: ['AIP পাওয়ার সাথে সাথে।', 'As soon as AIP arrives.'], d: ['টিউশন পরিশোধের রসিদ', 'Tuition fee receipt'], x: ['AIP-কে চূড়ান্ত ভিসা মনে করে টিকিট কাটা।', 'Treating AIP as the final visa and booking flights.'] },
  decision: { n: ['ভিসার সিদ্ধান্ত', 'Visa decision'], w: ['grant letter বা eVisa পাওয়া, আর শর্তগুলো পড়া।', 'Receiving the grant letter or eVisa and reading its conditions.'], y: ['ভিসার শর্ত মানতে হয়, যেমন কাজের ঘণ্টা ও পড়াশোনা।', 'You must follow the conditions, such as work hours and study.'], s: ['সিদ্ধান্ত আসার পর।', 'When the decision arrives.'], d: ['grant letter বা eVisa', 'Grant letter or eVisa'], x: ['ভিসার শর্ত না পড়া।', 'Not reading the visa conditions.'] },
  accom: { n: ['থাকার ব্যবস্থা', 'Accommodation'], w: ['ক্যাম্পাস, homestay বা শেয়ার বাসা ঠিক করা।', 'Arranging campus, homestay or shared housing.'], y: ['প্রথম ঠিকানা কাগজে আর মনে শান্তি দুটোই দেয়।', 'A first address helps both paperwork and peace of mind.'], s: ['ভিসা আবেদনের পর থেকে।', 'From the visa application onwards.'], d: ['বুকিং বা চুক্তি', 'Booking or agreement'], x: ['না দেখে বাসার জন্য বড় অঙ্ক পাঠানো।', 'Sending large payments for housing you have not verified.'] },
  flight: { n: ['ফ্লাইট', 'Flights'], w: ['ভিসা পাওয়ার পর টিকিট কাটা।', 'Booking flights after the visa is granted.'], y: ['ভিসার আগে ফেরতযোগ্য নয় এমন টিকিট কাটলে টাকা নষ্ট হতে পারে।', 'Non-refundable tickets before a visa can waste money.'], s: ['ভিসা হাতে পাওয়ার পর।', 'After the visa is granted.'], d: ['পাসপোর্ট, ভিসা', 'Passport, visa'], x: ['ভিসার আগে ফেরতযোগ্য নয় এমন টিকিট কাটা।', 'Booking non-refundable tickets before the visa.'] },
  orient: { n: ['Orientation ও ক্লাস শুরু', 'Orientation and commencement'], w: ['পৌঁছে enrolment, orientation আর রেজিস্ট্রেশন শেষ করা।', 'Finishing enrolment, orientation and registration on arrival.'], y: ['দেরিতে পৌঁছালে enrolment-এ সমস্যা হতে পারে।', 'Arriving late can cause enrolment problems.'], s: ['ক্লাস শুরুর ১–২ সপ্তাহ আগে পৌঁছানো ভালো।', 'Arriving 1–2 weeks before classes is wise.'], d: ['পাসপোর্ট, ভিসা, অফার, বিমার কাগজ', 'Passport, visa, offer, insurance papers'], x: ['latest arrival date না দেখা।', 'Not checking the latest arrival date.'] }
};

// Country journeys: milestone keys in order, with the official source for each country.
const journeys = {
  au: ['assess', 'select', 'english', 'docs', 'apply', 'offer', 'conditions', 'funds', 'tuition', 'oshc', 'coe', 'gs', 'visa', 'medical', 'decision', 'accom', 'flight', 'orient'],
  ca: ['assess', 'province', 'select', 'dli', 'pgwp', 'englishCa', 'docs', 'apply', 'loa', 'tuition', 'pal', 'funds', 'visa', 'medical', 'decision', 'accom', 'orient'],
  nz: ['assess', 'select', 'nzqa', 'english', 'docs', 'apply', 'offer', 'funds', 'visa', 'aip', 'tuition', 'decision', 'accom', 'flight', 'orient'],
  uk: ['assess', 'select', 'english', 'docs', 'ucas', 'offer', 'accept', 'conditions', 'tuition', 'funds', 'precas', 'cas', 'tb', 'ihs', 'visa', 'decision', 'accom', 'orient']
};
const jsrc = { au: [SRC.au500, SRC.cricos], ca: [SRC.caSp, SRC.caDli, SRC.caPal], nz: [SRC.nzFps, SRC.nzqa], uk: [SRC.ukMain, SRC.ucas] };

const glossary = [
  ['CoE', ['Confirmation of Enrolment — Australia-য় ভর্তি নিশ্চিতের ইলেকট্রনিক কাগজ, ভিসায় লাগে।', 'Confirmation of Enrolment — Australia’s enrolment record, needed for the visa.']],
  ['LOA', ['Letter of Acceptance — Canada-র DLI থেকে ভর্তির চিঠি।', 'Letter of Acceptance — the admission letter from a Canadian DLI.']],
  ['CAS', ['Confirmation of Acceptance for Studies — UK বিশ্ববিদ্যালয়ের রেফারেন্স নম্বর, ভিসায় লাগে।', 'Confirmation of Acceptance for Studies — a UK university reference number for the visa.']],
  ['AIP', ['Approval in Principle — NZ-এ নীতিগত অনুমোদন, চূড়ান্ত ভিসা নয়।', 'Approval in Principle — NZ approval in principle, not the final visa.']],
  ['PAL / TAL', ['Provincial / Territorial Attestation Letter — Canada-র প্রদেশের অনুমতিপত্র।', 'Provincial or Territorial Attestation Letter from a Canadian province or territory.']],
  ['CAQ', ['Certificat d’acceptation du Québec — Quebec-এ পড়তে লাগে।', 'Quebec Acceptance Certificate, needed to study in Quebec.']],
  ['OSHC', ['Overseas Student Health Cover — Australia-র বাধ্যতামূলক স্বাস্থ্য বিমা।', 'Overseas Student Health Cover — Australia’s required health insurance.']],
  ['IHS', ['Immigration Health Surcharge — UK-র স্বাস্থ্য ফি, স্টুডেন্টদের বছরে £776।', 'Immigration Health Surcharge — the UK health fee, £776 a year for students.']],
  ['GS', ['Genuine Student — Australia-য় পড়ার সত্যিকারের উদ্দেশ্য দেখানোর শর্ত।', 'Genuine Student — Australia’s test of your real intention to study.']],
  ['DLI', ['Designated Learning Institution — Canada-য় আন্তর্জাতিক স্টুডেন্ট নিতে পারা প্রতিষ্ঠান।', 'Designated Learning Institution — a Canadian school allowed to admit international students.']]
];

// Visa processing comparison. Measurement types are not interchangeable.
const processing = [
  { k: 'au', fig: ['Priority 1: ১–৪ সপ্তাহ · Priority 2: ৫–৮ · Priority 3: ৯–১২ সপ্তাহ', 'Priority 1: 1–4 weeks · Priority 2: 5–8 · Priority 3: 9–12 weeks'], type: ['প্রসেসিং শুরুর লক্ষ্য (সিদ্ধান্তের সময় নয়)', 'Target to start processing (not a decision time)'], where: ['Australia-র বাইরে থেকে আবেদন; প্রতিষ্ঠানের priority অনুযায়ী', 'Applications from outside Australia; by provider priority'], buf: ['ক্লাস শুরুর অন্তত ৩ মাস আগে আবেদন', 'Apply at least 3 months before classes'], src: SRC.auPrio, upd: ['Home Affairs হালনাগাদ: ৫ নভেম্বর ২০২৬', 'Home Affairs updated: 5 November 2026'], note: ['সর্বশেষ median সিদ্ধান্তের সময় Home Affairs-এর টুলে প্রকাশিত হয়, আমরা এখনো সংগ্রহ করতে পারিনি। নিচের লিংকে দেখো।', 'The latest median decision time is published in the Home Affairs tool; we could not retrieve it yet. See the link below.'], extra: SRC.auTimes, weeks: 8 },
  { k: 'ca', fig: ['৪ সপ্তাহ', '4 weeks'], type: ['IRCC-র প্রকাশিত processing time, সাম্প্রতিক আবেদনের ভিত্তিতে; সর্বোচ্চ বা গ্যারান্টি নয়', 'IRCC published processing time based on recent applications; not a maximum or a guarantee'], where: ['Canada-র বাইরে থেকে, বাংলাদেশ থেকে আবেদন', 'From outside Canada, applying from Bangladesh'], buf: ['PAL/TAL হাতে পেয়ে ক্লাস শুরুর অন্তত ৩–৪ মাস আগে আবেদন', 'Apply 3–4 months before classes, once you have the PAL/TAL'], src: SRC.caTimes, upd: ['IRCC হালনাগাদ: ৯ ডিসেম্বর ২০২৬', 'IRCC updated: 9 December 2026'], note: ['বায়োমেট্রিক বা বাড়তি কাগজ চাইলে সময় বাড়তে পারে।', 'Biometrics or extra document requests can add time.'], weeks: 4 },
  { k: 'nz', fig: ['৮০% আবেদন ৫ সপ্তাহে', '80% within 5 weeks'], type: ['শতকরা হিসাব (percentile)', 'Percentile-based'], where: ['সাধারণ; দেশভিত্তিক আলাদা সংখ্যা প্রকাশিত নয়', 'General; no country-specific figure published'], buf: ['যাত্রার অন্তত ৩ মাস আগে; অক্টোবর–মার্চ সবচেয়ে ব্যস্ত', 'At least 3 months before travel; October–March is busiest'], src: SRC.nzFps, upd: ['INZ পেজ থেকে, ২১ ডিসেম্বর ২০২৬', 'From the INZ page, 21 December 2026'], note: ['AIP পেলে সাধারণত ১৪ দিনের মধ্যে শর্ত পূরণ করতে হয়।', 'After AIP, conditions are usually due within 14 days.'], weeks: 5 },
  { k: 'uk', fig: ['সাধারণত ৩ সপ্তাহ', 'Usually 3 weeks'], type: ['সরকারি সাধারণ সময় (service standard)', 'Government standard time'], where: ['UK-র বাইরে থেকে আবেদন', 'Applications from outside the UK'], buf: ['ক্লাস শুরুর সর্বোচ্চ ৬ মাস আগে আবেদন করা যায়; ৩ মাস আগে লক্ষ্য রাখো', 'You can apply up to 6 months before the course; aim for about 3 months'], src: SRC.ukMain, upd: ['GOV.UK থেকে, ২১ ডিসেম্বর ২০২৬', 'From GOV.UK, 21 December 2026'], note: ['টাকা দিয়ে দ্রুত সিদ্ধান্তের সুযোগ সবার জন্য নয়; আবেদনের সময় জানানো হয়।', 'Paying for a faster decision is not open to everyone; you are told when you apply.'], weeks: 3 }
];

// Visa phase facts per country.
const visaPhase = {
  au: [['কখন আবেদন', 'When to apply'], ['CoE, OSHC আর Genuine Student উত্তর তৈরি হলে; ২ অক্টোবর ২০২৬ থেকে বেশিরভাগ আবেদন Australia-র বাইরে থেকে', 'Once the CoE, OSHC and Genuine Student answers are ready; since 2 October 2026 most applications are made outside Australia']],
  ca: [['কখন আবেদন', 'When to apply'], ['LOA আর দরকার হলে PAL/TAL হাতে পেলে; Quebec-এ CAQ', 'Once you have the LOA and, if needed, the PAL/TAL; CAQ for Quebec']],
  nz: [['কখন আবেদন', 'When to apply'], ['offer of place পেলে, যাত্রার অন্তত ৩ মাস আগে', 'Once you have an offer of place, at least 3 months before travel']],
  uk: [['কখন আবেদন', 'When to apply'], ['CAS পাওয়ার পর, ক্লাস শুরুর সর্বোচ্চ ৬ মাস আগে থেকে', 'After the CAS, from up to 6 months before the course']]
};

// Financial preparation. a: actual expense, e: required evidence. v: verified figure in local currency.
const money = {
  au: [
    { a: true, l: ['ইংরেজি টেস্টের ফি', 'English test fee'], t: ['টেস্ট সেন্টার অনুযায়ী', 'Set by the test centre'] },
    { a: true, l: ['ভর্তির আবেদন ফি', 'Application fee'], t: ['প্রতিষ্ঠান অনুযায়ী', 'Set by the institution'] },
    { a: true, l: ['টিউশন ডিপোজিট ও বাকি টিউশন', 'Tuition deposit and balance'], t: ['অফার লেটারে লেখা থাকে', 'Shown on the offer letter'] },
    { a: true, l: ['ভিসা ফি', 'Visa fee'], v: 2500, t: ['AUD 2,500 থেকে', 'From AUD 2,500'], ok: true },
    { a: true, l: ['OSHC', 'OSHC'], t: ['বিমা কোম্পানি ও মেয়াদ অনুযায়ী', 'By insurer and length of cover'] },
    { a: true, l: ['মেডিকেল পরীক্ষা', 'Medical exam'], t: ['প্যানেল ডাক্তার অনুযায়ী, চাইলে', 'Set by the panel clinic, if asked'] },
    { a: true, l: ['ফ্লাইট, থাকার ডিপোজিট, প্রথম মাসের খরচ', 'Flights, housing deposit, first month'], t: ['বাজার অনুযায়ী', 'Market rate'] },
    { a: true, l: ['জরুরি তহবিল', 'Emergency buffer'], t: ['অন্তত ১ মাসের খরচ আলাদা রাখার পরামর্শ', 'We suggest at least one month of costs'] },
    { e: true, l: ['জীবনযাত্রার টাকা (ভিসা)', 'Living costs (visa)'], v: 29710, t: ['বছরে AUD 29,710', 'AUD 29,710 a year'], ok: true },
    { e: true, l: ['যাতায়াতের টাকা (ভিসা)', 'Travel funds (visa)'], v: 2000, t: ['AUD 2,000', 'AUD 2,000'], ok: true },
    { e: true, l: ['বিকল্প: পরিবারের আয়', 'Or: family income'], v: 87856, t: ['বছরে অন্তত AUD 87,856, tax assessment দিয়ে', 'At least AUD 87,856 a year, by tax assessment'], ok: true }
  ],
  ca: [
    { a: true, l: ['ভাষার টেস্টের ফি', 'Language test fee'], t: ['টেস্ট সেন্টার অনুযায়ী', 'Set by the test centre'] },
    { a: true, l: ['ভর্তির আবেদন ফি', 'Application fee'], t: ['প্রতিষ্ঠান অনুযায়ী', 'Set by the institution'] },
    { a: true, l: ['টিউশন ডিপোজিট ও বাকি টিউশন', 'Tuition deposit and balance'], t: ['LOA বা অফারে লেখা থাকে', 'Shown on the LOA or offer'] },
    { a: true, l: ['Study permit ফি', 'Study permit fee'], v: 150, t: ['CAD 150 (IRCC ফি তালিকা)', 'CAD 150 (IRCC fee list)'] },
    { a: true, l: ['বায়োমেট্রিক ফি', 'Biometrics fee'], v: 85, t: ['CAD 85 (IRCC ফি তালিকা)', 'CAD 85 (IRCC fee list)'] },
    { a: true, l: ['মেডিকেল পরীক্ষা', 'Medical exam'], t: ['প্যানেল ডাক্তার অনুযায়ী, চাইলে', 'Set by the panel physician, if asked'] },
    { a: true, l: ['ফ্লাইট, থাকার ডিপোজিট, প্রথম মাসের খরচ', 'Flights, housing deposit, first month'], t: ['বাজার অনুযায়ী', 'Market rate'] },
    { a: true, l: ['জরুরি তহবিল', 'Emergency buffer'], t: ['অন্তত ১ মাসের খরচ আলাদা রাখার পরামর্শ', 'We suggest at least one month of costs'] },
    { e: true, l: ['জীবনযাত্রার টাকা (প্রথম বছর)', 'Living costs (first year)'], v: 23448, t: ['CAD 23,448 (১ সেপ্টেম্বর ২০২৬ থেকে, Quebec বাদে)', 'CAD 23,448 (from 1 September 2026, outside Quebec)'], ok: true },
    { e: true, l: ['আরও দেখাতে হয়', 'Also show'], t: ['প্রথম বছরের টিউশন ও যাতায়াত', 'First-year tuition and travel'], ok: true }
  ],
  nz: [
    { a: true, l: ['ইংরেজি টেস্টের ফি', 'English test fee'], t: ['টেস্ট সেন্টার অনুযায়ী', 'Set by the test centre'] },
    { a: true, l: ['ভর্তির আবেদন ফি', 'Application fee'], t: ['প্রতিষ্ঠান অনুযায়ী', 'Set by the institution'] },
    { a: true, l: ['টিউশন (অন্তত ১ বছরের)', 'Tuition (at least one year)'], t: ['অফারে লেখা থাকে', 'Shown on the offer'] },
    { a: true, l: ['ভিসা ফি', 'Visa fee'], v: 850, t: ['NZD 850', 'NZD 850'], ok: true },
    { a: true, l: ['মেডিকেল ও ট্রাভেল বিমা', 'Medical and travel insurance'], t: ['প্রতিষ্ঠান ও বিমা অনুযায়ী', 'By provider and insurer'] },
    { a: true, l: ['X-ray বা মেডিকেল', 'X-ray or medical'], t: ['চাইলে, প্যানেল ডাক্তার অনুযায়ী', 'If asked, set by the panel clinic'] },
    { a: true, l: ['ফ্লাইট, থাকার ডিপোজিট, প্রথম মাসের খরচ', 'Flights, housing deposit, first month'], t: ['বাজার অনুযায়ী', 'Market rate'] },
    { a: true, l: ['জরুরি তহবিল', 'Emergency buffer'], t: ['অন্তত ১ মাসের খরচ আলাদা রাখার পরামর্শ', 'We suggest at least one month of costs'] },
    { e: true, l: ['জীবনযাত্রার টাকা (ভিসা)', 'Living costs (visa)'], v: 20000, t: ['বছরে NZD 20,000', 'NZD 20,000 a year'], ok: true },
    { e: true, l: ['টাকার উৎস', 'Source of funds'], t: ['দক্ষিণ এশিয়া থেকে শুধু নিকট আত্মীয় sponsor; NZD 2,000-এর বেশি জমার ব্যাখ্যা', 'From South Asia only immediate family can sponsor; explain deposits over NZD 2,000'], ok: true }
  ],
  uk: [
    { a: true, l: ['ইংরেজি টেস্টের ফি', 'English test fee'], t: ['টেস্ট সেন্টার অনুযায়ী', 'Set by the test centre'] },
    { a: true, l: ['ভর্তির আবেদন ফি', 'Application fee'], t: ['UCAS বা বিশ্ববিদ্যালয় অনুযায়ী', 'Set by UCAS or the university'] },
    { a: true, l: ['টিউশন ডিপোজিট ও বাকি টিউশন', 'Tuition deposit and balance'], t: ['অফার ও CAS-এ লেখা থাকে', 'Shown on the offer and CAS'] },
    { a: true, l: ['ভিসা ফি', 'Visa fee'], v: 558, t: ['£558', '£558'], ok: true },
    { a: true, l: ['IHS (প্রতি বছর)', 'IHS (per year)'], v: 776, t: ['বছরে £776', '£776 a year'], ok: true },
    { a: true, l: ['TB টেস্ট', 'TB test'], t: ['অনুমোদিত ক্লিনিক অনুযায়ী', 'Set by the approved clinic'] },
    { a: true, l: ['ফ্লাইট, থাকার ডিপোজিট, প্রথম মাসের খরচ', 'Flights, housing deposit, first month'], t: ['বাজার অনুযায়ী', 'Market rate'] },
    { a: true, l: ['জরুরি তহবিল', 'Emergency buffer'], t: ['অন্তত ১ মাসের খরচ আলাদা রাখার পরামর্শ', 'We suggest at least one month of costs'] },
    { e: true, l: ['জীবনযাত্রার টাকা, London-এর বাইরে', 'Living costs, outside London'], v: 10827, t: ['মাসে £1,203 × সর্বোচ্চ ৯ মাস = £10,827', '£1,203 a month × up to 9 months = £10,827'], ok: true },
    { e: true, l: ['জীবনযাত্রার টাকা, London', 'Living costs, London'], v: 14130, t: ['মাসে £1,570 × সর্বোচ্চ ৯ মাস = £14,130', '£1,570 a month × up to 9 months = £14,130'], ok: true },
    { e: true, l: ['টাকা রাখার সময়', 'Holding period'], t: ['টানা ২৮ দিন; শেষ দিন আবেদনের ৩১ দিনের মধ্যে', '28 days in a row, ending within 31 days of applying'], ok: true }
  ]
};
const sampleRate = { AUD: 80, CAD: 88, NZD: 72, GBP: 160 };

// Weeks before classes start, used by the plan generator. These are our planning suggestions.
const plan = {
  au: { visa: 10, earliest: null, minTravel: 0 },
  ca: { visa: 14, earliest: null, minTravel: 0 },
  nz: { visa: 14, earliest: null, minTravel: 13 },
  uk: { visa: 10, earliest: 26, minTravel: 0 }
};

return { SRC, ASOF, MONTHS, countries, K, journeys, jsrc, glossary, processing, visaPhase, money, sampleRate, plan };
})();

// Mini landmark scenes, shared with the homepage guide.
window.NSP.scene = {
  au: `<circle cx="250" cy="52" r="26" fill="#fff6dc"/><path d="M0 150 H320 V200 H0Z" fill="#3e77a8"/><path d="M20 150 Q120 60 220 150" fill="none" stroke="#7f9bb4" stroke-width="6"/><path d="M8 128 H236" stroke="#7f9bb4" stroke-width="4"/><g transform="translate(120 74) scale(.42)"><path d="M30 220 H570 L590 246 H10 Z" fill="#dcc9a8"/><path fill="#fff" d="M250 220 C245 150 190 95 90 70 C130 120 135 175 120 220 Z M340 220 C335 145 280 80 190 55 C225 110 232 170 220 220 Z M422 220 C417 160 377 110 300 90 C330 130 335 180 322 220 Z M432 220 C442 175 482 145 545 128 C518 160 508 190 508 220 Z"/><path fill="#d3dbe3" d="M90 70 C190 95 245 150 250 220 L205 220 C200 160 160 110 90 70 Z M190 55 C280 80 335 145 340 220 L295 220 C292 150 255 95 190 55 Z M300 90 C377 110 417 160 422 220 L384 220 C382 168 354 125 300 90 Z"/></g>`,
  ca: `<circle cx="70" cy="50" r="24" fill="#fff6dc"/><path d="M0 120 L60 70 L110 110 L170 60 L240 115 L320 80 V200 H0Z" fill="#9fb6c9"/><g fill="#5c7894"><rect x="40" y="110" width="22" height="50"/><rect x="66" y="96" width="18" height="64"/><rect x="200" y="100" width="24" height="60"/><rect x="228" y="116" width="30" height="44"/><rect x="262" y="90" width="18" height="70"/></g><path d="M156 18v40m-6 0h12l3 26h-18zm-7 26h22l-3 10h-16zm8 10-5 70m12-70 5 70" fill="#33506e" stroke="#33506e" stroke-width="3" stroke-linejoin="round"/><path d="M0 160 H320 V200 H0Z" fill="#3e77a8"/><path d="M286 170l6-10 2 6 6-2-3 8z" fill="#d52b1e"/>`,
  nz: `<circle cx="260" cy="46" r="22" fill="#fff6dc"/><path d="M0 130 L70 70 L120 110 L170 64 L250 120 L320 96 V200 H0Z" fill="#6fae7b"/><path d="M0 150 L90 110 L160 140 L240 112 L320 140 V200 H0Z" fill="#3f8a58"/><path d="M210 30v100m-5-60h10v10h-10z" stroke="#33506e" stroke-width="5" fill="#33506e"/><path d="M0 168 H320 V200 H0Z" fill="#3e77a8"/>`,
  uk: `<circle cx="70" cy="44" r="22" fill="#fff6dc"/><path d="M150 160 V64 L170 26 L190 64 V160Z" fill="#c9b48c"/><rect x="150" y="64" width="40" height="8" fill="#a8946d"/><circle cx="170" cy="86" r="11" fill="#fff" stroke="#5a4a30" stroke-width="3"/><path d="M170 86 v-7 M170 86 h5" stroke="#5a4a30" stroke-width="2"/><path d="M190 118 H320 V160 H190Z" fill="#b9a47c"/><g fill="#a8946d"><rect x="200" y="104" width="10" height="14"/><rect x="230" y="104" width="10" height="14"/><rect x="260" y="104" width="10" height="14"/><rect x="290" y="104" width="10" height="14"/></g><path d="M0 160 H320 V200 H0Z" fill="#3e77a8"/><rect x="30" y="140" width="46" height="22" rx="5" fill="#d42e2e"/><rect x="34" y="144" width="38" height="6" fill="#ffd9d9"/>`
};

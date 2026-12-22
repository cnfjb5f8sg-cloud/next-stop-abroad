// Study Abroad Readiness Hub: document catalogue and decision rules.
// Kept separate from the page so the rules can be edited and unit-tested on their own
// (node tests/readiness-rules.test.js). Text pairs are [Bangla, English].
//
// Editing the catalogue: each entry keeps its stable id. `label` is the default planning label,
// `party: true` means the item repeats for every funding party (you, Sponsor 1, Sponsor 2),
// `add: true` marks the five conditional additions. Links point only to official pages that were
// opened and checked on the `checked` date; review them again by the `review` date.
(function (out) {
const B = (bn, en) => [bn, en];
const CHECKED = '2026-12-21', REVIEW = '2027-03-21';

// Official pages, checked on CHECKED. Scope says what each page is evidence for.
const SOURCES = {
  au500: { name: 'Home Affairs – Student visa (subclass 500)', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500', scope: B('অস্ট্রেলিয়ার স্টুডেন্ট ভিসার শর্ত ও ডকুমেন্ট', 'Australian student visa requirements and documents') },
  nzFps: { name: 'Immigration NZ – Fee Paying Student Visa', url: 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/', scope: B('নিউজিল্যান্ডের স্টুডেন্ট ভিসার শর্ত', 'New Zealand student visa requirements') },
  nzFunds: { name: 'Immigration NZ – Student fund requirements', url: 'https://immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/', scope: B('নিউজিল্যান্ডে টাকার প্রমাণ', 'Evidence of funds for New Zealand') },
  ukMain: { name: 'GOV.UK – Student visa', url: 'https://www.gov.uk/student-visa', scope: B('যুক্তরাজ্যের স্টুডেন্ট ভিসার শর্ত ও ডকুমেন্ট', 'UK student visa requirements and documents') },
  ukMoney: { name: 'GOV.UK – Student visa: money you need', url: 'https://www.gov.uk/student-visa/money', scope: B('যুক্তরাজ্যে টাকার প্রমাণ', 'Evidence of money for the UK') },
  ukEng: { name: 'GOV.UK – Student visa: knowledge of English', url: 'https://www.gov.uk/student-visa/knowledge-of-english', scope: B('যুক্তরাজ্যে ইংরেজির প্রমাণ', 'Proving English for the UK') },
  caFin: { name: 'IRCC – Proof of financial support', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html', scope: B('কানাডায় টাকার প্রমাণ', 'Proof of financial support for Canada') },
  caDocs: { name: 'IRCC – Study permit: get your documents', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents.html', scope: B('কানাডার স্টাডি পারমিটের ডকুমেন্ট', 'Canadian study permit documents') }
};
for (const k in SOURCES) Object.assign(SOURCES[k], { checked: CHECKED, review: REVIEW, status: 'link-verified' });
// Which page to send a student to, by destination and catalogue section.
const LINKS = {
  au: { personal: 'au500', academic: 'au500', english: 'au500', financial: 'au500' },
  nz: { personal: 'nzFps', academic: 'nzFps', english: 'nzFps', financial: 'nzFunds' },
  uk: { personal: 'ukMain', academic: 'ukMain', english: 'ukEng', financial: 'ukMoney' },
  ca: { personal: 'caDocs', academic: 'caDocs', english: 'caDocs', financial: 'caFin' }
};

const LABELS = {
  usual: B('সাধারণত লাগে', 'Usually needed'),
  depends: B('তোমার ওপর নির্ভর করে', 'Depends on you'),
  later: B('পরের ধাপে', 'Later stage'),
  confirm: B('নিশ্চিত করতে হবে', 'Needs confirmation')
};
const CATS = { personal: B('ব্যক্তিগত', 'Personal'), academic: B('একাডেমিক', 'Academic'), financial: B('আর্থিক', 'Financial') };
const PARTY = { student: B('তুমি', 'You'), s1: B('স্পনসর ১', 'Sponsor 1'), s2: B('স্পনসর ২', 'Sponsor 2') };

// 31 entries: 5 personal, 13 academic, 13 financial (A11–A13, F12, F13 are the additions).
const CATALOGUE = [
  { id: 'P01', cat: 'personal', label: 'usual', link: 'personal',
    name: B('বৈধ পাসপোর্ট (সব প্রাসঙ্গিক পাতা)', 'Valid passport (all relevant pages)'),
    what: B('তোমার পরিচয় আর নাগরিকত্বের মূল প্রমাণ। আবেদন, অফার আর ভিসা সবখানে এটা লাগতে পারে।', 'Your main proof of identity and nationality. It may be needed for applications, offers and the visa.'),
    act: B('মেয়াদ কবে শেষ দেখে নাও, আর কোন কোন পাতা লাগবে তা নির্দেশনায় মিলিয়ে নাও।', 'Check the expiry date and match the pages needed against the instructions.'),
    cover: B('অন্য কোনো ডকুমেন্ট সাধারণত পাসপোর্টের বদলে চলে না।', 'No other document usually replaces a passport.'),
    note: B('এখানে পাসপোর্ট নম্বর কখনো লিখো না।', 'Never enter your passport number here.') },
  { id: 'P02', cat: 'personal', label: 'depends', link: 'personal',
    name: B('জাতীয় পরিচয়পত্র (NID)', 'National ID card (NID)'),
    what: B('কিছু পরিচয় যাচাই বা সম্পর্কের প্রমাণে কাজে লাগে।', 'Can help with some identity checks or relationship evidence.'),
    act: B('NID-এর নাম, বাবা-মায়ের নাম আর জন্মতারিখ পাসপোর্টের সাথে মেলে কিনা দেখো।', 'Check that the name, parents’ names and date of birth match your passport.'),
    cover: B('পরিচয়ের জন্য পাসপোর্টই প্রধান; NID শুধু চাইলে।', 'The passport is the main identity document; NID only if asked.') },
  { id: 'P03', cat: 'personal', label: 'depends', link: 'personal',
    name: B('জন্মসনদ (ইংরেজি সংস্করণ)', 'Birth certificate (English version)'),
    what: B('জন্মতারিখ আর বাবা-মায়ের নাম দেখায়; স্পনসর বাবা-মা হলে সম্পর্কের প্রমাণ হিসেবেও কাজে লাগতে পারে।', 'Shows your date of birth and parents’ names; it may also help prove the relationship if a parent sponsors you.'),
    act: B('ইংরেজি সংস্করণ আছে কিনা আর বানান পাসপোর্টের সাথে মেলে কিনা দেখো।', 'Check there is an English version and the spelling matches your passport.'),
    cover: B('বাবা-মা স্পনসর হলে F12-এর কাজও করতে পারে, তবে প্রতিষ্ঠান বা ভিসা নির্দেশনায় নিশ্চিত হলে তবেই।', 'May also serve as F12 if a parent sponsors you, but only once the institution or visa instructions confirm it.') },
  { id: 'P04', cat: 'personal', label: 'later', link: 'personal',
    name: B('সাম্প্রতিক পাসপোর্ট সাইজ ছবি', 'Recent passport-size photograph'),
    what: B('ভিসা বা ভর্তির কিছু ফর্মে লাগতে পারে।', 'May be needed for some visa or enrolment forms.'),
    act: B('ছবি তোলার আগে মাপ, ব্যাকগ্রাউন্ড আর কতদিনের পুরোনো চলবে তা নির্দেশনায় দেখে নাও।', 'Before ordering photos, check the size, background and how recent they must be.'),
    cover: B('আগের ভিসার ছবি পুরোনো হলে সাধারণত চলে না।', 'Photos from an old visa are often too old.') },
  { id: 'P05', cat: 'personal', label: 'depends', link: 'personal',
    name: B('হালনাগাদ CV / রেজুমে', 'Updated CV / résumé'),
    what: B('পড়াশোনা আর কাজের ধারাবাহিকতা এক পাতায় দেখায়; মাস্টার্স বা কাজের অভিজ্ঞতা থাকলে বেশি কাজে লাগে।', 'Shows your study and work history on one page; most useful for postgraduate study or relevant work.'),
    act: B('তারিখগুলো সনদ আর চাকরির চিঠির সাথে মিলিয়ে CV হালনাগাদ করো।', 'Update your CV so the dates match your certificates and work letters.'),
    cover: B('কাজের চিঠি (A11) CV-র তথ্য সমর্থন করে, তবে বদলে চলে না।', 'A work letter (A11) supports the CV but does not replace it.') },

  { id: 'A01', cat: 'academic', label: 'usual', link: 'academic', stage: 'school1',
    name: B('SSC সনদ বা সমমান', 'SSC certificate or equivalent'),
    what: B('মাধ্যমিক পর্যায় শেষ করার প্রমাণ। O Level বা অন্য বোর্ড হলে তার সমমান সনদ।', 'Proof you completed secondary school. For O Levels or another board, the equivalent certificate.'),
    act: B('মূল সনদ আর ইংরেজি অনুবাদ (দরকার হলে) এক জায়গায় রাখো।', 'Keep the original certificate and any English translation together.'),
    cover: B('কিছু প্রতিষ্ঠান শুধু উচ্চতর ডিগ্রির কাগজ দেখে; নিশ্চিত করো।', 'Some institutions only look at your highest qualification; check.') },
  { id: 'A02', cat: 'academic', label: 'usual', link: 'academic', stage: 'school1',
    name: B('SSC মার্কশিট / ট্রান্সক্রিপ্ট বা সমমান', 'SSC transcript / marksheet or equivalent'),
    what: B('বিষয়ভিত্তিক ফল দেখায়।', 'Shows your subject results.'),
    act: B('মার্কশিটের নাম আর সনদের নাম একই কিনা দেখো।', 'Check the name on the marksheet matches the certificate.'),
    cover: B('কিছু বোর্ডে একই কাগজে সনদ আর ফল থাকে।', 'Some boards print the certificate and results together.') },
  { id: 'A03', cat: 'academic', label: 'usual', link: 'academic', stage: 'school2',
    name: B('HSC সনদ বা সমমান', 'HSC certificate or equivalent'),
    what: B('উচ্চ মাধ্যমিক শেষ করার প্রমাণ; ব্যাচেলর বা ডিপ্লোমায় ভর্তির মূল কাগজ।', 'Proof you completed higher secondary; the key document for bachelor or diploma entry.'),
    act: B('সনদ হাতে না পেলে বোর্ড থেকে কবে পাবে জেনে নাও।', 'If you do not have it yet, find out when the board issues it.'),
    cover: B('A Level হলে তার সমমান সনদ।', 'For A Levels, the equivalent certificate.') },
  { id: 'A04', cat: 'academic', label: 'usual', link: 'academic', stage: 'school2',
    name: B('HSC মার্কশিট / ট্রান্সক্রিপ্ট বা সমমান', 'HSC transcript / marksheet or equivalent'),
    what: B('বিষয়ভিত্তিক ফল; বিষয়ের শর্ত মেলাতে লাগে।', 'Subject results, used to check subject prerequisites.'),
    act: B('কোর্সের বিষয়ের শর্তের সাথে তোমার বিষয়গুলো মিলিয়ে দেখো।', 'Compare your subjects with the course prerequisites.'),
    cover: B('কিছু বোর্ডে একই কাগজে সনদ আর ফল থাকে।', 'Some boards print the certificate and results together.') },
  { id: 'A05', cat: 'academic', label: 'usual', link: 'academic', stage: 'ug',
    name: B('ব্যাচেলর সনদ (প্রযোজ্য হলে)', 'Bachelor’s certificate (if applicable)'),
    what: B('ডিগ্রি শেষ করার প্রমাণ; মাস্টার্সে ভর্তির মূল কাগজ।', 'Proof you completed the degree; key for master’s entry.'),
    act: B('মূল সনদ না পেলে প্রভিশনাল সার্টিফিকেট চলে কিনা জিজ্ঞেস করো।', 'If the final certificate is not issued yet, ask whether a provisional certificate is accepted.'),
    cover: B('প্রভিশনাল সার্টিফিকেট অনেক সময় সাময়িকভাবে চলে; নিশ্চিত করো।', 'A provisional certificate is often accepted for a while; check.') },
  { id: 'A06', cat: 'academic', label: 'usual', link: 'academic', stage: 'ug',
    name: B('ব্যাচেলর ট্রান্সক্রিপ্ট (প্রযোজ্য হলে)', 'Bachelor’s transcript (if applicable)'),
    what: B('সব সেমিস্টারের ফল আর CGPA দেখায়।', 'Shows every semester’s results and your CGPA.'),
    act: B('বিশ্ববিদ্যালয় থেকে সিল করা ইংরেজি ট্রান্সক্রিপ্ট তোলো।', 'Request an official English transcript from your university.'),
    cover: B('পড়া চলমান হলে এখন পর্যন্ত পাওয়া ফলের ট্রান্সক্রিপ্ট।', 'If you are still studying, the transcript of results so far.') },
  { id: 'A07', cat: 'academic', label: 'usual', link: 'academic', stage: 'pg',
    name: B('মাস্টার্স সনদ (প্রযোজ্য হলে)', 'Master’s certificate (if applicable)'),
    what: B('মাস্টার্স শেষ করার প্রমাণ।', 'Proof you completed a master’s.'),
    act: B('মূল বা প্রভিশনাল সনদের কপি প্রস্তুত রাখো।', 'Keep a copy of the final or provisional certificate ready.'),
    cover: B('প্রভিশনাল সার্টিফিকেট সাময়িকভাবে চলতে পারে; নিশ্চিত করো।', 'A provisional certificate may be accepted for a while; check.') },
  { id: 'A08', cat: 'academic', label: 'usual', link: 'academic', stage: 'pg',
    name: B('মাস্টার্স ট্রান্সক্রিপ্ট (প্রযোজ্য হলে)', 'Master’s transcript (if applicable)'),
    what: B('মাস্টার্সের ফল দেখায়।', 'Shows your master’s results.'),
    act: B('অফিশিয়াল ইংরেজি ট্রান্সক্রিপ্ট তোলো।', 'Request an official English transcript.'),
    cover: B('পড়া চলমান হলে এখন পর্যন্ত পাওয়া ফল।', 'If still studying, the results so far.') },
  { id: 'A09', cat: 'academic', label: 'usual', link: 'english',
    name: B('IELTS / PTE / TOEFL বা গ্রহণযোগ্য অন্য ইংরেজি টেস্টের ফল', 'IELTS / PTE / TOEFL or other accepted English test result'),
    what: B('ইংরেজির দক্ষতার প্রমাণ। কোন টেস্ট আর কত স্কোর লাগবে তা কোর্স আর দেশভেদে আলাদা।', 'Proof of English. Which tests and scores are accepted differs by course and country.'),
    act: B('কোর্সের পেজে গ্রহণযোগ্য টেস্ট আর ন্যূনতম স্কোর দেখে তারপর টেস্ট বুক করো।', 'Check the accepted tests and minimum scores on the course page before booking.'),
    cover: B('ইংরেজি মাধ্যমে পড়ার কারণে ছাড় দাবি করলে তা প্রতিষ্ঠান যাচাই না করা পর্যন্ত নিশ্চিত নয়।', 'An exemption claimed through English-medium study is not confirmed until the institution checks it.') },
  { id: 'A10', cat: 'academic', label: 'depends', link: 'academic',
    name: B('স্টাডি গ্যাপের সমর্থনে কাগজ (প্রযোজ্য হলে)', 'Study gap supporting documents (if applicable)'),
    what: B('পড়াশোনার বিরতিতে কী করেছ তা ব্যাখ্যা করে, যেমন কাজ, কোর্স বা অসুস্থতা।', 'Explains what you did during a break in study, such as work, courses or illness.'),
    act: B('গ্যাপের সময়টা মাস ধরে লিখে প্রতিটা সময়ের প্রমাণ খোঁজো।', 'Write the gap out month by month and find evidence for each period.'),
    cover: B('গ্যাপে চাকরি করে থাকলে কাজের চিঠি (A11) একই কাজ করতে পারে, নিশ্চিত হলে।', 'If you worked during the gap, a work letter (A11) may serve the same purpose once confirmed.') },
  { id: 'A11', cat: 'academic', label: 'depends', add: true, link: 'academic',
    name: B('চাকরি / কাজের অভিজ্ঞতার চিঠি', 'Employment / work experience letter'),
    what: B('প্রাসঙ্গিক কাজ, কাজের কারণে গ্যাপ, বা প্রোগ্রাম স্পষ্টভাবে চাইলে লাগে।', 'Needed for relevant employment, a work-related gap, or when a programme asks for it.'),
    act: B('অফিসের প্যাডে পদ, সময়কাল আর দায়িত্ব লিখে চিঠি চেয়ে নাও।', 'Ask for a letter on company letterhead with your role, dates and duties.'),
    cover: B('গ্যাপ ব্যাখ্যাতেও (A10) কাজে লাগতে পারে।', 'May also explain a study gap (A10).') },
  { id: 'A12', cat: 'academic', label: 'depends', add: true, link: 'academic',
    name: B('Statement of Purpose (SOP) / পার্সোনাল স্টেটমেন্ট', 'Statement of Purpose (SOP) / personal statement'),
    what: B('কেন এই কোর্স আর প্রতিষ্ঠান, তা নিজের ভাষায়। শুধু প্রতিষ্ঠান বা প্রোগ্রাম চাইলে।', 'Why this course and institution, in your own words. Only when the provider or programme asks.'),
    act: B('প্রতিষ্ঠানের নিজস্ব প্রশ্নগুলো ধরে লেখো; কপি করা টেমপ্লেট নয়।', 'Answer the provider’s own questions; do not use a copied template.'),
    cover: B('একটা প্রতিষ্ঠানের SOP অন্যটায় হুবহু চলে না।', 'One provider’s SOP rarely fits another as is.') },
  { id: 'A13', cat: 'academic', label: 'depends', add: true, link: 'academic',
    name: B('একাডেমিক বা পেশাগত রেফারেন্স লেটার', 'Academic or professional reference letter'),
    what: B('শিক্ষক বা নিয়োগকর্তার মূল্যায়ন। শুধু চাইলে।', 'An assessment from a teacher or employer. Only when requested.'),
    act: B('কে রেফারি হবেন (শিক্ষক না নিয়োগকর্তা) আর কীভাবে জমা দেবেন, তা নিশ্চিত করে রেফারিকে আগে থেকে জানাও।', 'Confirm the referee type and how it is submitted, then ask your referee early.'),
    cover: B('কাজের চিঠি (A11) রেফারেন্সের বদলে সাধারণত চলে না।', 'A work letter (A11) does not usually replace a reference.') },

  { id: 'F01', cat: 'financial', label: 'usual', link: 'financial',
    name: B('শিক্ষার্থীর ব্যাংক স্টেটমেন্ট', 'Student’s bank statement'),
    what: B('নিজের টাকায় খরচ চালালে সেই টাকার প্রমাণ।', 'Evidence of your own money if you fund yourself.'),
    act: B('কত মাসের স্টেটমেন্ট আর কোন ফরম্যাট লাগবে, নির্দেশনায় দেখো।', 'Check how many months and which format the instructions ask for.'),
    cover: B('ব্যাংক সলভেন্সি সার্টিফিকেট (F03) স্টেটমেন্টের বদলে চলে কিনা নিশ্চিত করো।', 'Check whether a solvency certificate (F03) can be used instead.'),
    note: B('এখানে অ্যাকাউন্ট নম্বর বা ব্যালান্স লিখো না।', 'Do not enter account numbers or balances here.') },
  { id: 'F02', cat: 'financial', label: 'usual', link: 'financial', party: true, sponsorOnly: true,
    name: B('স্পনসরের ব্যাংক স্টেটমেন্ট', 'Sponsor’s bank statement'),
    what: B('স্পনসরের টাকার প্রমাণ।', 'Evidence of the sponsor’s money.'),
    act: B('স্পনসরের ব্যাংক থেকে কত মাসের স্টেটমেন্ট লাগবে তা নির্দেশনায় দেখে নাও।', 'Check how many months of the sponsor’s statements are needed.'),
    cover: B('প্রত্যেক স্পনসরের আলাদা স্টেটমেন্ট লাগে।', 'Each sponsor needs their own statement.') },
  { id: 'F03', cat: 'financial', label: 'depends', link: 'financial', party: true, sponsorOnly: true,
    name: B('ব্যাংক সলভেন্সি সার্টিফিকেট', 'Bank solvency certificate'),
    what: B('একটা নির্দিষ্ট দিনে অ্যাকাউন্টে কত টাকা আছে, ব্যাংকের সই করা চিঠি।', 'A signed bank letter showing the balance on a given day.'),
    act: B('স্টেটমেন্ট আর সলভেন্সির তারিখ কাছাকাছি রাখো।', 'Keep the statement and solvency dates close together.'),
    cover: B('কিছু ক্ষেত্রে স্টেটমেন্টই যথেষ্ট; নিশ্চিত করো।', 'Sometimes the statement alone is enough; check.') },
  { id: 'F04', cat: 'financial', label: 'usual', link: 'financial', party: true, sponsorOnly: true,
    name: B('স্পনসরের NID বা পাসপোর্ট', 'Sponsor’s NID or passport'),
    what: B('স্পনসরের পরিচয়ের প্রমাণ।', 'Proof of the sponsor’s identity.'),
    act: B('স্পনসরের নাম সব কাগজে একই বানানে আছে কিনা দেখো।', 'Check the sponsor’s name is spelled the same on every document.'),
    cover: B('NID বা পাসপোর্টের যেকোনো একটা চলতে পারে।', 'Either the NID or the passport may be enough.'),
    note: B('এখানে NID বা পাসপোর্ট নম্বর লিখো না।', 'Do not enter NID or passport numbers here.') },
  { id: 'F05', cat: 'financial', label: 'depends', link: 'financial', party: true, sponsorOnly: true,
    name: B('স্পনসরের আয়ের সনদ', 'Sponsor’s income certificate'),
    what: B('স্পনসরের নিয়মিত আয়ের প্রমাণ।', 'Evidence of the sponsor’s regular income.'),
    act: B('আয়ের ধরন অনুযায়ী কোন প্রতিষ্ঠান সনদ দেবে তা ঠিক করো।', 'Decide who issues it, based on the type of income.'),
    cover: B('চাকরিজীবী হলে বেতন সনদ (F06) একই কাজ করতে পারে।', 'For employees, a salary certificate (F06) may serve the same purpose.') },
  { id: 'F06', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('বেতন সনদ (চাকরিজীবীর জন্য)', 'Salary certificate (employed funding party)'),
    what: B('চাকরির বেতন আর পদের প্রমাণ।', 'Evidence of salary and position.'),
    act: B('অফিসের প্যাডে বেতন, পদ আর যোগদানের তারিখসহ সনদ চেয়ে নাও।', 'Ask for a certificate on letterhead with salary, role and joining date.'),
    cover: B('আয়ের সনদ (F05) আর বেতন সনদ একই কাগজ হতে পারে।', 'The income certificate (F05) and salary certificate may be one document.') },
  { id: 'F07', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('ট্রেড লাইসেন্স (ব্যবসায়ীর জন্য)', 'Trade licence (business owner)'),
    what: B('ব্যবসার বৈধতার প্রমাণ।', 'Evidence that the business is registered.'),
    act: B('লাইসেন্স হালনাগাদ (নবায়ন করা) আছে কিনা দেখো।', 'Check the licence has been renewed and is current.'),
    cover: B('ব্যবসার আয়ের প্রমাণ আলাদা লাগতে পারে।', 'Separate evidence of business income may also be needed.') },
  { id: 'F08', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('TIN সার্টিফিকেট', 'TIN certificate'),
    what: B('কর নিবন্ধনের প্রমাণ।', 'Proof of tax registration.'),
    act: B('TIN সার্টিফিকেটের কপি খুঁজে রাখো।', 'Find a copy of the TIN certificate.'),
    cover: B('রিটার্ন জমার প্রমাণে TIN থাকলে আলাদা লাগবে কিনা নিশ্চিত করো।', 'If the return acknowledgement shows the TIN, check whether a separate certificate is needed.'),
    note: B('এখানে TIN নম্বর লিখো না।', 'Do not enter the TIN number here.') },
  { id: 'F09', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('ট্যাক্স রিটার্ন / রিটার্ন জমার প্রমাণ', 'Tax return / tax acknowledgement'),
    what: B('ঘোষিত আয়ের প্রমাণ।', 'Evidence of declared income.'),
    act: B('সাম্প্রতিক বছরগুলোর রিটার্ন জমার রসিদ খোঁজো।', 'Find the acknowledgement receipts for recent years.'),
    cover: B('কত বছরের লাগবে নির্দেশনায় দেখো।', 'Check how many years are asked for.') },
  { id: 'F10', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('টাকার উৎসের কাগজ', 'Source of funds documents'),
    what: B('অ্যাকাউন্টে বড় অঙ্কের টাকা কোথা থেকে এসেছে, তার ব্যাখ্যা।', 'Explains where large amounts in the account came from.'),
    act: B('বড় জমাগুলোর পাশে উৎস লিখে প্রমাণ (বিক্রি, সঞ্চয়, ঋণ) জোগাড় করো।', 'List large deposits with their source and gather evidence (sale, savings, loan).'),
    cover: B('FD-র কাগজ (F11) কিছু অংশ ব্যাখ্যা করতে পারে।', 'Fixed deposit documents (F11) may explain part of it.') },
  { id: 'F11', cat: 'financial', label: 'depends', link: 'financial', party: true,
    name: B('ফিক্সড ডিপোজিটের কাগজ (প্রযোজ্য হলে)', 'Fixed deposit documents (if applicable)'),
    what: B('FD টাকার অংশ হিসেবে দেখালে তার প্রমাণ।', 'Evidence if a fixed deposit is part of the funds.'),
    act: B('FD কবে ম্যাচিউর হবে আর আগে ভাঙা যায় কিনা দেখো।', 'Check the maturity date and whether it can be withdrawn early.'),
    cover: B('FD না দেখালে লাগবে না।', 'Not needed if no fixed deposit is used.') },
  { id: 'F12', cat: 'financial', label: 'depends', add: true, link: 'financial', party: true, sponsorOnly: true,
    name: B('স্পনসরের সাথে সম্পর্কের প্রমাণ', 'Proof of relationship to sponsor'),
    what: B('তুমি আর স্পনসরের সম্পর্ক দেখায়।', 'Shows how you and the sponsor are related.'),
    act: B('আগে থেকে থাকা কোনো কাগজ (যেমন জন্মসনদ) এই কাজ করে কিনা নির্দেশনায় দেখো।', 'Check whether a document you already have (such as a birth certificate) can serve this purpose.'),
    cover: B('বাবা-মা স্পনসর হলে জন্মসনদ (P03) চলতে পারে, নিশ্চিত হলে।', 'If a parent sponsors you, the birth certificate (P03) may work once confirmed.') },
  { id: 'F13', cat: 'financial', label: 'depends', add: true, link: 'financial', party: true, sponsorOnly: true,
    name: B('স্পনসরশিপ লেটার / আর্থিক সহায়তার ঘোষণা', 'Sponsorship letter / declaration of financial support'),
    what: B('স্পনসর খরচ দেবেন, তার লিখিত ঘোষণা। শুধু প্রাসঙ্গিক আর চাওয়া হলে।', 'A written declaration that the sponsor will pay. Only when relevant and requested.'),
    act: B('ফরম্যাট আর নোটারি লাগবে কিনা প্রতিষ্ঠানের নির্দেশনায় দেখো; নোটারি ধরে নিয়ো না।', 'Check the format and whether notarisation is needed; do not assume it is.'),
    cover: B('কিছু ক্ষেত্রে সাধারণ স্বাক্ষরিত চিঠিই যথেষ্ট।', 'Sometimes a simple signed letter is enough.') }
];
const BY_ID = Object.fromEntries(CATALOGUE.map(c => [c.id, c]));

function blankAnswers() {
  return {
    dest: '', level: '', subject: '', inst: '', stage: '',
    req: { sop: false, ref: false, emp: false, letter: false, none: false, unknown: false },
    school1: '', school2: '', ug: '', pg: '', system: '', result: '', gap: '', work: '',
    eng: '', engTest: '', engScore: '',
    budget: '', budgetCur: 'BDT',
    src: { self: false, sponsor: false, scholarship: false, loan: false, undecided: false },
    selfIncome: '', selfFd: '',
    sponsorCount: 1, sponsors: [{ rel: '', income: '', fd: '' }, { rel: '', income: '', fd: '' }],
    links: { p03f12: false, a11a10: false },
    intake: '', deadline: '', urgency: ''
  };
}

const W = {
  base: B('প্রায় সব আবেদনে এই ধরনের কাগজ লাগে।', 'Most applications ask for this kind of document.'),
  later: B('এটা পরের ধাপের কাজ; এখন না থাকলেও চলবে।', 'This belongs to a later stage; it is fine not to have it yet.'),
  unknown: B('তোমার উত্তর না পাওয়ায় এটা লাগবে কিনা বলা যাচ্ছে না।', 'We cannot tell whether this applies because the question was skipped.')
};

// Turn answers into tasks. Every task has a unique key; party items repeat per funding party.
function buildTasks(a) {
  const tasks = [], notes = [];
  const add = (id, due, why, extra = {}) => {
    const c = BY_ID[id], key = extra.party ? `${id}:${extra.party}` : id;
    tasks.push(Object.assign({ key, id, cat: c.cat, label: due === 'confirm' ? 'confirm' : due === 'later' ? 'later' : c.label, due, why, party: null }, extra));
  };
  // Personal
  add('P01', 'now', W.base);
  add('P02', 'now', B('বাংলাদেশি শিক্ষার্থীর পরিচয় যাচাইয়ে কখনো কখনো চাওয়া হয়।', 'Sometimes asked for when Bangladeshi students’ identity is checked.'));
  add('P03', 'now', B('জন্মতারিখ আর বাবা-মায়ের নামের প্রমাণ হিসেবে প্রায়ই কাজে লাগে।', 'Often useful as proof of date of birth and parents’ names.'));
  add('P04', 'later', W.later);
  if (a.work === 'yes' || a.level === 'pg' || a.level === 'phd') add('P05', 'now', a.work === 'yes' ? B('তুমি প্রাসঙ্গিক কাজের অভিজ্ঞতার কথা বলেছ।', 'You said you have relevant work experience.') : B('উচ্চতর পর্যায়ের কোর্সে CV প্রায়ই চাওয়া হয়।', 'Postgraduate applications often ask for a CV.'));
  else if (a.work === 'unsure' || (!a.work && !a.level)) add('P05', 'confirm', W.unknown);

  // Academic records: only for qualifications actually pursued
  const stage = (st, cert, trans, nameBn, nameEn, isDegree) => {
    if (st === 'done') { add(cert, 'now', B(`তুমি ${nameBn} শেষ করেছ।`, `You completed ${nameEn}.`)); add(trans, 'now', B(`তুমি ${nameBn} শেষ করেছ।`, `You completed ${nameEn}.`)); }
    else if (st === 'ongoing') {
      if (isDegree) add(trans, 'now', B(`${nameBn} চলছে: এখন পর্যন্ত পাওয়া ফলের ট্রান্সক্রিপ্ট এখনই কাজে লাগে।`, `${nameEn} is ongoing: a transcript of results so far is useful now.`));
      else add(trans, 'later', B(`${nameBn}-এর ফল এখনো আসেনি; ফল এলে যোগ করবে।`, `${nameEn} results are pending; add them when they arrive.`));
      add(cert, 'later', B(`${nameBn} শেষ হলে এই সনদ পাবে; এখন না থাকা মানে ঘাটতি নয়।`, `You will get this when ${nameEn} is finished; not having it now is not a gap.`));
    } else if (!st) { add(cert, 'confirm', W.unknown); add(trans, 'confirm', W.unknown); }
  };
  stage(a.school1, 'A01', 'A02', 'SSC বা সমমান', 'SSC or equivalent', false);
  stage(a.school2, 'A03', 'A04', 'HSC বা সমমান', 'HSC or equivalent', false);
  stage(a.ug, 'A05', 'A06', 'ব্যাচেলর', 'a bachelor’s degree', true);
  stage(a.pg, 'A07', 'A08', 'মাস্টার্স', 'a master’s degree', true);

  // English: never infer an exemption
  const E = {
    have: ['now', B('তোমার ফল হাতে আছে।', 'You have your result.')],
    booked: ['later', B('টেস্ট বুক করা আছে: প্রস্তুতি চলছে, ফল এলে যোগ করবে।', 'Your test is booked: preparation is in progress; add the result when it arrives.'), true],
    awaiting: ['later', B('ফলের অপেক্ষায়: ফল এলে যোগ করবে।', 'Awaiting the result: add it when it arrives.'), true],
    preparing: ['later', B('প্রস্তুতি চলছে; টেস্ট দিলে ফল যোগ করবে।', 'Preparation is in progress; add the result after the test.'), true],
    not: ['later', B('এখনো শুরু করোনি; কোর্স ঠিক হলে কোন টেস্ট লাগবে দেখে নাও।', 'Not started yet; once you pick a course, check which test it accepts.')],
    exempt: ['confirm', B('ছাড় দাবি করেছ; প্রতিষ্ঠান যাচাই না করা পর্যন্ত এটা নিশ্চিত নয়।', 'You expect an exemption; it is not confirmed until the institution checks it.')]
  };
  if (E[a.eng]) add('A09', E[a.eng][0], E[a.eng][1], E[a.eng][2] ? { progress: true } : {});
  else add('A09', 'confirm', W.unknown);

  // Gap, work and provider requests (a gap alone never implies employment)
  if (a.gap === 'yes') add('A10', 'now', B('তুমি পড়াশোনায় বিরতির কথা বলেছ।', 'You said you have a study gap.'));
  else if (a.gap === 'unsure' || !a.gap) add('A10', 'confirm', a.gap ? B('গ্যাপ আছে কিনা নিশ্চিত নন।', 'You are not sure whether you have a gap.') : W.unknown);
  const req = a.req || {}, reqAnswered = req.sop || req.ref || req.emp || req.letter || req.none;
  if (a.work === 'yes' || req.emp) add('A11', 'now', req.emp ? B('প্রতিষ্ঠান কাজের চিঠি চেয়েছে।', 'The provider asked for an employment letter.') : B('তুমি প্রাসঙ্গিক কাজের অভিজ্ঞতার কথা বলেছ।', 'You said you have relevant work experience.'));
  else if (a.work === 'unsure' || (!a.work && a.gap === 'yes')) add('A11', 'confirm', B('গ্যাপে কাজ করেছ কিনা জানা নেই; গ্যাপ মানেই চাকরি নয়।', 'We do not know whether you worked during the gap; a gap does not mean employment.'));
  if (req.sop) add('A12', 'now', B('প্রতিষ্ঠান SOP চেয়েছে; তাদের প্রশ্ন ধরেই লেখো।', 'The provider asked for an SOP; answer their questions.'));
  else if (!req.none) add('A12', 'confirm', B('প্রতিষ্ঠান SOP চায় কিনা এখনো জানা নেই।', 'We do not know yet whether the provider asks for an SOP.'));
  if (req.ref) add('A13', 'now', B('প্রতিষ্ঠান রেফারেন্স চেয়েছে।', 'The provider asked for references.'));
  else if (!req.none) add('A13', 'confirm', B('প্রতিষ্ঠান রেফারেন্স চায় কিনা এখনো জানা নেই।', 'We do not know yet whether the provider asks for references.'));
  if (!reqAnswered && !req.unknown) { /* skipped question: A12/A13 already in "to confirm" */ }

  // Funding parties
  const src = a.src || {}, anySrc = src.self || src.sponsor || src.scholarship || src.loan;
  if (!anySrc) {
    add('F01', 'confirm', B('কে খরচ দেবেন ঠিক না হওয়ায় আর্থিক কাগজ বলা যাচ্ছে না।', 'Financial documents depend on who will pay, which is not decided yet.'));
    notes.push({ k: 'fund', t: B('কে খরচ দেবেন (নিজে, স্পনসর, স্কলারশিপ বা ঋণ) ঠিক করলে আর্থিক তালিকা তৈরি হবে।', 'Decide who will pay (you, a sponsor, a scholarship or a loan) to build the financial list.') });
  }
  const incomeTasks = (income, party, who) => {
    const w = B(`${who[0]} আয়ের ধরন: `, `${who[1]} income type: `);
    if (income === 'salaried' || income === 'both') add('F06', 'now', B(w[0] + 'চাকরি।', w[1] + 'salaried.'), { party });
    if (income === 'business' || income === 'both') add('F07', 'now', B(w[0] + 'ব্যবসা।', w[1] + 'business.'), { party });
    if (income === 'salaried' || income === 'business' || income === 'both') {
      add('F08', 'now', B('আয়ের প্রমাণের সাথে অনেক সময় কর নিবন্ধন দেখতে চায়।', 'Tax registration is often checked alongside income.'), { party });
      add('F09', 'now', B('ঘোষিত আয়ের প্রমাণ হিসেবে প্রায়ই কাজে লাগে।', 'Often useful as evidence of declared income.'), { party });
    }
    if (income === 'unsure' || income === 'other' || income === '') {
      add('F06', 'confirm', B('আয়ের ধরন জানা নেই, তাই বেতন বা ব্যবসার কাগজ কোনটা লাগবে নিশ্চিত নয়।', 'The income type is unknown, so it is unclear whether salary or business papers apply.'), { party });
      add('F07', 'confirm', B('আয়ের ধরন জানা নেই।', 'The income type is unknown.'), { party });
    }
  };
  if (src.self) {
    add('F01', 'now', B('তুমি নিজের টাকায় খরচের কথা বলেছ।', 'You said you will use your own money.'), { party: 'student' });
    add('F10', 'now', B('নিজের অ্যাকাউন্টে বড় জমার উৎস দেখাতে হতে পারে।', 'You may need to show where large deposits in your account came from.'), { party: 'student' });
    if (a.selfIncome && a.selfIncome !== 'none') incomeTasks(a.selfIncome, 'student', B('তোমার', 'Your'));
    if (a.selfFd === 'yes') add('F11', 'now', B('তুমি FD ব্যবহারের কথা বলেছ।', 'You said you will use a fixed deposit.'), { party: 'student' });
    else if (a.selfFd === 'unsure') add('F11', 'confirm', B('FD ব্যবহার করবে কিনা ঠিক হয়নি।', 'You have not decided whether to use a fixed deposit.'), { party: 'student' });
  }
  if (src.sponsor) {
    const n = Math.min(2, Math.max(1, +a.sponsorCount || 1));
    for (let i = 0; i < n; i++) {
      const s = (a.sponsors && a.sponsors[i]) || { rel: '', income: '', fd: '' }, party = 's' + (i + 1), lbl = PARTY[party];
      const why = B(`${lbl[0]} তোমার পড়ার খরচে সহায়তা করবেন।`, `${lbl[1]} will help pay for your studies.`);
      add('F02', 'now', why, { party });
      add('F03', 'now', why, { party });
      add('F04', 'now', why, { party });
      add('F05', 'now', why, { party });
      add('F10', 'now', B('স্পনসরের অ্যাকাউন্টে বড় জমার উৎস দেখাতে হতে পারে।', 'You may need to show where large deposits in the sponsor’s account came from.'), { party });
      incomeTasks(s.income, party, B(`${lbl[0]}-এর`, `${lbl[1]}`));
      if (s.fd === 'yes') add('F11', 'now', B(`${lbl[0]} FD ব্যবহার করবেন।`, `${lbl[1]} will use a fixed deposit.`), { party });
      else if (s.fd === 'unsure' || !s.fd) add('F11', 'confirm', B('FD ব্যবহার হবে কিনা জানা নেই।', 'We do not know whether a fixed deposit will be used.'), { party });
      if (s.rel) {
        const parent = s.rel === 'parent';
        add('F12', 'now', parent ? B(`${lbl[0]} তোমার বাবা বা মা।`, `${lbl[1]} is your parent.`) : B(`${lbl[0]} তোমার পরিবারের সদস্য বা অন্য কেউ।`, `${lbl[1]} is another relative or someone else.`), Object.assign({ party }, parent && a.links && a.links.p03f12 ? { dupOf: 'P03' } : {}, parent ? { parentLink: true } : {}));
      } else add('F12', 'confirm', B('স্পনসরের সাথে সম্পর্ক বলা হয়নি।', 'The relationship to the sponsor was not given.'), { party });
      if (req.letter) add('F13', 'now', B('প্রতিষ্ঠান স্পনসরশিপ লেটার চেয়েছে।', 'The provider asked for a sponsorship letter.'), { party });
      else if (!req.none) add('F13', 'confirm', B('শুধু চাওয়া হলে লাগে; প্রতিষ্ঠানের নির্দেশনা দেখো।', 'Only needed when requested; check the provider’s instructions.'), { party });
    }
  }
  if (src.scholarship) notes.push({ k: 'sch', t: B('স্কলারশিপ থাকলে কোন প্রমাণ লাগবে (অফার লেটার ইত্যাদি) তা স্কলারশিপ প্রদানকারীর নির্দেশনায় নিশ্চিত করো।', 'If you have a scholarship, confirm the provider’s evidence instructions, such as an award letter.') });
  if (src.loan) notes.push({ k: 'loan', t: B('শিক্ষাঋণ থাকলে ঋণের অনুমোদনপত্র কীভাবে দেখাতে হবে, ভিসা বা প্রতিষ্ঠানের নির্দেশনায় নিশ্চিত করো।', 'If you have an education loan, confirm how the loan approval must be shown in the visa or provider instructions.') });
  if (!a.dest || a.dest === 'undecided') notes.push({ k: 'dest', t: B('দেশ ঠিক হলে প্রতিটা কাজের পাশে সরকারি পেজের লিংক দেখাবে। এক দেশের নিয়ম অন্য দেশে খাটে না।', 'Once you pick a country, each task shows an official page to check. One country’s rules do not apply to another.') });

  // A11 can cover A10 only when the student says it was confirmed
  const a10 = tasks.find(t => t.key === 'A10'), a11 = tasks.find(t => t.key === 'A11');
  if (a10 && a11 && a10.due === 'now' && a11.due === 'now' && a.links && a.links.a11a10) a10.dupOf = 'A11';
  if (a10 && a11 && a10.due === 'now' && a11.due === 'now') a10.coverLink = true;
  return { tasks, notes };
}

// Self-reported document preparation for tasks due now.
function summarise(tasks, statuses) {
  const lists = { available: [], progress: [], missing: [], unanswered: [], later: [], confirm: [], na: [], linked: [] };
  let applicable = 0;
  for (const t of tasks) {
    if (t.dupOf) { lists.linked.push(t); continue; }
    if (t.due === 'later') { lists.later.push(t); continue; }
    if (t.due === 'confirm') { lists.confirm.push(t); continue; }
    const st = statuses[t.key];
    if (st === 'na') { if (t.label === 'usual') lists.confirm.push(Object.assign({}, t, { flaggedNa: true })); else lists.na.push(t); continue; }
    applicable++;
    lists[st === 'available' ? 'available' : st === 'progress' ? 'progress' : st === 'missing' ? 'missing' : 'unanswered'].push(t);
  }
  const counts = { available: lists.available.length, progress: lists.progress.length, missing: lists.missing.length, unanswered: lists.unanswered.length };
  return { applicable, counts, pct: applicable ? Math.round(100 * counts.available / applicable) : null, lists };
}

// Up to three actions, most urgent first: decisions that unlock others, then missing items, then unanswered.
function nextActions(a, tasks, statuses) {
  const out = [], S = summarise(tasks, statuses);
  const prio = t => t.id === 'P01' ? 0 : t.id === 'A09' ? 1 : t.cat === 'academic' ? 2 : t.cat === 'personal' ? 3 : 4;
  const src = a.src || {};
  if (!(src.self || src.sponsor || src.scholarship || src.loan)) out.push({ k: 'fund', t: B('কে খরচ দেবেন তা ঠিক করো; আর্থিক কাগজের তালিকা এর ওপর নির্ভর করে।', 'Decide who will pay; the financial document list depends on it.') });
  const parentF12 = tasks.find(t => t.id === 'F12' && t.parentLink && !t.dupOf);
  if (parentF12) out.push({ k: 'p03f12', t: B('তোমার বাবা বা মা স্পনসর হলে জন্মসনদ দিয়ে সম্পর্কের প্রমাণ দেওয়া যাবে কি না প্রতিষ্ঠানের নির্দেশনায় দেখে নাও।', 'If your father or mother is your sponsor, check the institution’s instructions on whether your birth certificate can prove the relationship.') });
  const take = list => list.slice().sort((x, y) => prio(x) - prio(y));
  for (const t of take(S.lists.missing)) out.push({ k: t.key, t: BY_ID[t.id].act, item: t });
  for (const t of take(S.lists.progress)) out.push({ k: t.key, t: BY_ID[t.id].act, item: t });
  for (const t of take(S.lists.unanswered)) out.push({ k: t.key, t: B(`"${BY_ID[t.id].name[0]}" আছে কিনা চিহ্ন দাও।`, `Mark whether you have "${BY_ID[t.id].name[1]}".`), item: t });
  if (a.eng === 'exempt') out.push({ k: 'exempt', t: B('ইংরেজির ছাড় প্রতিষ্ঠানের কাছে লিখিতভাবে নিশ্চিত করো।', 'Ask the institution to confirm the English exemption in writing.') });
  const seen = new Set();
  return out.filter(x => !seen.has(x.k) && seen.add(x.k)).slice(0, 3);
}

function sourceFor(dest, item) {
  const map = LINKS[dest]; if (!map) return null;
  const key = map[item.link] || map[item.cat];
  return key ? Object.assign({ key }, SOURCES[key]) : null;
}

const api = { CATALOGUE, BY_ID, SOURCES, LABELS, CATS, PARTY, CHECKED, REVIEW, blankAnswers, buildTasks, summarise, nextActions, sourceFor };
Object.assign(out, api);
})(typeof module !== 'undefined' && module.exports ? module.exports : (window.NSR = {}));

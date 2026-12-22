// PR & Settlement Explorer content. Pairs are [Bangla, English].
// Facts were read on official government pages on 21 December 2026 (see SRC). A field set to null
// was not verified and is shown as "check the official page" instead of a guessed value.
window.NPR = (() => {
const S = (n, u) => [n, u];
const HA = 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/';
const SRC = {
  au500: S('Home Affairs – Student visa 500', HA + 'student-500'),
  au485: S('Home Affairs – Temporary Graduate 485', HA + 'temporary-graduate-485/post-higher-education-work'),
  au189: S('Home Affairs – Skilled Independent 189', HA + 'skilled-independent-189/points-tested'),
  au189p: S('Home Affairs – Points table (189)', HA + 'skilled-independent-189/points-table'),
  au190: S('Home Affairs – Skilled Nominated 190', HA + 'skilled-nominated-190'),
  au190p: S('Home Affairs – Points table (190)', HA + 'skilled-nominated-190/points-table'),
  au491: S('Home Affairs – Skilled Work Regional 491', HA + 'skilled-work-regional-provisional-491'),
  au491p: S('Home Affairs – Points table (491)', HA + 'skilled-work-regional-provisional-491/points-table'),
  au191: S('Home Affairs – Skilled Regional 191', HA + 'skilled-regional-191/regional-provisional'),
  au482: S('Home Affairs – Skills in Demand 482 (Core Skills)', HA + 'skills-in-demand-visa-subclass-482/core-skills-stream'),
  au482s: S('Home Affairs – Skills in Demand 482 (Specialist Skills)', HA + 'skills-in-demand-visa-subclass-482/specialist-skills-stream'),
  au186t: S('Home Affairs – ENS 186 (TRT stream)', HA + 'employer-nomination-scheme-186/temporary-residence-transition-stream'),
  au186d: S('Home Affairs – ENS 186 (Direct Entry)', HA + 'employer-nomination-scheme-186/direct-entry-stream'),
  au494: S('Home Affairs – Skilled Employer Sponsored Regional 494', HA + 'skilled-employer-sponsored-regional-494/employer-sponsored-stream'),
  auSa: S('Home Affairs – Skills assessment', 'https://immi.homeaffairs.gov.au/visas/working-in-australia/skills-assessment'),
  auFees: S('Home Affairs – Visa Pricing Estimator', 'https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator'),
  auList: S('Home Affairs – All visas', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing'),
  caFunds: S('IRCC – Proof of financial support (CAD 22,895 before and CAD 23,448 from 1 September 2026)', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html'),
  caSp: S('IRCC – Study permit', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html'),
  caPgwp: S('IRCC – PGWP eligibility', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html'),
  caPgwpLen: S('IRCC – About the PGWP', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html'),
  caCec: S('IRCC – Canadian Experience Class', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/canadian-experience-class.html'),
  caFsw: S('IRCC – Federal Skilled Worker Program', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html'),
  caFst: S('IRCC – Federal Skilled Trades Program', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-trades.html'),
  caCrs: S('IRCC – CRS criteria', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html'),
  caPnp: S('IRCC – Provincial Nominee Program', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html'),
  caAip: S('IRCC – Atlantic Immigration Program', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html'),
  caRounds: S('IRCC – Express Entry rounds', 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds.html'),
  caHw: S('IRCC – Express Entry changes for high-wage occupations', 'https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/10/changes-to-express-entry-for-high-wage-occupations.html'),
  caSpouse: S('IRCC – Spouse open work permit', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/help-your-spouse-common-law-partner-work-canada.html'),
  nzFps: S('Immigration NZ – Fee Paying Student Visa', 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/'),
  nzPsw: S('Immigration NZ – Post Study Work Visa', 'https://www.immigration.govt.nz/visas/post-study-work-visa/'),
  nzSmc: S('Immigration NZ – Skilled Migrant Category', 'https://www.immigration.govt.nz/visas/skilled-migrant-category-resident-visa/'),
  nzSkills: S('Immigration NZ – Residence based on your skills', 'https://www.immigration.govt.nz/live/resident-visas-to-live-in-new-zealand/skilled-residence-pathways-in-new-zealand/getting-new-zealand-residence-based-on-your-skills/'),
  nzPrv: S('Immigration NZ – Permanent Resident Visa', 'https://www.immigration.govt.nz/visas/permanent-resident-visa/'),
  nzStr: S('Immigration NZ – Straight to Residence', 'https://www.immigration.govt.nz/visas/straight-to-residence-visa/'),
  nzWtr: S('Immigration NZ – Work to Residence', 'https://www.immigration.govt.nz/visas/work-to-residence-visa/'),
  nzAewv: S('Immigration NZ – Accredited Employer Work Visa', 'https://www.immigration.govt.nz/visas/accredited-employer-work-visa/'),
  ukStudent: S('GOV.UK – Student visa', 'https://www.gov.uk/student-visa'),
  ukGrad: S('GOV.UK – Graduate visa', 'https://www.gov.uk/graduate-visa'),
  ukSw: S('GOV.UK – Skilled Worker visa', 'https://www.gov.uk/skilled-worker-visa'),
  ukSwJob: S('GOV.UK – Skilled Worker: your job', 'https://www.gov.uk/skilled-worker-visa/your-job'),
  ukHc: S('GOV.UK – Health and Care Worker visa', 'https://www.gov.uk/health-care-worker-visa'),
  ukGt: S('GOV.UK – Global Talent', 'https://www.gov.uk/global-talent'),
  ukIf: S('GOV.UK – Innovator Founder', 'https://www.gov.uk/innovator-founder-visa'),
  ukSu: S('GOV.UK – Scale-up Worker', 'https://www.gov.uk/scale-up-worker-visa'),
  ukLr: S('GOV.UK – Long residence', 'https://www.gov.uk/long-residence'),
  ukIlr: S('GOV.UK – Indefinite leave to remain', 'https://www.gov.uk/settle-in-the-uk'),
  ukHc791: S('GOV.UK – HC 791 explanatory memorandum (10 Dec 2026)', 'https://www.gov.uk/government/publications/statement-of-changes-to-the-immigration-rules-hc-791-10-december-2026/explanatory-memorandum-to-the-statement-of-changes-in-immigration-rules-hc-791-10-december-2026-accessible'),
  ukEs: S('GOV.UK – Earned settlement: government response', 'https://www.gov.uk/government/consultations/earned-settlement/outcome/a-fairer-pathway-to-settlement-government-response-to-the-consultation')
};

const countries = {
  au: { name: ['অস্ট্রেলিয়া', 'Australia'], flag: ['#012169', '#e4002b', '#fff'],
    sys: ['ভিসা চার ধরনের: অস্থায়ী (temporary), প্রভিশনাল (provisional, পরে PR-এর পথ থাকতে পারে), স্থায়ী (permanent) আর bridging। PR পাওয়ার পরে শর্ত মেনে নাগরিকত্ব।', 'Visas are temporary, provisional (which may lead to PR later), permanent, or bridging. Citizenship can follow PR if you meet its rules.'],
    grad: ['Temporary Graduate (485): ২–৩ বছর', 'Temporary Graduate (485): 2–3 years'],
    pr: ['Points-tested 189/190, regional 491→191, employer 482→186', 'Points-tested 189/190, regional 491→191, employer 482→186'],
    factors: ['বয়স, ইংরেজি, skills assessment, পেশার তালিকা, points (ন্যূনতম ৬৫)', 'Age, English, skills assessment, occupation list, points (minimum 65)'],
    term: ['Permanent Residence (PR)', 'Permanent Residence (PR)'] },
  ca: { name: ['কানাডা', 'Canada'], flag: ['#d52b1e', '#fff', '#d52b1e'],
    sys: ['Study permit আর work permit হলো অবস্থানের অনুমতি; ভ্রমণের অনুমতি (visa বা eTA) আলাদা। Permanent residence-এর পরে শর্ত মেনে নাগরিকত্ব।', 'Study and work permits are your status; travel authorisation (a visa or eTA) is separate. Citizenship can follow permanent residence.'],
    grad: ['PGWP: সর্বোচ্চ ৩ বছর', 'PGWP: up to 3 years'],
    pr: ['Express Entry (CEC, FSW, FST), Provincial Nominee, Atlantic', 'Express Entry (CEC, FSW, FST), Provincial Nominee, Atlantic'],
    factors: ['ভাষা (CLB), কানাডার দক্ষ কাজ, শিক্ষা, বয়স, CRS স্কোর', 'Language (CLB), Canadian skilled work, education, age, CRS score'],
    term: ['Permanent Residence (PR)', 'Permanent Residence (PR)'] },
  nz: { name: ['নিউজিল্যান্ড', 'New Zealand'], flag: ['#012169', '#c8102e', '#fff'],
    sys: ['প্রথমে Resident Visa; শর্ত মানলে ২ বছর পর Permanent Resident Visa, যেটা দিয়ে সীমাহীনভাবে যাতায়াত করা যায়। Resident আর Permanent Resident এক জিনিস নয়।', 'First a Resident Visa; after 2 years, if you meet the conditions, a Permanent Resident Visa with unlimited travel. Resident and permanent resident are not the same.'],
    grad: ['Post Study Work Visa: সর্বোচ্চ ৩ বছর', 'Post Study Work Visa: up to 3 years'],
    pr: ['Skilled Migrant Category (৩ পথ), Green List, Care/Transport Work to Residence', 'Skilled Migrant Category (3 pathways), Green List, care and transport work to residence'],
    factors: ['Accredited employer-এর চাকরি, যোগ্যতা বা আয় বা registration, NZ-এর দক্ষ কাজ, বয়স ৫৫ বা কম', 'An accredited employer job, qualification or pay or registration, NZ skilled work, age 55 or under'],
    term: ['Resident Visa → Permanent Resident Visa', 'Resident Visa → Permanent Resident Visa'] },
  uk: { name: ['যুক্তরাজ্য', 'United Kingdom'], flag: ['#012169', '#c8102e', '#fff'],
    sys: ['অস্থায়ী অনুমতি (limited leave), তারপর Indefinite Leave to Remain (ILR), তারপর শর্ত মেনে নাগরিকত্ব। Student আর Graduate visa সরাসরি settlement-এর পথ নয়।', 'Limited leave first, then Indefinite Leave to Remain (ILR), then citizenship if eligible. Student and Graduate visas are not settlement routes themselves.'],
    grad: ['Graduate visa: ২ বছর (১ জানুয়ারি ২০২৭ থেকে ১৮ মাস)', 'Graduate visa: 2 years (18 months from 1 January 2027)'],
    pr: ['Skilled Worker, Health and Care Worker, Global Talent, Innovator Founder, Scale-up, Long Residence', 'Skilled Worker, Health and Care Worker, Global Talent, Innovator Founder, Scale-up, Long Residence'],
    factors: ['স্পনসর নিয়োগকর্তা, বেতন, ইংরেজি; ২৭ জানুয়ারি ২০২৭ থেকে Skilled Worker-এর settlement সাধারণত ১০ বছর', 'Licensed sponsor, salary, English; from 27 January 2027 Skilled Worker settlement is normally 10 years'],
    term: ['Indefinite Leave to Remain (ILR)', 'Indefinite Leave to Remain (ILR)'] }
};

// Categories: study, grad, employer, skilled, regional, perm, settle, talent
const N = null;
const visas = [
  // ---------- Australia ----------
  { id: 'au500', c: 'au', code: '500', name: ['Student visa', 'Student visa'], cat: 'study', type: 'temp', sum: ['CRICOS-নিবন্ধিত কোর্সে পড়ার ভিসা।', 'For study in a CRICOS-registered course.'],
    f: { eng: ['IELTS 6.0 বা PTE 47 (ELICOS প্যাকেজে কম)', 'IELTS 6.0 or PTE 47 (lower with ELICOS packages)'], dur: ['কোর্সের মেয়াদ অনুযায়ী', 'Matches your course'], fee: ['AUD 2,500 থেকে', 'From AUD 2,500'], work: ['ক্লাস চলার সময় প্রতি ১৫ দিনে ৪৮ ঘণ্টা', '48 hours a fortnight during the course'], fam: ['২ অক্টোবর ২০২৬ থেকে বেশিরভাগ স্টুডেন্ট পরিবার আনতে পারে না (PhD-সহ কিছু ব্যতিক্রম)', 'Since 2 October 2026 most students cannot bring family (PhD and some exceptions)'], spon: ['না', 'No'], next: ['শর্ত মানলে 485', '485 if eligible'] },
    mistakes: [['OSHC ছাড়া আবেদন করা', 'Applying without OSHC'], ['ভিসায় গ্রহণযোগ্য নয় এমন টেস্ট দেওয়া', 'Sitting a test the visa does not accept']], src: [SRC.au500] },
  { id: 'au485', c: 'au', code: '485', name: ['Temporary Graduate visa', 'Temporary Graduate visa'], cat: 'grad', type: 'temp', sum: ['Australia-য় যোগ্য পড়াশোনা শেষে অস্থায়ীভাবে থাকা ও কাজের ভিসা। স্ট্রিম বাছতে হয়, পরে বদলানো যায় না।', 'A temporary stay-and-work visa after eligible Australian study. You choose a stream and cannot change it later.'],
    f: { age: ['আবেদনের সময় ৩৫ বা কম (কিছু ব্যতিক্রম)', '35 or under when you apply (some exceptions)'], eng: ['IELTS 6.5 (প্রতিটায় 5.5) বা PTE 55', 'IELTS 6.5 (5.5 each) or PTE 55'], qual: ['CRICOS-নিবন্ধিত কোর্সের সাম্প্রতিক যোগ্যতা; গত ৬ মাসে Student visa থাকা', 'A recent CRICOS qualification; a Student visa in the last 6 months'], dur: ['Bachelor ২ বছর · coursework master’s ২ · research master’s ৩ · PhD ৩', 'Bachelor 2 years · coursework master’s 2 · research master’s 3 · PhD 3'], fee: ['AUD 5,750 থেকে', 'From AUD 5,750'], spon: ['না', 'No'], job: ['লাগে না; নিজেকে চাকরি খুঁজতে হয়', 'Not needed; you find your own work'], fam: ['যোগ্য হলে পরিবার যুক্ত করা যায়', 'Family can be included if eligible'], next: ['PR-এর নিশ্চয়তা নেই; পরে 189/190/491/482 ইত্যাদিতে আবেদন সম্ভব যদি শর্ত মানো', 'No PR guarantee; you may later apply for 189/190/491/482 if you qualify'] },
    tabs: { elig: [['Post-Higher Education Work stream: ডিগ্রি লেভেলের যোগ্যতার জন্য', 'Post-Higher Education Work stream: for degree-level qualifications'], ['শর্ত মানলে পরে Second Post-Higher Education Work stream-এ আবেদন সম্ভব', 'You may later apply for the Second Post-Higher Education Work stream if eligible']] },
    mistakes: [['যোগ্যতা থাকলেই 485 পাওয়া যাবে ধরে নেওয়া; বয়স, ইংরেজি আর সময়সীমা সব মানতে হয়', 'Assuming any qualification gives a 485; age, English and timing all apply'], ['ভুল স্ট্রিম বাছাই', 'Choosing the wrong stream']], src: [SRC.au485] },
  { id: 'au482', c: 'au', code: '482', name: ['Skills in Demand visa', 'Skills in Demand visa'], cat: 'employer', type: 'temp', sum: ['অনুমোদিত নিয়োগকর্তার স্পনসরে কাজের অস্থায়ী ভিসা। স্ট্রিম: Core Skills, Specialist Skills, Labour Agreement।', 'A temporary employer-sponsored work visa. Streams: Core Skills, Specialist Skills, Labour Agreement.'],
    f: { exp: ['মনোনীত পেশায় বা সংশ্লিষ্ট কাজে অন্তত ১ বছরের অভিজ্ঞতা', 'At least 1 year of relevant work experience'], eng: ['দরকার হলে ইংরেজি টেস্ট, ফল আবেদনের ৩ বছরের মধ্যের', 'An English test if required, taken within 3 years'], spon: ['হ্যাঁ, অনুমোদিত নিয়োগকর্তার nomination', 'Yes, an approved employer’s nomination'], job: ['হ্যাঁ; Annual Market Salary Rate দিতে হয়', 'Yes; the annual market salary rate must be paid'], dur: ['নিয়োগকর্তা যতদিন মনোনীত করে, সর্বোচ্চ ৪ বছর', 'As nominated, up to 4 years'], fee: N, work: ['শুধু মনোনীত পেশায়, মনোনয়নকারী ব্যবসার জন্য', 'Only in the nominated occupation, for the nominating business'], fam: ['পরিবার থাকতে, পড়তে ও কাজ করতে পারে', 'Family can live, study and work'], next: ['শর্ত মানলে 186 (TRT stream)', '186 (TRT stream) if eligible'] },
    mistakes: [['যেকোনো নিয়োগকর্তা স্পনসর করতে পারে ভাবা', 'Thinking any employer can sponsor']], src: [SRC.au482, SRC.au482s] },
  { id: 'au186', c: 'au', code: '186', name: ['Employer Nomination Scheme', 'Employer Nomination Scheme'], cat: 'perm', type: 'perm', sum: ['নিয়োগকর্তার মনোনয়নে স্থায়ী ভিসা। মূল স্ট্রিম: Temporary Residence Transition (TRT) আর Direct Entry।', 'A permanent visa through employer nomination. Main streams: Temporary Residence Transition (TRT) and Direct Entry.'],
    f: { age: ['সাধারণত আবেদনের সময় ৪৫-এর কম', 'Usually under 45 when you apply'], eng: ['অন্তত Competent English', 'At least Competent English'], exp: ['TRT: আবেদনের আগের ৩ বছরে অন্তত ২ বছরের স্পনসরড কাজ · Direct Entry: সাধারণত অন্তত ৩ বছরের প্রাসঙ্গিক অভিজ্ঞতা', 'TRT: at least 2 years of sponsored work in the 3 years before applying · Direct Entry: usually at least 3 years of relevant experience'], spon: ['হ্যাঁ, নিয়োগকর্তার nomination', 'Yes, employer nomination'], job: ['হ্যাঁ; AUD 250,000-এর কম আয় হলে Annual Market Salary Rate', 'Yes; the annual market salary rate if pay is under AUD 250,000'], dur: ['স্থায়ী; ভ্রমণ সুবিধা ৫ বছর', 'Permanent; travel facility 5 years'], fee: N, fam: ['পরিবার যুক্ত করা যায়', 'Family can be included'], next: ['স্থায়ী বাসিন্দা; শর্ত মানলে নাগরিকত্ব', 'Permanent resident; citizenship if eligible'] },
    tabs: { elig: [['Direct Entry-তে মনোনয়নকারী নিয়োগকর্তার জন্য অন্তত ২ বছর কাজ করার প্রত্যাশা থাকে', 'Under Direct Entry you are expected to work for the nominating employer for at least 2 years']] },
    mistakes: [['TRT-এর ২ বছর গোনার নিয়ম না বোঝা', 'Misreading how the 2-year TRT period is counted']], src: [SRC.au186t, SRC.au186d] },
  { id: 'au189', c: 'au', code: '189', name: ['Skilled Independent', 'Skilled Independent'], cat: 'skilled', type: 'perm', sum: ['Points-tested স্থায়ী ভিসা; নিয়োগকর্তা বা রাজ্যের মনোনয়ন লাগে না, আমন্ত্রণ লাগে।', 'A points-tested permanent visa; no employer or state nomination, but you need an invitation.'],
    f: { age: ['আমন্ত্রণের সময় ৪৫-এর কম', 'Under 45 when invited'], eng: ['অন্তত Competent English', 'At least Competent English'], qual: ['পেশার জন্য উপযুক্ত skills assessment; পেশা তালিকায় থাকতে হবে', 'A suitable skills assessment; an occupation on the relevant list'], spon: ['না', 'No'], job: ['না', 'No'], dur: ['স্থায়ী; ভ্রমণ সুবিধা ৫ বছর', 'Permanent; travel facility 5 years'], fee: ['প্রধান আবেদনকারীর ফি: Visa Pricing Estimator · পরিবারের দ্বিতীয় কিস্তি AUD 4,885', 'Main applicant: see the Visa Pricing Estimator · second instalment for family AUD 4,885'], fam: ['পরিবার যুক্ত করা যায়', 'Family can be included'], next: ['স্থায়ী বাসিন্দা', 'Permanent resident'] },
    tabs: { elig: [['ন্যূনতম ৬৫ পয়েন্ট; আমন্ত্রণে বেশি স্কোর চাওয়া হতে পারে', 'Minimum 65 points; an invitation may require more'], ['Expression of Interest (EOI) ভিসার আবেদন নয়', 'An Expression of Interest (EOI) is not a visa application']] },
    mistakes: [['৬৫ পয়েন্ট থাকলেই আমন্ত্রণ আসবে ভাবা', 'Expecting an invitation just for reaching 65 points']], src: [SRC.au189, SRC.au189p] },
  { id: 'au190', c: 'au', code: '190', name: ['Skilled Nominated', 'Skilled Nominated'], cat: 'skilled', type: 'perm', sum: ['রাজ্য বা টেরিটরির মনোনয়নে points-tested স্থায়ী ভিসা; মনোনয়নে ৫ পয়েন্ট যোগ হয়।', 'A points-tested permanent visa with state or territory nomination, which adds 5 points.'],
    f: { age: ['আমন্ত্রণের সময় ৪৫-এর কম', 'Under 45 when invited'], qual: ['skills assessment; পেশা তালিকায়', 'A skills assessment; an occupation on the list'], spon: ['রাজ্য বা টেরিটরির মনোনয়ন (নিয়োগকর্তা নয়)', 'State or territory nomination (not an employer)'], dur: ['স্থায়ী; ভ্রমণ সুবিধা ৫ বছর', 'Permanent; travel facility 5 years'], fee: N, fam: ['পরিবার যুক্ত করা যায়', 'Family can be included'], next: ['স্থায়ী বাসিন্দা', 'Permanent resident'] },
    tabs: { elig: [['প্রতিটা রাজ্যের নিজস্ব শর্ত, পেশার অগ্রাধিকার আর ফি থাকে; রাজ্যের অফিশিয়াল সাইট দেখো', 'Each state sets its own criteria, priorities and fees; check its official site']] },
    mistakes: [['আঞ্চলিক পড়াশোনা মানেই মনোনয়ন ভাবা', 'Assuming regional study guarantees nomination']], src: [SRC.au190, SRC.au190p] },
  { id: 'au491', c: 'au', code: '491', name: ['Skilled Work Regional (Provisional)', 'Skilled Work Regional (Provisional)'], cat: 'regional', type: 'prov', sum: ['রাজ্যের মনোনয়ন বা যোগ্য আত্মীয়ের স্পনসরে আঞ্চলিক এলাকার provisional ভিসা; ১৫ পয়েন্ট যোগ হয়।', 'A provisional regional visa through state nomination or an eligible relative, adding 15 points.'],
    f: { qual: ['skills assessment; পেশা তালিকায়; আমন্ত্রণ; points test', 'A skills assessment, a listed occupation, an invitation and the points test'], spon: ['রাজ্যের মনোনয়ন বা যোগ্য আত্মীয়', 'State nomination or an eligible relative'], dur: N, fee: N, next: ['অন্তত ৩ বছর রাখার পর শর্ত মানলে 191', '191 after holding it at least 3 years, if eligible'] },
    mistakes: [['আঞ্চলিক এলাকার বাইরে থাকা ও কাজ করা', 'Living or working outside the designated regional area']], src: [SRC.au491, SRC.au491p] },
  { id: 'au494', c: 'au', code: '494', name: ['Skilled Employer Sponsored Regional (Provisional)', 'Skilled Employer Sponsored Regional (Provisional)'], cat: 'regional', type: 'prov', sum: ['আঞ্চলিক এলাকায় নিয়োগকর্তার স্পনসরে provisional ভিসা।', 'A provisional regional visa with employer sponsorship.'],
    f: { age: ['আবেদনের সময় ৪৫-এর কম', 'Under 45 when you apply'], eng: ['অন্তত Competent English', 'At least Competent English'], qual: ['skills assessment; পেশা তালিকায়', 'A skills assessment; a listed occupation'], spon: ['হ্যাঁ, অনুমোদিত নিয়োগকর্তা', 'Yes, an approved sponsor'], dur: ['৫ বছর', '5 years'], fee: N, next: ['অন্তত ৩ বছর রাখার পর শর্ত মানলে 191', '191 after holding it at least 3 years, if eligible'] }, src: [SRC.au494] },
  { id: 'au191', c: 'au', code: '191', name: ['Permanent Residence (Skilled Regional)', 'Permanent Residence (Skilled Regional)'], cat: 'perm', type: 'perm', sum: ['491 বা 494 থেকে স্থায়ী ভিসা।', 'The permanent visa after a 491 or 494.'],
    f: { exp: ['যোগ্য ভিসা (491 বা 494) অন্তত ৩ বছর ধরে রাখা', 'Held an eligible visa (491 or 494) for at least 3 years'], qual: ['৫ আয়-বছরের মধ্যে ৩টার ATO notice of assessment; ন্যূনতম আয়ের শর্ত নেই', 'ATO notices of assessment for 3 of 5 income years; no minimum income'], dur: ['স্থায়ী; ভ্রমণ সুবিধা ৫ বছর', 'Permanent; travel facility 5 years'], fee: N, next: ['স্থায়ী বাসিন্দা', 'Permanent resident'] }, src: [SRC.au191] },
  // ---------- Canada ----------
  { id: 'caSp', c: 'ca', code: 'Study permit', name: ['Study permit', 'Study permit'], cat: 'study', type: 'temp', sum: ['DLI-তে পড়ার অনুমতি।', 'Permission to study at a DLI.'],
    f: { fee: ['CAD 150 + বায়োমেট্রিক CAD 85', 'CAD 150 + biometrics CAD 85'], work: ['সপ্তাহে ২৪ ঘণ্টা, নির্ধারিত ছুটিতে সীমা নেই', '24 hours a week; unlimited in scheduled breaks'], fam: ['স্বামী/স্ত্রী open work permit পায় যদি স্টুডেন্ট ১৬ মাস+ master’s, PhD বা নির্দিষ্ট professional degree-তে থাকে', 'A spouse gets an open work permit if the student is in a master’s of 16+ months, a PhD or certain professional degrees'], next: ['শর্ত মানলে PGWP', 'PGWP if eligible'] }, src: [SRC.caSp, SRC.caSpouse] },
  { id: 'caPgwp', c: 'ca', code: 'PGWP', name: ['Post-Graduation Work Permit', 'Post-Graduation Work Permit'], cat: 'grad', type: 'temp', sum: ['যোগ্য DLI প্রোগ্রাম শেষে open work permit।', 'An open work permit after an eligible DLI program.'],
    f: { eng: ['ডিগ্রি: CLB 7 · কলেজ: CLB 5', 'Degree: CLB 7 · college: CLB 5'], qual: ['PGWP-যোগ্য DLI-তে অন্তত ৮ মাসের প্রোগ্রাম; কলেজ প্রোগ্রামে field of study শর্ত', 'A program of at least 8 months at a PGWP-eligible DLI; field of study rules for college programs'], dur: ['৮ মাস থেকে ২ বছরের কম: প্রোগ্রামের সমান · ২ বছর বা বেশি: ৩ বছর · শর্ত মানলে ২ বছরের কম master’s-এও ৩ বছর', 'Under 2 years: same as the program · 2 years or more: 3 years · a shorter master’s can still get 3 years'], spon: ['না', 'No'], job: ['না', 'No'], next: ['কানাডার দক্ষ কাজ জমিয়ে CEC বা PNP', 'Build Canadian skilled work for CEC or PNP'] },
    mistakes: [['DLI-তে পড়লেই PGWP মিলবে ভাবা', 'Assuming any DLI program gives a PGWP']], src: [SRC.caPgwp, SRC.caPgwpLen] },
  { id: 'caCec', c: 'ca', code: 'CEC', name: ['Canadian Experience Class', 'Canadian Experience Class'], cat: 'skilled', type: 'perm', sum: ['Express Entry-র একটা প্রোগ্রাম, কানাডার দক্ষ কাজের অভিজ্ঞতার ভিত্তিতে।', 'An Express Entry program based on Canadian skilled work experience.'],
    f: { exp: ['আবেদনের আগের ৩ বছরে কানাডায় অন্তত ১ বছর (১,৫৬০ ঘণ্টা) TEER 0–3 পেশার বেতনভুক্ত কাজ', 'At least 1 year (1,560 hours) of paid TEER 0–3 work in Canada in the last 3 years'], eng: ['অনুমোদিত টেস্টে IRCC-র ন্যূনতম স্কোর, চার দক্ষতাতেই', 'IRCC minimum scores on an approved test, in all four abilities'], qual: ['শিক্ষার শর্ত নেই (পয়েন্টের জন্য কাজে লাগে)', 'No education requirement (it helps your score)'], spon: ['না', 'No'], job: ['না', 'No'], dur: ['স্থায়ী', 'Permanent'], next: ['Express Entry প্রোফাইল → আমন্ত্রণ (ITA) → PR আবেদন', 'Express Entry profile → invitation (ITA) → PR application'] },
    tabs: { elig: [['পূর্ণকালীন পড়ার সময়ের কাজ, self-employment আর অনুমতি ছাড়া কাজ গোনা হয় না', 'Work while a full-time student, self-employment and unauthorised work do not count']] },
    mistakes: [['পড়ার সময়ের পার্ট-টাইম কাজ গোনা', 'Counting part-time work done while studying']], src: [SRC.caCec] },
  { id: 'caFsw', c: 'ca', code: 'FSW', name: ['Federal Skilled Worker Program', 'Federal Skilled Worker Program'], cat: 'skilled', type: 'perm', sum: ['দক্ষ কর্মীদের জন্য Express Entry প্রোগ্রাম; যোগ্যতার জন্য ১০০-র মধ্যে অন্তত ৬৭ পয়েন্ট।', 'An Express Entry program for skilled workers; you need at least 67 out of 100 selection points.'],
    f: { eng: ['অনুমোদিত টেস্টে IRCC-র ন্যূনতম স্কোর', 'IRCC minimum scores on an approved test'], qual: ['কানাডার বাইরের শিক্ষার জন্য ECA রিপোর্ট', 'An ECA report for foreign education'], spon: ['না', 'No'], job: ['বাধ্যতামূলক নয়; থাকলে পয়েন্ট', 'Not required; it can add points'], dur: ['স্থায়ী', 'Permanent'], next: ['Express Entry → ITA → PR', 'Express Entry → ITA → PR'] }, src: [SRC.caFsw] },
  { id: 'caFst', c: 'ca', code: 'FST', name: ['Federal Skilled Trades Program', 'Federal Skilled Trades Program'], cat: 'skilled', type: 'perm', sum: ['দক্ষ ট্রেডের কর্মীদের জন্য Express Entry প্রোগ্রাম।', 'An Express Entry program for skilled trades workers.'],
    f: { exp: ['ট্রেডে বেতনভুক্ত অভিজ্ঞতা', 'Paid experience in the trade'], job: ['অন্তত ১ বছরের পূর্ণকালীন চাকরির অফার, অথবা কানাডার certificate of qualification', 'A full-time job offer of at least 1 year, or a Canadian certificate of qualification'], eng: ['অনুমোদিত টেস্টে IRCC-র ন্যূনতম স্কোর', 'IRCC minimum scores on an approved test'], dur: ['স্থায়ী', 'Permanent'], next: ['Express Entry → ITA → PR', 'Express Entry → ITA → PR'] }, src: [SRC.caFst] },
  { id: 'caPnp', c: 'ca', code: 'PNP', name: ['Provincial Nominee Program', 'Provincial Nominee Program'], cat: 'regional', type: 'perm', sum: ['প্রদেশ বা টেরিটরি নিজেদের প্রয়োজনে মনোনয়ন দেয়। Express Entry-যুক্ত মনোনয়নে CRS-এ ৬০০ পয়েন্ট যোগ হয়।', 'Provinces and territories nominate people they need. An Express Entry-linked nomination adds 600 CRS points.'],
    f: { qual: ['প্রতিটা প্রদেশের নিজস্ব স্ট্রিম ও শর্ত', 'Each province sets its own streams and criteria'], spon: ['প্রদেশের মনোনয়ন', 'Provincial nomination'], dur: ['স্থায়ী', 'Permanent'], next: ['Express Entry বা সরাসরি PR আবেদন', 'Express Entry or a direct PR application'] },
    mistakes: [['মনোনয়ন মানেই PR ভাবা; IRCC-র চূড়ান্ত সিদ্ধান্ত আলাদা', 'Treating a nomination as PR; IRCC still makes the final decision']], src: [SRC.caPnp] },
  { id: 'caAip', c: 'ca', code: 'AIP', name: ['Atlantic Immigration Program', 'Atlantic Immigration Program'], cat: 'regional', type: 'perm', sum: ['Atlantic কানাডার designated নিয়োগকর্তার চাকরির মাধ্যমে PR।', 'PR through a job with a designated employer in Atlantic Canada.'],
    f: { job: ['Atlantic প্রদেশের designated নিয়োগকর্তার চাকরির অফার', 'A job offer from a designated employer in an Atlantic province'], spon: ['প্রদেশের referral বা endorsement চিঠি', 'A referral or endorsement letter from the province'], exp: ['যোগ্য কাজের অভিজ্ঞতা, অথবা Atlantic-এর স্বীকৃত প্রতিষ্ঠান থেকে সাম্প্রতিক গ্র্যাজুয়েট', 'Qualifying work experience, or a recent graduate of a recognised Atlantic institution'], dur: ['স্থায়ী', 'Permanent'] }, src: [SRC.caAip] },
  // ---------- New Zealand ----------
  { id: 'nzFps', c: 'nz', code: 'FPSV', name: ['Fee Paying Student Visa', 'Fee Paying Student Visa'], cat: 'study', type: 'temp', sum: ['পূর্ণ ফি দিয়ে পড়ার ভিসা।', 'A visa to study as a fee-paying student.'],
    f: { fee: ['NZD 850', 'NZD 850'], proc: ['৮০% আবেদন ৫ সপ্তাহে', '80% within 5 weeks'], work: ['সপ্তাহে ২৫ ঘণ্টা; নির্ধারিত ছুটিতে পুরো সময়', '25 hours a week; full-time in scheduled holidays'], dur: ['সর্বোচ্চ ৪ বছর', 'Up to 4 years'], next: ['শর্ত মানলে Post Study Work Visa', 'Post Study Work Visa if eligible'] }, src: [SRC.nzFps] },
  { id: 'nzPsw', c: 'nz', code: 'PSWV', name: ['Post Study Work Visa', 'Post Study Work Visa'], cat: 'grad', type: 'temp', sum: ['NZ-এ যোগ্য পড়াশোনা শেষে open work visa।', 'An open work visa after eligible study in New Zealand.'],
    f: { qual: ['NZ-এ অন্তত ৩০ সপ্তাহ পূর্ণকালীন পড়া যোগ্যতা', 'An eligible qualification with at least 30 weeks of full-time study in NZ'], dur: ['যত দিন পড়েছ, সর্বোচ্চ ৩ বছর', 'As long as you studied, up to 3 years'], fee: ['NZD 1,670', 'NZD 1,670'], spon: ['না', 'No'], job: ['না', 'No'], fam: ['পার্টনার কাজের ভিসা আর সন্তান domestic student হিসেবে পড়ার ভিসার জন্য আবেদন করতে পারে', 'Partner can apply for a work visa; children can study as domestic students'], next: ['NZ-এর দক্ষ কাজ জমিয়ে SMC বা Work to Residence', 'Build NZ skilled work for SMC or work to residence'] },
    mistakes: [['level 4–7 non-degree কোর্সে যেকোনো চাকরি করা যায় ভাবা', 'Thinking level 4–7 non-degree graduates can take any job']], src: [SRC.nzPsw] },
  { id: 'nzAewv', c: 'nz', code: 'AEWV', name: ['Accredited Employer Work Visa', 'Accredited Employer Work Visa'], cat: 'employer', type: 'temp', sum: ['Accredited employer-এর চাকরির অস্থায়ী কাজের ভিসা। এটা নিজে থেকে residence-এ রূপ নেয় না।', 'A temporary work visa for a job with an accredited employer. It does not turn into residence by itself.'],
    f: { spon: ['Accredited employer', 'An accredited employer'], dur: N, fee: N, next: ['শর্ত মানলে SMC বা Green List পথ', 'SMC or Green List pathways if eligible'] },
    note: ['বিস্তারিত শর্ত Immigration NZ-এর পেজে দেখো; পেজটা আমাদের স্বয়ংক্রিয় যাচাই আটকে দিয়েছে।', 'Check details on the Immigration NZ page; it blocked our automated check.'], src: [SRC.nzAewv] },
  { id: 'nzStr', c: 'nz', code: 'Green List Tier 1', name: ['Straight to Residence Visa', 'Straight to Residence Visa'], cat: 'perm', type: 'perm', sum: ['Green List-এর Tier 1 পেশায় চাকরি বা অফার থাকলে আগে NZ-এর কাজের অভিজ্ঞতা ছাড়াই residence।', 'Residence without first needing NZ work experience, for a Tier 1 Green List job or offer.'],
    f: { exp: ['আগে NZ-এর কাজের অভিজ্ঞতা লাগে না', 'No NZ work experience needed first'], qual: ['পেশাভেদে যোগ্যতা, registration বা বেতনের শর্ত', 'Qualification, registration or pay rules by role'], dur: ['Resident Visa', 'Resident Visa'], next: ['২ বছর পর শর্ত মানলে Permanent Resident Visa', 'Permanent Resident Visa after 2 years if eligible'] }, src: [SRC.nzSkills, SRC.nzStr] },
  { id: 'nzWtr', c: 'nz', code: 'Green List Tier 2 · Care · Transport', name: ['Work to Residence', 'Work to Residence'], cat: 'employer', type: 'temp', sum: ['Tier 2 Green List, care workforce বা transport পেশায় NZ-এ কাজ করে residence।', 'Residence after working in NZ in a Tier 2 Green List, care workforce or transport role.'],
    f: { exp: ['NZ-এ কাজের অভিজ্ঞতা লাগে; care ও transport-এ সাধারণত ২ বছর', 'NZ work experience is needed; usually 2 years for care and transport'], qual: ['পেশাভেদে শর্ত', 'Rules by role'], next: ['Resident Visa', 'Resident Visa'] },
    mistakes: [['সব support worker পেশা যোগ্য ধরে নেওয়া', 'Assuming every support worker role qualifies']], src: [SRC.nzSkills, SRC.nzWtr] },
  { id: 'nzSmc', c: 'nz', code: 'SMC', name: ['Skilled Migrant Category Resident Visa', 'Skilled Migrant Category Resident Visa'], cat: 'skilled', type: 'perm', sum: ['তিন পথে residence: Points-based (৬ পয়েন্ট), Skilled Work Experience আর Trades and Technician।', 'Residence through three pathways: Points-based (6 points), Skilled Work Experience, and Trades and Technician.'],
    f: { age: ['আবেদনের সময় ৫৫ বা কম', '55 or under when you apply'], eng: ['ইংরেজি বলা ও বোঝা (শর্ত পেজে)', 'Speak and understand English (see the page)'], job: ['Accredited employer-এর পূর্ণকালীন চাকরি বা অফার', 'A full-time job or offer with an accredited employer'], exp: ['Skilled Work Experience: অন্তত ৫ বছর, তার মধ্যে ২ বছর NZ-এ · Trades: যোগ্যতার পর ৪ বছর, তার মধ্যে ১৮ মাস NZ-এ', 'Skilled Work Experience: 5+ years including 2 in NZ · Trades: 4 years after qualifying including 18 months in NZ'], fee: ['NZD 6,450 থেকে', 'From NZD 6,450'], fam: ['পার্টনার আর ২৪ বছর বা কম বয়সী সন্তান', 'Partner and dependent children aged 24 or under'], dur: ['Resident Visa, অনির্দিষ্ট', 'Resident Visa, indefinitely'], next: ['২ বছর পর শর্ত মানলে Permanent Resident Visa', 'Permanent Resident Visa after 2 years if eligible'] },
    tabs: { elig: [['প্রথমে Expression of Interest (EOI); বাছাই হলে আবেদনের আমন্ত্রণ', 'First an Expression of Interest (EOI); you are invited to apply if selected']] }, src: [SRC.nzSmc] },
  { id: 'nzPrv', c: 'nz', code: 'PRV', name: ['Permanent Resident Visa', 'Permanent Resident Visa'], cat: 'settle', type: 'perm', sum: ['Resident Visa থেকে স্থায়ী, সীমাহীন যাতায়াতের অনুমতি।', 'Permanent status with unlimited travel, after a Resident Visa.'],
    f: { exp: ['টানা অন্তত ২ বছর Resident Visa', 'A resident visa for at least 2 years in a row'], qual: ['NZ-এ থাকার অঙ্গীকারের ৫টা উপায়ের একটা, যেমন শেষ ২ বছরের প্রতিটায় অন্তত ১৮৪ দিন NZ-এ থাকা', 'One of 5 ways to show commitment, such as 184 days in NZ in each of the last 2 years'], fee: ['NZD 315 থেকে', 'From NZD 315'], proc: ['৮০% আবেদন ২ সপ্তাহে', '80% within 2 weeks'], dur: ['অনির্দিষ্ট', 'Indefinite'] }, src: [SRC.nzPrv] },
  // ---------- United Kingdom ----------
  { id: 'ukStudent', c: 'uk', code: 'Student', name: ['Student visa', 'Student visa'], cat: 'study', type: 'temp', sum: ['লাইসেন্সধারী স্পনসর প্রতিষ্ঠানে পড়ার ভিসা।', 'A visa to study with a licensed sponsor.'],
    f: { fee: ['£558', '£558'], proc: ['বাইরে থেকে সাধারণত ৩ সপ্তাহ', 'Usually 3 weeks from outside the UK'], fam: ['১ জানুয়ারি ২০২৪ বা পরে শুরু postgraduate-এ শুধু research degree', 'Only research degrees for postgraduate courses from 1 January 2024'], next: ['শর্ত মানলে Graduate visa বা Skilled Worker', 'Graduate visa or Skilled Worker if eligible'] }, src: [SRC.ukStudent] },
  { id: 'ukGrad', c: 'uk', code: 'Graduate', name: ['Graduate visa', 'Graduate visa'], cat: 'grad', type: 'temp', sum: ['UK-তে যোগ্য কোর্স শেষে কাজ বা কাজ খোঁজার অনুমতি। নিজে settlement-এর পথ নয়।', 'Permission to work or look for work after an eligible UK course. Not a settlement route itself.'],
    f: { dur: ['৩১ ডিসেম্বর ২০২৬-এর মধ্যে আবেদন: ২ বছর · ১ জানুয়ারি ২০২৭ থেকে: ১৮ মাস · PhD: ৩ বছর', 'Apply by 31 Dec 2026: 2 years · from 1 Jan 2027: 18 months · PhD: 3 years'], fee: ['£937, সাথে IHS বছরে £1,035', '£937 plus IHS £1,035 a year'], proc: ['সাধারণত ৮ সপ্তাহ', 'Usually 8 weeks'], spon: ['না', 'No'], job: ['না', 'No'], next: ['Skilled Worker-এ switch করা যায় যদি শর্ত মানো; Graduate-এর সময় Skilled Worker settlement-এ গোনা হয় না', 'You can switch to Skilled Worker if eligible; Graduate time does not count towards Skilled Worker settlement'] }, src: [SRC.ukGrad] },
  { id: 'ukSw', c: 'uk', code: 'Skilled Worker', name: ['Skilled Worker visa', 'Skilled Worker visa'], cat: 'employer', type: 'temp', sum: ['লাইসেন্সধারী নিয়োগকর্তার Certificate of Sponsorship নিয়ে কাজের ভিসা।', 'A work visa with a Certificate of Sponsorship from a licensed employer.'],
    f: { job: ['নিশ্চিত চাকরির অফার আর CoS', 'A confirmed job offer and CoS'], eng: ['ইংরেজি বলা, পড়া, লেখা ও বোঝা; সাধারণত প্রমাণ লাগে', 'Speak, read, write and understand English; usually with evidence'], qual: ['সাধারণত বছরে অন্তত £41,700 বা পেশার going rate, যেটা বেশি', 'Usually at least £41,700 a year or the going rate, whichever is higher'], spon: ['হ্যাঁ', 'Yes'], dur: ['একবারে সর্বোচ্চ ৫ বছর, তারপর বাড়ানো যায়', 'Up to 5 years at a time, then extend'], fee: N, next: ['২৭ জানুয়ারি ২০২৭ থেকে সাধারণত ১০ বছরে ILR; স্পনসর বছরে অন্তত £50,271 দিলে বা যোগ্য পাবলিক সার্ভিস পেশায় (RQF 6+) ৫ বছরে', 'From 27 January 2027 normally ILR after 10 years; 5 years if paid at least £50,271 or in an eligible public service role (RQF 6+)'] },
    tabs: { elig: [['৫ বছরের সুযোগটা একবারই; ৫ বছর পূর্ণ হওয়ার ২৮ দিনের মধ্যে আবেদন করতে হয়', 'The 5-year option is one-off; apply within 28 days of completing 5 years'], ['মে ২০২৫-এর White Paper-এর আগে আবেদন করা care worker-দের জন্য transitional ৫ বছরের পথ, বছরে অন্তত £25,000 আয়সহ', 'Care workers who applied before the May 2025 White Paper keep a transitional 5-year route, with earnings of at least £25,000']] },
    mistakes: [['Student বা Graduate-এর সময় Skilled Worker settlement-এ গোনা', 'Counting Student or Graduate time towards Skilled Worker settlement']], src: [SRC.ukSw, SRC.ukSwJob, SRC.ukHc791] },
  { id: 'ukHc', c: 'uk', code: 'Health and Care', name: ['Health and Care Worker visa', 'Health and Care Worker visa'], cat: 'employer', type: 'temp', sum: ['যোগ্য স্বাস্থ্য ও সেবা পেশায় Skilled Worker-এর একটা রূপ।', 'A form of Skilled Worker for eligible health and care roles.'],
    f: { job: ['নিশ্চিত চাকরির অফার আর CoS', 'A confirmed job offer and CoS'], qual: ['পেশাভেদে ন্যূনতম বেতন', 'A minimum salary by type of work'], spon: ['হ্যাঁ', 'Yes'], dur: ['একবারে সর্বোচ্চ ৫ বছর', 'Up to 5 years at a time'], fee: N, next: ['settlement-এর নিয়ম ২০২৭ থেকে বদলাচ্ছে; care worker-দের transitional পথ আছে', 'Settlement rules change from 2027; care workers have transitional protection'] }, src: [SRC.ukHc, SRC.ukHc791] },
  { id: 'ukGt', c: 'uk', code: 'Global Talent', name: ['Global Talent visa', 'Global Talent visa'], cat: 'talent', type: 'temp', sum: ['নির্দিষ্ট ক্ষেত্রে নেতা বা সম্ভাব্য নেতাদের জন্য; endorsement বা যোগ্য পুরস্কার লাগে।', 'For leaders or potential leaders in set fields; needs an endorsement or an eligible prize.'],
    f: { age: ['অন্তত ১৮ বছর', 'At least 18'], spon: ['না; endorsement লাগে', 'No; endorsement needed'], next: ['ILR সম্ভব ৩ বছরে (GOV.UK-এর ILR পেজ অনুযায়ী)', 'ILR possible after 3 years (per GOV.UK’s ILR page)'] }, src: [SRC.ukGt, SRC.ukIlr] },
  { id: 'ukIf', c: 'uk', code: 'Innovator Founder', name: ['Innovator Founder visa', 'Innovator Founder visa'], cat: 'talent', type: 'temp', sum: ['endorsing body অনুমোদিত নতুন ব্যবসার জন্য।', 'For a new business endorsed by an endorsing body.'],
    f: { eng: ['ইংরেজি প্রমাণ সাধারণত লাগে', 'English evidence usually needed'], spon: ['endorsing body-র অনুমোদন', 'Endorsement by an approved body'], dur: ['৩ বছর; আরও ৩ বছর করে বাড়ানো যায়', '3 years; extendable by 3 years'], next: ['৩ বছর পর settlement-এর আবেদন সম্ভব', 'Settlement possible after 3 years'] }, src: [SRC.ukIf] },
  { id: 'ukSu', c: 'uk', code: 'Scale-up', name: ['Scale-up Worker visa', 'Scale-up Worker visa'], cat: 'employer', type: 'temp', sum: ['যোগ্য scale-up কোম্পানির চাকরিতে।', 'For a job with an eligible scale-up company.'],
    f: { job: ['CoS আর ন্যূনতম বেতন', 'A CoS and a minimum salary'], spon: ['হ্যাঁ, যোগ্য scale-up নিয়োগকর্তা', 'Yes, an eligible scale-up employer'], dur: ['২ বছর; তারপর ৩ বছর করে বাড়ানো', '2 years; then extend by 3 years'], next: ['৫ বছর পর ILR সম্ভব', 'ILR possible after 5 years'] }, src: [SRC.ukSu] },
  { id: 'ukLr', c: 'uk', code: 'Long residence', name: ['Long residence (ILR)', 'Long residence (ILR)'], cat: 'settle', type: 'perm', sum: ['বৈধভাবে টানা ১০ বছর UK-তে থাকলে ILR।', 'ILR after 10 continuous years of lawful residence.'],
    f: { exp: ['টানা ১০ বছর বৈধ বসবাস', '10 continuous years of lawful residence'], fee: N, dur: ['অনির্দিষ্ট', 'Indefinite'] }, src: [SRC.ukLr] }
];

// Pathways: steps reference visa ids. opt marks an optional stage.
const paths = {
  au: [
    { id: 'p189', name: ['500 → 485 → 189', '500 → 485 → 189'], steps: [['au500'], ['au485', 1], ['au189']] },
    { id: 'p190', name: ['500 → 485 → 190', '500 → 485 → 190'], steps: [['au500'], ['au485', 1], ['au190']] },
    { id: 'p491', name: ['500 → 485 → 491 → 191', '500 → 485 → 491 → 191'], steps: [['au500'], ['au485', 1], ['au491'], ['au191']] },
    { id: 'p186', name: ['500 → 485 → 482 → 186', '500 → 485 → 482 → 186'], steps: [['au500'], ['au485', 1], ['au482'], ['au186']] },
    { id: 'p494', name: ['494 → 191', '494 → 191'], steps: [['au494'], ['au191']] }
  ],
  ca: [
    { id: 'pcec', name: ['Study permit → PGWP → কাজ → CEC', 'Study permit → PGWP → work → CEC'], steps: [['caSp'], ['caPgwp'], ['caCec']] },
    { id: 'ppnp', name: ['Study permit → PGWP → PNP', 'Study permit → PGWP → PNP'], steps: [['caSp'], ['caPgwp'], ['caPnp']] },
    { id: 'pfsw', name: ['দক্ষ অভিজ্ঞতা → FSW', 'Skilled experience → FSW'], steps: [['caFsw']] },
    { id: 'paip', name: ['চাকরি → Atlantic', 'Job → Atlantic'], steps: [['caAip']] }
  ],
  nz: [
    { id: 'pstr', name: ['Student → Tier 1 চাকরি → Straight to Residence → PRV', 'Student → Tier 1 job → Straight to Residence → PRV'], steps: [['nzFps'], ['nzPsw', 1], ['nzStr'], ['nzPrv']] },
    { id: 'pwtr', name: ['Student → PSWV → Work to Residence → PRV', 'Student → PSWV → Work to Residence → PRV'], steps: [['nzFps'], ['nzPsw'], ['nzWtr'], ['nzPrv']] },
    { id: 'psmc', name: ['Student → PSWV → SMC → PRV', 'Student → PSWV → SMC → PRV'], steps: [['nzFps'], ['nzPsw', 1], ['nzSmc'], ['nzPrv']] }
  ],
  uk: [
    { id: 'psw', name: ['Student → Graduate → Skilled Worker → ILR', 'Student → Graduate → Skilled Worker → ILR'], steps: [['ukStudent'], ['ukGrad', 1], ['ukSw']] },
    { id: 'phc', name: ['Student → Health and Care → ILR', 'Student → Health and Care → ILR'], steps: [['ukStudent'], ['ukHc']] },
    { id: 'pgt', name: ['Global Talent → ILR', 'Global Talent → ILR'], steps: [['ukGt']] },
    { id: 'pif', name: ['Innovator Founder → ILR', 'Innovator Founder → ILR'], steps: [['ukIf']] },
    { id: 'plr', name: ['বৈধ বসবাস → Long residence', 'Lawful residence → Long residence'], steps: [['ukLr']] }
  ]
};

// Australian points test (189/190/491 tables, Home Affairs, page dated 4 Nov 2026).
const auPoints = {
  age: [['18–24', 25], ['25–32', 30], ['33–39', 25], ['40–44', 15], ['45+', 0]],
  eng: [['Competent', 0], ['Proficient', 10], ['Superior', 20]],
  over: [['<3', 0], ['3–4', 5], ['5–7', 10], ['8+', 15]],
  aus: [['<1', 0], ['1–2', 5], ['3–4', 10], ['5–7', 15], ['8+', 20]],
  edu: [['none', 0], ['skill', 10], ['dip', 10], ['bach', 15], ['phd', 20]],
  partner: [['single', 10], ['skilled', 10], ['english', 5], ['none', 0]],
  nom: [['none', 0], ['190', 5], ['491', 15]],
  min: 65
};

// Canadian CRS (IRCC CRS criteria page, dated 3 Nov 2026). [with spouse, without spouse]
const crs = {
  age: { 17: [0, 0], 18: [90, 99], 19: [95, 105], 20: [100, 110], 30: [95, 105], 31: [90, 99], 32: [85, 94], 33: [80, 88], 34: [75, 83], 35: [70, 77], 36: [65, 72], 37: [60, 66], 38: [55, 61], 39: [50, 55], 40: [45, 50], 41: [35, 39], 42: [25, 28], 43: [15, 17], 44: [5, 6], 45: [0, 0] },
  edu: [['none', 0, 0], ['sec', 28, 30], ['one', 84, 90], ['two', 91, 98], ['bach', 112, 120], ['twoplus', 119, 128], ['mast', 126, 135], ['phd', 140, 150]],
  l1: { 3: [0, 0], 4: [6, 6], 5: [6, 6], 6: [8, 9], 7: [16, 17], 8: [22, 23], 9: [29, 31], 10: [32, 34] },
  l2: { 4: 0, 5: 1, 6: 1, 7: 3, 8: 3, 9: 6 },
  cwe: [[0, 0, 0], [1, 35, 40], [2, 46, 53], [3, 56, 64], [4, 63, 72], [5, 70, 80]],
  hw: [['none', 0], ['1.3', 20], ['1.5', 40], ['2', 70]],
  offer: [['none', 0], ['1.3', 50], ['1.5', 70], ['2', 100]],
  sEdu: [['none', 0], ['sec', 2], ['one', 6], ['two', 7], ['bach', 8], ['twoplus', 9], ['mast', 10], ['phd', 10]],
  sLang: { 4: 0, 5: 1, 6: 1, 7: 3, 8: 3, 9: 5 },
  sCwe: [0, 5, 7, 8, 9, 10]
};

// New Zealand SMC points-based pathway (Immigration NZ SMC page).
const nzPoints = {
  qualNz: [['none', 0], ['bach', 5], ['hons', 5], ['mastPart', 5], ['mastFt', 6], ['phd', 6]],
  qualIntl: [['none', 0], ['bach', 4], ['hons', 4], ['mast', 5], ['phd', 6]],
  reg: [['none', 0], ['2', 3], ['4', 4], ['5', 5], ['6', 6]],
  inc: [['none', 0], ['1.5', 3], ['2', 4], ['3', 6]],
  work: [['0', 0], ['1', 1], ['1.5', 2], ['2', 3]],
  wage: 105
};

const draws = [["461", "2026-12-17", "Researchers with Canadian Work Experience, 2026-Version 2", "500", "518"], ["460", "2026-12-16", "French-Language proficiency 2026-Version 2", "3,000", "424"], ["459", "2026-12-14", "Skilled Military Recruits, 2026-Version 1", "2", "367"], ["458", "2026-12-09", "Canadian Experience Class", "6,000", "550"], ["457", "2026-12-07", "Provincial Nominee Program", "717", "688"], ["456", "2026-11-26", "STEM occupations, 2026-Version 3", "600", "547"], ["455", "2026-11-25", "French-Language proficiency 2026-Version 2", "6,000", "401"], ["454", "2026-11-23", "Provincial Nominee Program", "1,999", "673"], ["453", "2026-10-28", "Transport Occupations, 2026-Version 2", "150", "477"], ["452", "2026-10-27", "French-Language proficiency 2026-Version 2", "5,000", "407"], ["451", "2026-10-26", "Provincial Nominee Program", "792", "761"], ["450", "2026-10-16", "French-Language proficiency 2026-Version 2", "5,000", "435"], ["449", "2026-10-15", "Canadian Experience Class", "2,500", "519"], ["448", "2026-10-13", "Provincial Nominee Program", "752", "772"], ["447", "2026-10-01", "Trades Occupations, 2026-Version 3", "3,500", "476"], ["446", "2026-09-29", "Canadian Experience Class", "2,000", "518"], ["445", "2026-09-28", "Provincial Nominee Program", "733", "725"], ["444", "2026-09-16", "Senior managers with Canadian Work Experience, 2026-Version 1", "250", "389"], ["443", "2026-09-15", "Canadian Experience Class", "2,000", "519"], ["442", "2026-09-14", "Provincial Nominee Program", "576", "734"]];

// Policy updates. status: effective | future (made, not yet in force) | proposal
const policy = [
  { c: 'uk', status: 'future', title: ['Skilled Worker settlement সাধারণত ১০ বছরে', 'Skilled Worker settlement normally after 10 years'], pub: '2026-12-10', eff: '2027-01-27', prev: ['সাধারণত ৫ বছরে ILR', 'ILR normally after 5 years'], now: ['সাধারণত ১০ বছর; স্পনসর বছরে অন্তত £50,271 দিলে বা যোগ্য পাবলিক সার্ভিস পেশায় (RQF 6+) একবারের সুযোগে ৫ বছর; কিছু care worker-এর transitional ৫ বছর', 'Normally 10 years; a one-off 5-year option if paid at least £50,271 or in an eligible public service role (RQF 6+); transitional 5 years for some care workers'], who: ['Skilled Worker আর ভবিষ্যৎ Skilled Worker', 'Current and future Skilled Workers'], src: SRC.ukHc791 },
  { c: 'uk', status: 'proposal', title: ['Earned Settlement কাঠামো, ধাপে ধাপে', 'Earned Settlement framework, phased in'], pub: '2026-11-02', eff: null, prev: ['বেশিরভাগ পথে ৫ বছরে ILR', 'ILR after 5 years on most routes'], now: ['স্ট্যান্ডার্ড settlement সময় ৫ থেকে ১০ বছর; ২০২৭ থেকে ধাপে ধাপে নিয়ম পরিবর্তন। প্রথম ধাপ ছাড়া বাকিগুলো এখনো আইন হয়নি', 'Standard qualifying period rising from 5 to 10 years, phased in from 2027. Beyond the first phase, changes are not yet law'], who: ['UK-এর বেশিরভাগ অভিবাসী', 'Most migrants in the UK'], src: SRC.ukEs },
  { c: 'uk', status: 'future', title: ['Graduate visa ১৮ মাস', 'Graduate visa cut to 18 months'], pub: null, eff: '2027-01-01', prev: ['২ বছর', '2 years'], now: ['১ জানুয়ারি ২০২৭ বা পরে আবেদনে ১৮ মাস; PhD ৩ বছর অপরিবর্তিত', '18 months for applications from 1 January 2027; PhD stays 3 years'], who: ['UK-এর গ্র্যাজুয়েট', 'UK graduates'], src: SRC.ukGrad },
  { c: 'ca', status: 'effective', title: ['Express Entry: high-wage পয়েন্ট আর job offer-এ LMIA লাগবে না', 'Express Entry: high-wage points and no LMIA for job offers'], pub: '2026-10', eff: '2026-11-03', prev: ['job offer পয়েন্টে LMIA বা ছাড়ের শর্ত', 'LMIA or exemption needed for job offer points'], now: ['কানাডার কাজের দৈর্ঘ্যের পয়েন্ট আর high-wage পেশার পয়েন্ট (সর্বোচ্চ ৭০); high-wage job offer ৫০–১০০ পয়েন্ট', 'Canadian work-length points plus high-wage points (up to 70); high-wage job offers 50–100 points'], who: ['Express Entry প্রার্থী', 'Express Entry candidates'], src: SRC.caCrs },
  { c: 'ca', status: 'effective', title: ['Study permit-এর টাকার প্রমাণ বাড়ল', 'Study permit funds requirement raised'], pub: '2026-08-28', eff: '2026-09-01', prev: ['CAD 22,895', 'CAD 22,895'], now: ['প্রথম বছরে CAD 23,448 (একজন, Quebec বাদে)', 'CAD 23,448 for the first year (one person, outside Quebec)'], who: ['নতুন study permit আবেদনকারী', 'New study permit applicants'], src: SRC.caFunds },
  { c: 'au', status: 'effective', title: ['Student visa-তে পরিবার যুক্ত করার নিয়ম কড়া', 'Most students can no longer include family'], pub: null, eff: '2026-10-02', prev: ['স্টুডেন্টরা সাধারণত পরিবার যুক্ত করতে পারত', 'Students could generally include family'], now: ['PhD-সহ কিছু ব্যতিক্রম ছাড়া পরিবার যুক্ত বা পরে আনা যায় না; বেশিরভাগ আবেদন Australia-র বাইরে থেকে', 'No family except PhD and some exemptions; most applications must be made outside Australia'], who: ['নতুন Student visa আবেদনকারী', 'New Student visa applicants'], src: SRC.au500 }
];

const myths = [
  [['বিদেশে পড়লেই PR', 'Studying abroad guarantees PR'], ['কোনো কোর্সই PR নিশ্চিত করে না। PR আলাদা ভিসা, নিজস্ব শর্ত আর বাছাই আছে।', 'No course guarantees PR. PR is a separate visa with its own rules and selection.']],
  [['সব কোর্সে পাসের পর কাজের ভিসা', 'Every course gives graduate work rights'], ['485, PGWP, PSWV, Graduate visa সবগুলোর যোগ্যতা, মেয়াদ আর সময়সীমার শর্ত আছে।', '485, PGWP, PSWV and the Graduate visa all have eligibility, length and timing rules.']],
  [['আঞ্চলিক পড়া মানেই মনোনয়ন', 'Regional study guarantees nomination'], ['আঞ্চলিক পড়ায় Australia-য় ৫ পয়েন্ট মিলতে পারে, কিন্তু মনোনয়ন রাজ্য নিজের শর্তে দেয়।', 'Regional study can add 5 points in Australia, but states nominate on their own criteria.']],
  [['ন্যূনতম পয়েন্ট মানেই আমন্ত্রণ', 'Minimum points guarantee an invitation'], ['৬৫ পয়েন্ট (Australia) বা ৬৭ (FSW) যোগ্যতার ন্যূনতম; আমন্ত্রণ নির্ভর করে প্রতিযোগিতা আর সরকারের সিদ্ধান্তে।', '65 points (Australia) or 67 (FSW) are minimums; invitations depend on competition and government choices.']],
  [['যেকোনো নিয়োগকর্তা স্পনসর করতে পারে', 'Any employer can sponsor'], ['শুধু অনুমোদিত, লাইসেন্সধারী বা accredited নিয়োগকর্তা।', 'Only approved, licensed or accredited employers can.']],
  [['শর্টেজ পেশা মানেই চাকরি', 'Shortage occupations guarantee jobs'], ['তালিকায় থাকা পেশাতেও চাকরি পেতে প্রতিযোগিতা আর registration লাগতে পারে।', 'Listed occupations can still be competitive and may need registration.']],
  [['কাজের ভিসা নিজে থেকেই PR হয়', 'A work visa becomes PR automatically'], ['PR-এর জন্য আলাদা আবেদন আর শর্ত লাগে; যেমন NZ-এর AEWV নিজে residence হয় না।', 'PR needs a separate application; NZ’s AEWV, for example, does not become residence by itself.']],
  [['Residence আর নাগরিকত্ব একই', 'Residence and citizenship are the same'], ['না। PR বা ILR-এর পরে নাগরিকত্বের আলাদা শর্ত আছে; NZ-এ Resident আর Permanent Resident-ও আলাদা।', 'No. Citizenship has its own rules after PR or ILR; in NZ, Resident and Permanent Resident also differ.']],
  [['পাস করা পর্যন্ত নিয়ম একই থাকবে', 'Rules will not change before I graduate'], ['২০২৬-এই চার দেশে বড় পরিবর্তন এসেছে, যেমন UK-তে settlement ১০ বছর আর Graduate visa ১৮ মাস।', 'All four countries changed rules in 2026, such as the UK’s 10-year settlement and 18-month Graduate visa.']]
];

// Career cards: general guidance with regulator names; check each authority’s site for current rules.
const careers = [
  { k: 'nurse', n: ['নার্সিং', 'Nursing'], q: ['Bachelor of Nursing বা সমমান', 'Bachelor of Nursing or equivalent'], reg: { au: 'AHPRA (Nursing and Midwifery Board) · ANMAC', ca: 'Provincial nursing regulators · NNAS', nz: 'Nursing Council of New Zealand', uk: 'Nursing and Midwifery Council (NMC)' }, p: ['employer', 'skilled'] },
  { k: 'it', n: ['আইটি ও সফটওয়্যার', 'IT and software'], q: ['কম্পিউটার সায়েন্স, আইটি বা সফটওয়্যার ইঞ্জিনিয়ারিং ডিগ্রি', 'A computing, IT or software engineering degree'], reg: { au: 'Australian Computer Society (ACS) skills assessment', ca: 'No general licence (engineer title is regulated)', nz: 'No general registration', uk: 'No general registration' }, p: ['skilled', 'employer'] },
  { k: 'eng', n: ['ইঞ্জিনিয়ারিং', 'Engineering'], q: ['স্বীকৃত ইঞ্জিনিয়ারিং ডিগ্রি', 'An accredited engineering degree'], reg: { au: 'Engineers Australia', ca: 'Provincial engineering regulators', nz: 'Engineering New Zealand', uk: 'Engineering Council (chartership optional)' }, p: ['skilled', 'employer'] },
  { k: 'teach', n: ['শিক্ষকতা', 'Teaching'], q: ['শিক্ষকতার স্বীকৃত যোগ্যতা', 'A recognised teaching qualification'], reg: { au: 'AITSL assessment · state teacher registration', ca: 'Provincial teacher certification', nz: 'Teaching Council of Aotearoa New Zealand', uk: 'Qualified Teacher Status (QTS)' }, p: ['employer', 'skilled'] },
  { k: 'sw', n: ['সোশ্যাল ওয়ার্ক', 'Social work'], q: ['স্বীকৃত সোশ্যাল ওয়ার্ক ডিগ্রি', 'An accredited social work degree'], reg: { au: 'Australian Association of Social Workers (AASW)', ca: 'Provincial social work regulators', nz: 'Social Workers Registration Board', uk: 'Social Work England (England)' }, p: ['skilled', 'employer'] },
  { k: 'acc', n: ['অ্যাকাউন্টিং', 'Accounting'], q: ['অ্যাকাউন্টিং ডিগ্রি; পেশাদার সদস্যপদ', 'An accounting degree; professional membership'], reg: { au: 'CPA Australia · CA ANZ · IPA', ca: 'CPA Canada', nz: 'CA ANZ', uk: 'ACCA · ICAEW' }, p: ['skilled', 'employer'] },
  { k: 'care', n: ['এজড ও ডিজঅ্যাবিলিটি কেয়ার', 'Aged and disability care'], q: ['Certificate III/IV বা সমমান', 'Certificate III/IV or equivalent'], reg: { au: 'No general registration for support workers', ca: 'Provincial rules vary', nz: 'Care workforce work to residence (eligible roles only)', uk: 'Health and Care Worker rules apply; check current restrictions' }, p: ['employer'] },
  { k: 'cook', n: ['কমার্শিয়াল কুকারি', 'Commercial cookery'], q: ['Certificate IV/Diploma বা ট্রেড যোগ্যতা', 'Certificate IV/diploma or a trade qualification'], reg: { au: 'Trades Recognition Australia (TRA) or the listed assessor', ca: 'Provincial trade certification (Red Seal where offered)', nz: 'Check the trades and technician list', uk: 'No general registration' }, p: ['employer', 'skilled'] },
  { k: 'elec', n: ['ইলেকট্রিক্যাল ও প্লাম্বিং ট্রেড', 'Electrical and plumbing trades'], q: ['অ্যাপ্রেন্টিসশিপ বা ট্রেড যোগ্যতা', 'An apprenticeship or trade qualification'], reg: { au: 'TRA skills assessment · state licensing', ca: 'Provincial apprenticeship authorities · Red Seal', nz: 'Electrical Workers Registration Board · Plumbers, Gasfitters and Drainlayers Board', uk: 'Competent person schemes vary by trade' }, p: ['skilled', 'employer'] },
  { k: 'ece', n: ['আর্লি চাইল্ডহুড এডুকেশন', 'Early childhood education'], q: ['ডিপ্লোমা বা ডিগ্রি', 'A diploma or degree'], reg: { au: 'ACECQA-approved qualification; state teacher registration for teachers', ca: 'Provincial ECE registration', nz: 'Teaching Council (for registered ECE teachers)', uk: 'Check Early Years qualification rules' }, p: ['employer', 'skilled'] }
];

const compare = [
  [['পাসের পর কাজের ভিসা', 'Graduate work route'], ['485: ২–৩ বছর', '485: 2–3 years'], ['PGWP: সর্বোচ্চ ৩ বছর', 'PGWP: up to 3 years'], ['PSWV: সর্বোচ্চ ৩ বছর', 'PSWV: up to 3 years'], ['Graduate: ২ বছর, ২০২৭ থেকে ১৮ মাস', 'Graduate: 2 years, 18 months from 2027']],
  [['পয়েন্টভিত্তিক পথ', 'Points-based routes'], ['189/190/491, ন্যূনতম ৬৫', '189/190/491, minimum 65'], ['Express Entry CRS; FSW-এ ৬৭/১০০', 'Express Entry CRS; FSW 67/100'], ['SMC Points-based, ৬ পয়েন্ট', 'SMC Points-based, 6 points'], ['Skilled Worker পয়েন্টভিত্তিক নয়, স্পনসরভিত্তিক', 'Skilled Worker is sponsorship-based, not points-based']],
  [['নিয়োগকর্তার স্পনসর', 'Employer sponsorship'], ['482 → 186', '482 → 186'], ['job offer-এ CRS পয়েন্ট; FST-এ লাগতে পারে', 'Job offers add CRS points; FST may need one'], ['AEWV; SMC-তে accredited employer', 'AEWV; SMC needs an accredited employer'], ['Skilled Worker, Health and Care (CoS)', 'Skilled Worker, Health and Care (CoS)']],
  [['আঞ্চলিক পথ', 'Regional routes'], ['491/494 → 191', '491/494 → 191'], ['PNP, Atlantic Immigration Program', 'PNP, Atlantic Immigration Program'], ['—', '—'], ['—', '—']],
  [['সরাসরি স্থায়ী বসবাস', 'Direct skilled residence'], ['189, 190', '189, 190'], ['Express Entry (FSW, CEC, FST)', 'Express Entry (FSW, CEC, FST)'], ['Green List Tier 1 (Straight to Residence)', 'Green List Tier 1 (Straight to Residence)'], ['নেই; ILR-এর আগে নির্দিষ্ট সময়', 'None; a qualifying period before ILR']],
  [['কাজের ন্যূনতম সময় (উদাহরণ)', 'Qualifying work (examples)'], ['191: 491/494-এ ৩ বছর · 186 TRT: ৩ বছরে ২ বছর', '191: 3 years on 491/494 · 186 TRT: 2 of 3 years'], ['CEC: কানাডায় ১ বছর', 'CEC: 1 year in Canada'], ['Work to Residence: সাধারণত ২ বছর · SMC SWE: NZ-এ ২ বছর', 'Work to residence: usually 2 years · SMC SWE: 2 years in NZ'], ['Skilled Worker: ৫ বা ১০ বছর (২৭ জানুয়ারি ২০২৭ থেকে)', 'Skilled Worker: 5 or 10 years (from 27 Jan 2027)']],
  [['স্থায়ী বসবাসের নাম', 'Settlement term'], ['PR', 'PR'], ['PR', 'PR'], ['Resident → Permanent Resident', 'Resident → Permanent Resident'], ['ILR', 'ILR']]
];

// Settlement timeline templates. yrs: [min, max] or a number; kind: study | law | wait | proc
const timelines = {
  au: [
    { id: 't189', name: ['189 (independent)', '189 (independent)'], stages: [['study'], ['grad', 'au485', 1], ['assess', null, 0, ['skills assessment', 'Skills assessment']], ['wait', null, 0, ['EOI ও আমন্ত্রণ (সময় অনির্দিষ্ট)', 'EOI and invitation (no set time)']], ['proc', 'au189']] },
    { id: 't491', name: ['491 → 191', '491 → 191'], stages: [['study'], ['grad', 'au485', 1], ['wait', null, 0, ['রাজ্যের মনোনয়ন ও আমন্ত্রণ', 'State nomination and invitation']], ['law', 'au491', 0, ['491-এ অন্তত ৩ বছর', 'At least 3 years on the 491'], 3], ['proc', 'au191']] },
    { id: 't186', name: ['482 → 186 (TRT)', '482 → 186 (TRT)'], stages: [['study'], ['grad', 'au485', 1], ['wait', null, 0, ['স্পনসর নিয়োগকর্তার চাকরি খোঁজা', 'Find a sponsoring employer']], ['law', 'au482', 0, ['৩ বছরে অন্তত ২ বছর স্পনসরড কাজ', 'At least 2 of 3 years sponsored work'], 2], ['proc', 'au186']] }
  ],
  ca: [
    { id: 'tcec', name: ['PGWP → CEC', 'PGWP → CEC'], stages: [['study'], ['grad', 'caPgwp'], ['law', 'caCec', 0, ['কানাডায় অন্তত ১ বছর দক্ষ কাজ (PGWP-এর মধ্যেই)', 'At least 1 year of skilled work in Canada (within the PGWP)'], 1], ['wait', null, 0, ['Express Entry প্রোফাইল ও ITA (সময় অনির্দিষ্ট)', 'Express Entry profile and ITA (no set time)']], ['proc', 'caCec']] },
    { id: 'tpnp', name: ['PGWP → PNP', 'PGWP → PNP'], stages: [['study'], ['grad', 'caPgwp'], ['wait', null, 0, ['প্রদেশের মনোনয়ন (প্রদেশের নিয়মে)', 'Provincial nomination (province rules)']], ['proc', 'caPnp']] }
  ],
  nz: [
    { id: 'tsmc', name: ['PSWV → SMC → PRV', 'PSWV → SMC → PRV'], stages: [['study'], ['grad', 'nzPsw'], ['law', 'nzSmc', 0, ['প্রয়োজনে NZ-এ দক্ষ কাজ (পথভেদে ১–২ বছর)', 'NZ skilled work if needed (1–2 years by pathway)'], 2], ['wait', null, 0, ['EOI ও আমন্ত্রণ', 'EOI and invitation']], ['proc', 'nzSmc'], ['law', 'nzPrv', 0, ['Resident Visa-তে ২ বছর', '2 years on a Resident Visa'], 2]] },
    { id: 'twtr', name: ['PSWV → Work to Residence → PRV', 'PSWV → Work to Residence → PRV'], stages: [['study'], ['grad', 'nzPsw'], ['law', 'nzWtr', 0, ['যোগ্য পেশায় সাধারণত ২ বছর কাজ', 'Usually 2 years in an eligible role'], 2], ['proc', 'nzWtr'], ['law', 'nzPrv', 0, ['Resident Visa-তে ২ বছর', '2 years on a Resident Visa'], 2]] }
  ],
  uk: [
    { id: 'tsw10', name: ['Skilled Worker (১০ বছর)', 'Skilled Worker (10 years)'], stages: [['study'], ['grad', 'ukGrad', 1], ['law', 'ukSw', 0, ['Skilled Worker হিসেবে সাধারণত ১০ বছর', 'Normally 10 years as a Skilled Worker'], 10], ['proc', 'ukSw']] },
    { id: 'tsw5', name: ['Skilled Worker (৫ বছর, £50,271+)', 'Skilled Worker (5 years, £50,271+)'], stages: [['study'], ['grad', 'ukGrad', 1], ['law', 'ukSw', 0, ['বছরে অন্তত £50,271 বেতনে ৫ বছর', '5 years paid at least £50,271'], 5], ['proc', 'ukSw']] }
  ]
};

return { SRC, ASOF: ['২১ ডিসেম্বর ২০২৬', '21 December 2026'], countries, visas, paths, auPoints, crs, nzPoints, draws, policy, myths, careers, compare, timelines };
})();

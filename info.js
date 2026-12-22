// Student information checked against official government pages on 21 December 2026.
// Pairs are [Bangla, English]. A third value: 'var' = varies by institution or province (see the linked official or institution pages), 'est' = indicative estimate where no single official figure exists.
(() => {
const L = {
  au500: ['Home Affairs – Student visa 500', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
  au485: ['Home Affairs – Temporary Graduate 485', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work'],
  ukIhsPay: ['GOV.UK – Immigration health surcharge: how much you pay (£776 a year for students)', 'https://www.gov.uk/healthcare-immigration-application/how-much-pay'],
  caFees: ['IRCC – Fee list (study permit CAD 150, biometrics CAD 85)', 'https://ircc.canada.ca/english/information/fees/fees.asp'],
  ukRules: ['GOV.UK – Immigration Rules, Appendix Student (ST26.1 work conditions)', 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-student'],
  caFin: ['IRCC – Proof of financial support', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html'],
  caPal: ['IRCC – PAL/TAL', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/provincial-attestation-letter.html'],
  caWork: ['IRCC – Work off campus', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html'],
  caPgwp: ['IRCC – PGWP eligibility', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html'],
  caPgwpLen: ['IRCC – About the PGWP', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html'],
  caSpouse: ['IRCC – Spouse open work permit', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/help-your-spouse-common-law-partner-work-canada.html'],
  nzFps: ['Immigration NZ – Fee Paying Student Visa', 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/'],
  nzFunds: ['Immigration NZ – Student fund requirements', 'https://immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/student-fund-requirements/'],
  nzPsw: ['Immigration NZ – Post Study Work Visa', 'https://www.immigration.govt.nz/visas/post-study-work-visa/'],
  nzPos: ['Immigration NZ – Partner of a Student Work Visa', 'https://www.immigration.govt.nz/visas/partner-of-a-student-work-visa/'],
  ukMain: ['GOV.UK – Student visa', 'https://www.gov.uk/student-visa'],
  ukMoney: ['GOV.UK – Money you need', 'https://www.gov.uk/student-visa/money'],
  ukEng: ['GOV.UK – Knowledge of English', 'https://www.gov.uk/student-visa/knowledge-of-english'],
  ukFam: ['GOV.UK – Partner and children', 'https://www.gov.uk/student-visa/family-members'],
  ukGrad: ['GOV.UK – Graduate visa', 'https://www.gov.uk/graduate-visa'],
  ukTb: ['GOV.UK – TB test countries', 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk'],
  ukIhs: ['GOV.UK – Health surcharge', 'https://www.gov.uk/healthcare-immigration-application/how-much-pay']
};
const P = true;
const V = 'var', EST = 'est'; // 'var' = varies by institution, 'est' = indicative estimate (no single official figure)

window.NSA.asof = ['২১ ডিসেম্বর ২০২৬', '21 December 2026'];

window.NSA.info = {
  au: {
    ad: {
      lead: ['ভিসার জন্য IELTS 6.0 বা PTE 47 লাগে; বিশ্ববিদ্যালয়ের চাহিদা সাধারণত এর চেয়ে বেশি।', 'The visa needs IELTS 6.0 or PTE 47; universities usually ask for more.'],
      facts: [
        [['ভিসার ইংরেজি (সরাসরি কোর্স)', 'Visa English (direct entry)'], ['IELTS 6.0 · PTE 47 · TOEFL iBT 67', 'IELTS 6.0 · PTE 47 · TOEFL iBT 67']],
        [['সাথে ১০ সপ্তাহ ELICOS', 'With 10 weeks of ELICOS'], ['IELTS 5.5 · PTE 39', 'IELTS 5.5 · PTE 39']],
        [['সাথে ২০ সপ্তাহ ELICOS', 'With 20 weeks of ELICOS'], ['IELTS 5.0 · PTE 31', 'IELTS 5.0 · PTE 31']],
        [['প্রধান intake', 'Main intakes'], ['ফেব্রুয়ারি · জুলাই (কিছু কোর্সে নভেম্বর)', 'February · July (some courses November)'], V],
        [['স্টাডি গ্যাপ', 'Study gap'], ['নির্দিষ্ট সীমা নেই; Genuine Student উত্তরে ব্যাখ্যা করতে হয়', 'No fixed limit; explain it in the Genuine Student answers']]
      ],
      list: [
        ['স্কোরগুলো ৭ আগস্ট ২০২৫ বা তার পরের টেস্টের জন্য।', 'Scores apply to tests taken on or after 7 August 2025.'],
        ['২১ জানুয়ারি ২০২৬ থেকে TOEFL-এ "Taking TOEFL for Australia" বেছে নিতে হয়।', 'From 21 January 2026, choose "Taking TOEFL for Australia" when registering for TOEFL.']
      ],
      links: [L.au500]
    },
    vi: {
      lead: ['Student visa (subclass 500)-এর ফি AUD 2,500 থেকে; ২ অক্টোবর ২০২৬ থেকে বেশিরভাগ আবেদন Australia-র বাইরে থেকে করতে হয়।', 'The Student visa (subclass 500) costs from AUD 2,500; since 2 October 2026 most applications must be made outside Australia.'],
      facts: [
        [['আবেদন ফি', 'Application fee'], ['AUD 2,500 থেকে', 'From AUD 2,500']],
        [['জীবনযাত্রার টাকা', 'Living costs to show'], ['বছরে AUD 29,710', 'AUD 29,710 a year']],
        [['যাতায়াতের টাকা', 'Travel funds'], ['AUD 2,000 (বাংলাদেশ থেকে)', 'AUD 2,000 (from Bangladesh)']],
        [['বিকল্প: পরিবারের আয়', 'Or: family income'], ['বছরে অন্তত AUD 87,856 (tax assessment দিয়ে)', 'At least AUD 87,856 a year (tax assessment)']],
        [['স্বাস্থ্য বিমা', 'Health cover'], ['OSHC বাধ্যতামূলক, পৌঁছানোর দিন থেকে', 'OSHC is required from the day you arrive']],
        [['বিশেষ কাগজ', 'Key documents'], ['CoE · Genuine Student উত্তর (প্রতিটা ১৫০ শব্দ)', 'CoE · Genuine Student answers (150 words each)']]
      ],
      list: [
        ['প্রসেসিং সময় Home Affairs-এর টুলে দেখায় আর নিয়মিত বদলায়।', 'Processing times are shown in the Home Affairs tool and change often.'],
        ['OSHC-এর তথ্য না দিলে আবেদন refuse হয়।', 'An application without OSHC details is refused.']
      ],
      links: [L.au500]
    },
    wk: {
      lead: ['ক্লাস চলার সময় প্রতি ১৫ দিনে ৪৮ ঘণ্টা কাজ করা যায়; পাস করার পর 485 ভিসায় ২–৩ বছর।', 'Work 48 hours a fortnight while your course is in session; the 485 visa gives 2–3 years after study.'],
      facts: [
        [['ক্লাস চলার সময়', 'During the course'], ['প্রতি ১৫ দিনে ৪৮ ঘণ্টা', '48 hours a fortnight']],
        [['Research master\'s ও PhD', 'Research master\'s and PhD'], ['কাজের সীমা নেই', 'No work limit']],
        [['পাসের পর ভিসা', 'Post-study visa'], ['Temporary Graduate (subclass 485)', 'Temporary Graduate (subclass 485)']],
        [['485-এর মেয়াদ', '485 length'], ['Bachelor ২ বছর · coursework master\'s ২ বছর · research master\'s ও PhD ৩ বছর', 'Bachelor 2 years · coursework master\'s 2 years · research master\'s and PhD 3 years']],
        [['485-এর শর্ত', '485 conditions'], ['বয়স ৩৫ বা কম · IELTS 6.5 (প্রতিটায় 5.5) বা PTE 55', 'Aged 35 or under · IELTS 6.5 (5.5 each) or PTE 55']],
        [['485-এর ফি', '485 fee'], ['AUD 5,750 থেকে', 'From AUD 5,750']]
      ],
      list: [['কাজের টাকায় খরচ চালানো যাবে ধরে নেওয়া উচিত না, Home Affairs-ও এটাই বলে।', 'Do not plan to cover your costs from work; Home Affairs says the same.']],
      links: [L.au500, L.au485]
    },
    lf: {
      facts: [
        [['সরকারি ন্যূনতম, মাসে', 'Official minimum, per month'], ['প্রায় AUD 2,476', 'About AUD 2,476']],
        [['Sydney · Melbourne শেয়ার রুম', 'Sydney · Melbourne shared room'], ['সপ্তাহে AUD 250–450', 'AUD 250–450 a week'], EST],
        [['Brisbane · Adelaide · Perth শেয়ার রুম', 'Brisbane · Adelaide · Perth shared room'], ['সপ্তাহে AUD 200–350', 'AUD 200–350 a week'], EST]
      ]
    },
    fm: {
      lead: ['২ অক্টোবর ২০২৬ থেকে বেশিরভাগ স্টুডেন্ট স্বামী/স্ত্রী বা সন্তান সাথে নিতে পারে না।', 'Since 2 October 2026 most students cannot bring a partner or children.'],
      facts: [
        [['কারা পারে', 'Who can'], ['PhD · DFAT বা Defence sponsored · পূর্ণ বিদেশি সরকারি বৃত্তি · Pacific বা ASEAN নাগরিক', 'PhD · DFAT or Defence sponsored · full foreign government scholarship · Pacific or ASEAN nationals']],
        [['পরে আলাদা করে আসা', 'Joining later'], ['কোনো অবস্থাতেই না', 'Not possible in any case']],
        [['পরিবারের জন্য বাড়তি টাকা', 'Extra funds for family'], ['স্বামী/স্ত্রী AUD 10,394 · সন্তান AUD 4,449 · স্কুল AUD 13,502 থেকে', 'Partner AUD 10,394 · child AUD 4,449 · school from AUD 13,502']]
      ],
      list: [
        ['বাংলাদেশ ASEAN বা Pacific তালিকায় নেই।', 'Bangladesh is not on the ASEAN or Pacific list.'],
        ['২ অক্টোবর ২০২৬-এর আগে জমা দেওয়া আবেদন পুরোনো নিয়মে বিচার হয়।', 'Applications lodged before 2 October 2026 follow the earlier rules.']
      ],
      links: [L.au500]
    }
  },

  ca: {
    ad: {
      lead: ['study permit-এ আলাদা ইংরেজি স্কোর নেই, শর্ত দেয় প্রতিষ্ঠান; পাস শেষে PGWP-তে CLB লাগে।', 'The study permit sets no English score of its own; your school does. The PGWP needs a CLB level.'],
      facts: [
        [['ভর্তির ইংরেজি', 'English for admission'], ['প্রতিষ্ঠান অনুযায়ী', 'Set by each school']],
        [['PGWP ইংরেজি', 'English for the PGWP'], ['ডিগ্রি: CLB 7 · কলেজ: CLB 5', 'Degree: CLB 7 · college: CLB 5']],
        [['প্রধান intake', 'Main intakes'], ['সেপ্টেম্বর · জানুয়ারি (কিছু কলেজে মে)', 'September · January (some colleges May)'], V],
        [['PAL/TAL', 'PAL/TAL'], ['বেশিরভাগ আবেদনে লাগে; public DLI-তে master\'s ও PhD-তে লাগে না', 'Needed for most applications; not for master\'s or PhD at a public DLI']]
      ],
      links: [L.caPgwp, L.caPal]
    },
    vi: {
      lead: ['১ সেপ্টেম্বর ২০২৬ থেকে প্রথম বছরের জীবনযাত্রার জন্য CAD 23,448 দেখাতে হয়, টিউশন ও যাতায়াত আলাদা।', 'Since 1 September 2026 you show CAD 23,448 for first-year living costs, plus tuition and travel.'],
      facts: [
        [['আবেদন ফি', 'Application fee'], ['CAD 150 · বায়োমেট্রিক CAD 85 (IRCC ফি তালিকা)', 'CAD 150 · biometrics CAD 85 (IRCC fee list)']],
        [['জীবনযাত্রার টাকা', 'Living costs to show'], ['প্রথম বছরে CAD 23,448 (Quebec বাদে)', 'CAD 23,448 for the first year (outside Quebec)']],
        [['আরও যা দেখাতে হয়', 'Also show'], ['প্রথম বছরের টিউশন · যাতায়াত · পরের বছরগুলোর পরিকল্পনা', 'First-year tuition · travel · a plan for later years']],
        [['স্বাস্থ্য বিমা', 'Health cover'], ['প্রদেশ ও প্রতিষ্ঠান অনুযায়ী', 'Depends on province and school'], V],
        [['বিশেষ কাগজ', 'Key documents'], ['LOA · দরকার হলে PAL/TAL · Quebec-এ CAQ', 'LOA · PAL/TAL if needed · CAQ for Quebec']]
      ],
      list: [['দরকার হলে medical exam দিতে হয়। প্রসেসিং সময় IRCC-র টুলে দেখায়।', 'A medical exam may be required. Processing times are shown in the IRCC tool.']],
      links: [L.caFin, L.caFees, L.caPal]
    },
    wk: {
      lead: ['ক্লাস চলার সময় সপ্তাহে ২৪ ঘণ্টা, নির্ধারিত ছুটিতে সীমা নেই; ২ বছর বা বেশি পড়লে PGWP ৩ বছর।', '24 hours a week during classes, unlimited in scheduled breaks; a PGWP of 3 years after a 2-year program.'],
      facts: [
        [['ক্লাস চলার সময়', 'During classes'], ['সপ্তাহে ২৪ ঘণ্টা, ক্যাম্পাসের বাইরে', '24 hours a week off campus']],
        [['নির্ধারিত ছুটিতে', 'Scheduled breaks'], ['সীমা নেই', 'Unlimited']],
        [['পাসের পর ভিসা', 'Post-study permit'], ['Post-Graduation Work Permit (PGWP)', 'Post-Graduation Work Permit (PGWP)']],
        [['PGWP-এর মেয়াদ', 'PGWP length'], ['৮ মাস থেকে ২ বছরের কম: প্রোগ্রামের সমান · ২ বছর বা বেশি: ৩ বছর', '8 months to under 2 years: same as the program · 2 years or more: 3 years']],
        [['field of study', 'Field of study'], ['কলেজ প্রোগ্রামে শর্ত আছে; bachelor\'s, master\'s, PhD-তে নেই', 'Applies to college programs; not to bachelor\'s, master\'s or PhD']]
      ],
      list: [['master\'s প্রোগ্রাম ২ বছরের কম হলেও শর্ত মানলে ৩ বছরের PGWP পাওয়া যায়।', 'A master\'s under 2 years can still lead to a 3-year PGWP if conditions are met.']],
      links: [L.caWork, L.caPgwp, L.caPgwpLen]
    },
    lf: {
      facts: [
        [['সরকারি ন্যূনতম, মাসে', 'Official minimum, per month'], ['প্রায় CAD 1,954', 'About CAD 1,954']],
        [['Toronto · Vancouver শেয়ার রুম', 'Toronto · Vancouver shared room'], ['মাসে CAD 900–1,500', 'CAD 900–1,500 a month'], EST]
      ]
    },
    fm: {
      lead: ['স্বামী/স্ত্রী open work permit পায় শুধু যদি স্টুডেন্ট ১৬ মাস বা বেশি সময়ের master\'s, PhD বা নির্দিষ্ট professional degree-তে থাকে।', 'A spouse gets an open work permit only if the student is in a master\'s of 16 months or more, a PhD or certain professional degrees.'],
      facts: [
        [['কারা পারে', 'Who qualifies'], ['১৬ মাস+ master\'s · doctoral · নির্দিষ্ট professional degree', 'Master\'s of 16+ months · doctoral · certain professional degrees']],
        [['স্বামী/স্ত্রীর কাজ', 'Spouse work'], ['open work permit, যেকোনো নিয়োগকর্তা', 'Open work permit, any employer']],
        [['পরিবারের টাকা', 'Family funds'], ['২ জনে CAD 29,192 · ৩ জনে CAD 35,888', '2 people CAD 29,192 · 3 people CAD 35,888']]
      ],
      list: [['নিয়ম ২১ জানুয়ারি ২০২৫ থেকে। স্টুডেন্ট শেষ টার্মে থাকলে চলবে না।', 'Rules since 21 January 2025. Not available in the student\'s final term.']],
      links: [L.caSpouse, L.caFin]
    }
  },

  nz: {
    ad: {
      lead: ['ভিসায় ইংরেজির প্রমাণ বাধ্যতামূলক না; ভর্তির শর্ত দেয় প্রতিষ্ঠান।', 'English evidence is not mandatory for the visa; your school sets the entry requirement.'],
      facts: [
        [['ভর্তির ইংরেজি', 'English for admission'], ['প্রতিষ্ঠান অনুযায়ী', 'Set by each school']],
        [['প্রধান intake', 'Main intakes'], ['ফেব্রুয়ারি · জুলাই', 'February · July'], V],
        [['কখন ভিসা আবেদন', 'When to apply'], ['যাত্রার অন্তত ৩ মাস আগে', 'At least 3 months before travel']]
      ],
      list: [['অক্টোবর থেকে মার্চ ভিসা প্রসেসিংয়ের সবচেয়ে ব্যস্ত সময়।', 'October to March is the busiest time for student visas.']],
      links: [L.nzFps]
    },
    vi: {
      lead: ['Fee Paying Student Visa-র ফি NZD 850; বছরে NZD 20,000 জীবনযাত্রার টাকা দেখাতে হয়।', 'The Fee Paying Student Visa costs NZD 850; you show NZD 20,000 a year for living costs.'],
      facts: [
        [['আবেদন ফি', 'Application fee'], ['NZD 850', 'NZD 850']],
        [['জীবনযাত্রার টাকা', 'Living costs to show'], ['বছরে NZD 20,000 (এক বছরের কম হলে মাসে NZD 1,667)', 'NZD 20,000 a year (NZD 1,667 a month under a year)']],
        [['প্রসেসিং', 'Processing'], ['৮০% আবেদন ৫ সপ্তাহে', '80% within 5 weeks']],
        [['স্বাস্থ্য বিমা', 'Insurance'], ['মেডিকেল ও ট্রাভেল বিমা বাধ্যতামূলক (PhD বাদে)', 'Medical and travel insurance required (not for PhD)']],
        [['বিশেষ কাগজ', 'Key documents'], ['Offer of place · এক বছরের টিউশন পরিশোধের প্রমাণ', 'Offer of place · proof of one year\'s tuition paid']]
      ],
      list: [
        ['দক্ষিণ এশিয়া থেকে শুধু নিকট আত্মীয় sponsor হতে পারে: স্বামী/স্ত্রী, বাবা-মা, ভাই-বোন, দাদা-দাদি বা নানা-নানি, শ্বশুর-শাশুড়ি।', 'From South Asia only immediate family can sponsor: partner, parents, siblings, grandparents, parents-in-law.'],
        ['NZD 2,000-এর বেশি জমা থাকলে টাকার উৎস ব্যাখ্যা করতে হয়।', 'Explain any deposit over NZD 2,000.'],
        ['৬ মাসের বেশি থাকলে কিছু ক্ষেত্রে chest X-ray লাগে।', 'A chest X-ray may be needed for stays over 6 months.']
      ],
      links: [L.nzFps, L.nzFunds]
    },
    wk: {
      lead: ['পড়ার সময় সপ্তাহে ২৫ ঘণ্টা, নির্ধারিত ছুটিতে পুরো সময়; পাস করার পর সর্বোচ্চ ৩ বছরের ভিসা।', '25 hours a week while studying, full-time in scheduled holidays; up to 3 years after study.'],
      facts: [
        [['পড়ার সময়', 'While studying'], ['সপ্তাহে ২৫ ঘণ্টা', '25 hours a week']],
        [['নির্ধারিত ছুটিতে', 'Scheduled holidays'], ['পুরো সময়', 'Full-time']],
        [['পাসের পর ভিসা', 'Post-study visa'], ['Post Study Work Visa', 'Post Study Work Visa']],
        [['মেয়াদ', 'Length'], ['যত দিন NZ-এ পড়েছে, সর্বোচ্চ ৩ বছর', 'As long as you studied in NZ, up to 3 years']],
        [['শর্ত', 'Conditions'], ['NZ-এ অন্তত ৩০ সপ্তাহ পূর্ণকালীন পড়া · NZD 5,000', 'At least 30 weeks full-time in NZ · NZD 5,000']],
        [['ফি', 'Fee'], ['NZD 1,670', 'NZD 1,670']]
      ],
      list: [['level 4–7 non-degree কোর্সে পড়ার বিষয়ের সাথে মিলে এমন কাজই করা যায়।', 'Level 4–7 non-degree graduates may only work in a related job.']],
      links: [L.nzFps, L.nzPsw]
    },
    lf: {
      facts: [
        [['সরকারি ন্যূনতম, মাসে', 'Official minimum, per month'], ['NZD 1,667', 'NZD 1,667']],
        [['Auckland · Wellington শেয়ার রুম', 'Auckland · Wellington shared room'], ['সপ্তাহে NZD 250–400', 'NZD 250–400 a week'], EST]
      ]
    },
    fm: {
      lead: ['স্বামী/স্ত্রী কাজের ভিসা পায় যদি স্টুডেন্ট master\'s বা PhD (level 9–10), বা যোগ্য level 7–8 কোর্সে থাকে।', 'A partner can get a work visa if the student is in a master\'s or PhD (level 9–10) or an eligible level 7–8 course.'],
      facts: [
        [['ভিসা', 'Visa'], ['Partner of a Student Work Visa', 'Partner of a Student Work Visa']],
        [['স্বামী/স্ত্রীর কাজ', 'Partner work'], ['যেকোনো বৈধ কাজ', 'Any legal work']],
        [['টাকা ও ফি', 'Funds and fee'], ['NZD 4,200 · ফি NZD 1,630', 'NZD 4,200 · fee NZD 1,630']]
      ],
      list: [['সন্তানদের partner-এর আবেদনে যুক্ত করা যায় না, তবে পরে তাদের ভিসায় সাহায্য করা যায়।', 'Children cannot be added to the partner application but can be supported later.']],
      links: [L.nzPos, L.nzPsw]
    }
  },

  uk: {
    ad: {
      lead: ['ডিগ্রি লেভেলে CEFR B2 মানের ইংরেজি লাগে, তার নিচে B1।', 'Degree level needs CEFR B2 English; below degree level needs B1.'],
      facts: [
        [['ডিগ্রি লেভেল', 'Degree level'], ['CEFR B2, বিশ্ববিদ্যালয় নিজে যাচাই করতে পারে', 'CEFR B2; the university may assess it']],
        [['ডিগ্রির নিচে', 'Below degree'], ['CEFR B1, সাধারণত IELTS for UKVI', 'CEFR B1, usually IELTS for UKVI']],
        [['প্রধান intake', 'Main intakes'], ['সেপ্টেম্বর · জানুয়ারি (কিছু কোর্সে মে)', 'September · January (some courses May)'], V],
        [['কখন ভিসা আবেদন', 'When to apply'], ['ক্লাস শুরুর সর্বোচ্চ ৬ মাস আগে', 'Up to 6 months before the course starts']]
      ],
      links: [L.ukEng, L.ukMain]
    },
    vi: {
      lead: ['Student visa-র ফি £558; London-এ মাসে £1,570, বাইরে £1,203 দেখাতে হয় (সর্বোচ্চ ৯ মাস)।', 'The Student visa costs £558; show £1,570 a month in London or £1,203 outside (up to 9 months).'],
      facts: [
        [['আবেদন ফি', 'Application fee'], ['£558', '£558']],
        [['স্বাস্থ্য সারচার্জ (IHS)', 'Health surcharge (IHS)'], ['বছরে £776', '£776 a year']],
        [['জীবনযাত্রার টাকা', 'Living costs to show'], ['London মাসে £1,570 · বাইরে £1,203, সর্বোচ্চ ৯ মাস', 'London £1,570 · elsewhere £1,203 a month, up to 9 months']],
        [['২৮ দিনের নিয়ম', '28-day rule'], ['টাকা টানা ২৮ দিন অ্যাকাউন্টে থাকতে হবে', 'Money held for 28 days in a row']],
        [['সিদ্ধান্ত', 'Decision'], ['সাধারণত ৩ সপ্তাহ', 'Usually 3 weeks']],
        [['বিশেষ কাগজ', 'Key documents'], ['CAS · TB টেস্ট সার্টিফিকেট (Bangladesh তালিকায় আছে)', 'CAS · TB test certificate (Bangladesh is listed)']]
      ],
      links: [L.ukMain, L.ukMoney, L.ukIhs, L.ukTb]
    },
    wk: {
      lead: ['Graduate visa ৩১ ডিসেম্বর ২০২৬-এর মধ্যে আবেদন করলে ২ বছর, ১ জানুয়ারি ২০২৭ থেকে ১৮ মাস।', 'The Graduate visa is 2 years if you apply by 31 December 2026, and 18 months from 1 January 2027.'],
      facts: [
        [['পড়ার সময়', 'During term'], ['ডিগ্রি লেভেলে সপ্তাহে ২০ ঘণ্টা; উচ্চশিক্ষা প্রতিষ্ঠানে ডিগ্রির নিচে ১০; পার্ট-টাইম বা অন্য পড়ায় কাজ নয়', '20 hours a week at degree level; 10 below degree at a higher education provider; no work on part-time or other study']],
        [['ছুটিতে', 'Vacations'], ['পুরো সময় (টার্মের বাইরে)', 'Full-time (outside term time)']],
        [['পাসের পর ভিসা', 'Post-study visa'], ['Graduate visa', 'Graduate visa']],
        [['মেয়াদ', 'Length'], ['২ বছর (৩১ ডিসেম্বর ২০২৬ পর্যন্ত আবেদন) · ১৮ মাস (১ জানুয়ারি ২০২৭ থেকে) · PhD ৩ বছর', '2 years (apply by 31 Dec 2026) · 18 months (from 1 Jan 2027) · PhD 3 years']],
        [['ফি', 'Fee'], ['£937, সাথে IHS বছরে £1,035', '£937 plus IHS £1,035 a year']]
      ],
      list: [['কাজের অনুমোদিত ঘণ্টা ভিসার ডকুমেন্টে লেখা থাকে।', 'Your permitted hours are shown on your visa record.']],
      links: [L.ukGrad, L.ukRules]
    },
    lf: {
      facts: [
        [['সরকারি ন্যূনতম, মাসে', 'Official minimum, per month'], ['London £1,570 · বাইরে £1,203', 'London £1,570 · elsewhere £1,203']],
        [['London শেয়ার রুম', 'London shared room'], ['মাসে £800–1,300', '£800–1,300 a month'], EST],
        [['অন্য শহরে শেয়ার রুম', 'Shared room elsewhere'], ['মাসে £450–800', '£450–800 a month'], EST]
      ]
    },
    fm: {
      lead: ['১ জানুয়ারি ২০২৪ বা পরে শুরু হওয়া postgraduate কোর্সে শুধু research degree-র স্টুডেন্ট পরিবার আনতে পারে।', 'For postgraduate courses starting on or after 1 January 2024, only research degree students can bring family.'],
      facts: [
        [['কারা পারে', 'Who can'], ['৯ মাস+ research-based postgraduate · সরকারি sponsored (৬ মাস+)', 'Research postgraduate of 9+ months · government sponsored (6+ months)']],
        [['পরিবারের টাকা', 'Family funds'], ['প্রতি জনে London মাসে £845 · বাইরে £680', 'Each: £845 a month in London · £680 elsewhere']],
        [['খরচ', 'Costs'], ['প্রতি জনে ভিসা £558 · IHS বছরে £776', 'Each: visa £558 · IHS £776 a year']]
      ],
      links: [L.ukFam, L.ukIhsPay]
    }
  }
};

// Pre-departure checklist. c: which countries an item applies to (none = all).
window.NSA.ready = [
  { g: ['কাগজপত্র', 'Documents'], items: [
    { k: 'pass', p: ['পাসপোর্ট, মেয়াদ পুরো পড়ার সময় জুড়ে', 'Passport valid for your whole course'] },
    { k: 'visa', p: ['ভিসার grant letter বা eVisa-র তথ্য', 'Visa grant letter or eVisa details'] },
    { k: 'coe', p: ['CoE', 'CoE'], c: ['au'] },
    { k: 'loa', p: ['LOA আর study permit-এর port of entry letter', 'LOA and study permit port of entry letter'], c: ['ca'] },
    { k: 'offer', p: ['Offer of place', 'Offer of place'], c: ['nz'] },
    { k: 'cas', p: ['CAS', 'CAS'], c: ['uk'] },
    { k: 'acad', p: ['সার্টিফিকেট, transcript, ইংরেজি টেস্টের ফল', 'Certificates, transcripts, English test results'] },
    { k: 'tb', p: ['TB টেস্টের সার্টিফিকেট', 'TB test certificate'], c: ['uk'] },
    { k: 'rcpt', p: ['টিউশন আর ডিপোজিটের রসিদ', 'Tuition and deposit receipts'] },
    { k: 'home', p: ['থাকার বুকিং আর প্রথম ঠিকানা', 'Accommodation booking and first address'] },
    { k: 'scan', p: ['সব কাগজের স্ক্যান কপি ইমেইল বা ক্লাউডে', 'Scans of every document in email or cloud'] }
  ] },
  { g: ['স্বাস্থ্য বিমা', 'Health cover'], items: [
    { k: 'oshc', p: ['OSHC পৌঁছানোর দিন থেকে শুরু', 'OSHC starting from your arrival date'], c: ['au'] },
    { k: 'nzins', p: ['মেডিকেল ও ট্রাভেল বিমা', 'Medical and travel insurance'], c: ['nz'] },
    { k: 'ihs', p: ['IHS দেওয়া হয়েছে, পৌঁছে GP-তে রেজিস্টার', 'IHS paid; register with a GP on arrival'], c: ['uk'] },
    { k: 'cains', p: ['বিশ্ববিদ্যালয়ের health plan বা প্রাদেশিক বিমা কখন শুরু', 'When the school plan or provincial cover starts'], c: ['ca'] }
  ] },
  { g: ['টাকা', 'Money'], items: [
    { k: 'card', p: ['প্রথম ২–৪ সপ্তাহের খরচ ট্রাভেল কার্ডে', 'First 2–4 weeks of costs on a travel card'] },
    { k: 'cash', p: ['অল্প কিছু স্থানীয় মুদ্রা নগদ', 'A little local cash'] },
    { k: 'decl', p: ['বড় অঙ্কের নগদ থাকলে বিমানবন্দরে ঘোষণা', 'Declare large amounts of cash at the airport'] }
  ] },
  { g: ['ব্যাগ', 'Packing'], items: [
    { k: 'clothes', p: ['পৌঁছানোর মৌসুম অনুযায়ী কাপড়', 'Clothes for the season you arrive in'] },
    { k: 'plugI', p: ['Type I প্লাগ অ্যাডাপ্টার', 'Type I plug adapter'], c: ['au', 'nz'] },
    { k: 'plugG', p: ['Type G প্লাগ অ্যাডাপ্টার', 'Type G plug adapter'], c: ['uk'] },
    { k: 'plugA', p: ['Type A/B প্লাগ অ্যাডাপ্টার', 'Type A/B plug adapter'], c: ['ca'] },
    { k: 'meds', p: ['প্রেসক্রিপশনসহ ওষুধ, ইংরেজিতে ডাক্তারের চিঠি', 'Medicines with prescription and an English doctor\'s letter'] },
    { k: 'glasses', p: ['চশমা বা লেন্সের অতিরিক্ত জোড়া', 'Spare glasses or lenses'] },
    { k: 'bio', p: ['খাবার, মশলা, বীজ ঘোষণা করা (biosecurity কড়া)', 'Declare food, spices and seeds (strict biosecurity)'], c: ['au', 'nz'] }
  ] },
  { g: ['পৌঁছানোর প্রথম সপ্তাহ', 'First week'], items: [
    { k: 'pickup', p: ['বিমানবন্দর থেকে বাসায় যাওয়ার ব্যবস্থা', 'Transport from the airport to your home'] },
    { k: 'family', p: ['পৌঁছে পরিবারকে জানানো', 'Tell your family you arrived'] },
    { k: 'orient', p: ['orientation, enrolment আর student ID', 'Orientation, enrolment and student ID'] },
    { k: 'addr', p: ['বিশ্ববিদ্যালয়কে বর্তমান ঠিকানা জানানো', 'Give your university your address'] },
    { k: 'gp', p: ['ডাক্তার বা GP-তে রেজিস্টার', 'Register with a doctor or GP'] },
    { k: 'transit', p: ['student যাতায়াত কার্ড', 'Student transport card'] },
    { k: 'sos', p: ['জরুরি নম্বর ও বাংলাদেশ মিশনের নম্বর সেভ', 'Save emergency and Bangladesh mission numbers'] }
  ] }
];
window.NSA.sos = { au: '000', ca: '911', nz: '111', uk: '999' };

window.NSA.faq = [
  [['IELTS ছাড়া কি যাওয়া যায়?', 'Can I go without IELTS?'], ['কিছু ক্ষেত্রে যায়। অনেক প্রতিষ্ঠান PTE, TOEFL বা নিজস্ব টেস্ট নেয়। Australia-র ভিসায় কোন টেস্ট চলবে তা নির্দিষ্ট, আর UK-তে ডিগ্রি লেভেলের বিশ্ববিদ্যালয় নিজে ইংরেজি যাচাই করতে পারে।', 'Sometimes. Many schools accept PTE, TOEFL or their own test. Australia lists the tests it accepts for the visa, and UK degree-level universities may assess English themselves.']],
  [['স্টাডি গ্যাপ কত বছর পর্যন্ত চলে?', 'How long a study gap is acceptable?'], ['সরকারিভাবে নির্দিষ্ট সীমা নেই। গ্যাপের সময়ে কী করেছ তার কাগজ, আর নতুন কোর্সটা কেন নিচ্ছ তার পরিষ্কার ব্যাখ্যাই আসল।', 'There is no official limit. What matters is evidence of what you did during the gap and a clear reason for the new course.']],
  [['পড়ার সাথে কাজ করে কি খরচ চালানো যাবে?', 'Can work cover my costs?'], ['কিছুটা সাহায্য হয়, কিন্তু পুরো খরচ কাজের টাকায় চলবে ধরে নিলে ভুল হবে। কাজের ঘণ্টার সীমা আছে, আর ভিসার জন্য পুরো টাকা আগেই দেখাতে হয়।', 'It helps, but do not plan on it covering everything. Work hours are capped and the visa needs the full funds shown upfront.']],
  [['কোন দেশে খরচ সবচেয়ে কম?', 'Which country is cheapest?'], ['শহর, কোর্স আর প্রতিষ্ঠানের উপর নির্ভর করে। নিচের budget calculator-এ দেশ বেছে তুলনা করো।', 'It depends on city, course and school. Compare in the budget calculator above.']],
  [['স্বামী বা স্ত্রীকে কি সাথে নেওয়া যাবে?', 'Can I bring my spouse?'], ['এখন সব দেশেই নিয়ম কড়া, বেশিরভাগ ক্ষেত্রে master\'s বা PhD লেভেলে সুযোগ বেশি। কান্ট্রি গাইডের "পরিবার" ট্যাবে দেশ ধরে বিস্তারিত আছে।', 'Rules are strict everywhere; chances are better at master\'s or PhD level. See the Family tab in each country guide.']],
  [['ব্যাংকে টাকা কত দিন রাখতে হয়?', 'How long must money stay in the bank?'], ['UK-তে অন্তত ২৮ দিন টানা। অন্য দেশে টাকার উৎস পরিষ্কার হতে হয়; হঠাৎ বড় জমা থাকলে তার ব্যাখ্যা ও কাগজ লাগে।', 'At least 28 days in a row for the UK. Elsewhere the source must be clear, and large sudden deposits need explaining.']],
  [['ভিসা রিজেক্ট হলে কী হবে?', 'What if my visa is refused?'], ['refusal letter-এ কারণ লেখা থাকে। সেই দুর্বলতা ঠিক করে আবার আবেদন করা যায়। আপিল বা review-এর জন্য licensed adviser-এর পরামর্শ নেওয়া উচিত।', 'The refusal letter gives the reasons. You can fix them and reapply. For appeals or reviews, speak to a licensed adviser.']],
  [['পড়া শেষে PR কি নিশ্চিত?', 'Is PR guaranteed after study?'], ['না। কোনো কোর্স বা প্রতিষ্ঠান PR-এর গ্যারান্টি দিতে পারে না। পাসের পরের কাজের ভিসা অভিজ্ঞতা নেওয়ার সুযোগ দেয়, PR-এর নিয়ম আলাদা আর প্রায়ই বদলায়।', 'No. No course or school can guarantee PR. Post-study work visas give experience; PR rules are separate and change often.']],
  [['স্কলারশিপ কীভাবে পাওয়া যায়?', 'How do I get a scholarship?'], ['বেশিরভাগ স্কলারশিপ বিশ্ববিদ্যালয় নিজে দেয়, অনেক সময় অফারের সাথেই। সরকারি বৃত্তির deadline সাধারণত intake-এর এক বছর আগে।', 'Most scholarships come from universities, often with the offer. Government scholarship deadlines are usually a year before the intake.']],
  [['এজেন্ট ছাড়া কি নিজে আবেদন করা যায়?', 'Can I apply without an agent?'], ['হ্যাঁ, চার দেশেই বিশ্ববিদ্যালয় আর ভিসার আবেদন নিজে অনলাইনে করা যায়। Next Stop Abroad-এর কাজ হলো সঠিক কোর্স আর পরিকল্পনায় সাহায্য করা।', 'Yes. In all four countries you can apply to universities and for visas online yourself. Next Stop Abroad helps with choosing and planning.']]
];

// Verified figures used to refresh the sample budget and the comparison table.
Object.assign(window.NSA.budget.au, { living: 29710, visa: 2500 });
Object.assign(window.NSA.budget.ca, { living: 23448 });
Object.assign(window.NSA.budget.nz, { living: 20000, visa: 850 });
Object.assign(window.NSA.budget.uk, { living: 10827, visa: 558, health: 776 });
window.NSA.compare.push(
  [['ভিসা ফি', 'Visa fee'], ['AUD 2,500+', 'CAD 150 + biometrics CAD 85', 'NZD 850', '£558']],
  [['জীবনযাত্রার টাকা (ভিসা)', 'Living funds (visa)'], [['AUD 29,710 / বছর', 'AUD 29,710 / year'], ['CAD 23,448 / ১ম বছর', 'CAD 23,448 / first year'], ['NZD 20,000 / বছর', 'NZD 20,000 / year'], ['£1,203–1,570 / মাস', '£1,203–1,570 / month']]],
  [['পড়ার সময় কাজ', 'Work while studying'], [['৪৮ ঘণ্টা / ১৫ দিন', '48 h / fortnight'], ['২৪ ঘণ্টা / সপ্তাহ', '24 h / week'], ['২৫ ঘণ্টা / সপ্তাহ', '25 h / week'], ['২০ ঘণ্টা / সপ্তাহ ⁎', '20 h / week ⁎']]],
  [['স্বামী/স্ত্রী', 'Partner'], [['মূলত PhD', 'Mainly PhD'], ['১৬ মাস+ master\'s, PhD', 'Master\'s 16+ months, PhD'], ['master\'s, PhD, যোগ্য level 7–8', 'Master\'s, PhD, eligible level 7–8'], ['research postgraduate', 'Research postgraduate']]]
);
})();

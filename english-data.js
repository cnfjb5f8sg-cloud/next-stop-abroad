/* English Proficiency Hub: shared data (overviews, scoring, comparison, fees, FAQ).
   Every changing fact carries a source id from SRC. All text pairs are [Bangla, English].
   Checked against the official pages on 22 December 2026. */
window.NSE = window.NSE || {};
(function (E) {
  E.checked = ['২২ ডিসেম্বর ২০২৬', '22 December 2026'];
  E.review = ['২২ মার্চ ২০২৭', '22 March 2027'];

  /* ---------- sources (all opened and read on the checked date unless "linkOnly") ---------- */
  E.SRC = {
    ieltsAcad: { n: 'IELTS: IELTS Academic test', u: 'https://ielts.org/take-a-test/test-types/ielts-academic-test' },
    ieltsGT: { n: 'IELTS: IELTS General Training test', u: 'https://ielts.org/take-a-test/test-types/ielts-general-training-test' },
    ieltsRead: { n: 'IELTS: Academic Reading format', u: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading' },
    ieltsListen: { n: 'IELTS: Academic Listening format', u: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening' },
    ieltsWrite: { n: 'IELTS: Academic Writing format', u: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing' },
    ieltsSpeak: { n: 'IELTS: Academic Speaking format', u: 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking' },
    ieltsScore: { n: 'IELTS: Scoring in detail', u: 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail' },
    ieltsWays: { n: 'IELTS: Ways to take IELTS', u: 'https://ielts.org/take-a-test/why-choose-ielts/ways-to-take-ielts' },
    ieltsWoP: { n: 'IELTS: Updates to Writing test delivery mode (Writing on Paper)', u: 'https://ielts.org/organisations/ielts-for-organisations/test-types/ways-to-take-ielts/updates-to-ielts-writing-test-delivery-mode' },
    ieltsFast: { n: 'IELTS: Fast IELTS results', u: 'https://ielts.org/take-a-test/your-results/fast-test-results-and-sharing' },
    ieltsShare: { n: 'IELTS: Getting and sharing your results', u: 'https://ielts.org/take-a-test/your-results/getting-and-sharing-your-results' },
    ieltsOSR: { n: 'IELTS: One Skill Retake', u: 'https://ielts.org/take-a-test/booking-your-test/one-skill-retake' },
    ieltsUKVI: { n: 'IELTS: IELTS for UKVI', u: 'https://ielts.org/take-a-test/test-types/ielts-tests-for-uk-visas-and-immigration' },
    ieltsDay: { n: 'IELTS: What to expect on test day', u: 'https://ielts.org/take-a-test/preparation-resources/on-test-day' },
    ieltsRemark: { n: 'IELTS: Cancellations, refunds, remarks and transfers', u: 'https://ielts.org/take-a-test/booking-your-test/cancellations-refunds-remarks-transfers' },
    ieltsBook: { n: 'IELTS: Booking your test', u: 'https://ielts.org/take-a-test/booking-your-test' },
    ieltsCentres: { n: 'IELTS: Find a test centre', u: 'https://ielts.org/test-centres' },
    ieltsSamples: { n: 'IELTS: Sample test questions', u: 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions' },
    ieltsWBD: { n: 'IELTS Writing band descriptors (PDF)', u: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf', linkOnly: true },
    ieltsSBD: { n: 'IELTS Speaking band descriptors (PDF)', u: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf', linkOnly: true },
    idpBD: { n: 'IDP IELTS Bangladesh: test dates and booking', u: 'https://ielts.idp.com/bangladesh/test-dates', linkOnly: true },
    idpCA: { n: 'IDP IELTS Canada: test dates and booking', u: 'https://ielts.idp.com/canada/test-dates', linkOnly: true },
    idpBook: { n: 'IDP IELTS: book a test', u: 'https://ielts.idp.com/book/IELTS', linkOnly: true },
    idpAU: { n: 'IELTS Australia (IDP): prices', u: 'https://ielts.com.au/australia/prices', linkOnly: true },
    bcBD: { n: 'British Council Bangladesh: IELTS', u: 'https://www.britishcouncil.org.bd/en/exam/ielts', linkOnly: true },
    bcUK: { n: 'British Council: Take IELTS (UK)', u: 'https://takeielts.britishcouncil.org', linkOnly: true },
    pteAcad: { n: 'Pearson: PTE Academic', u: 'https://www.pearsonpte.com/pte-academic/' },
    pteSW: { n: 'Pearson: Speaking & Writing question types', u: 'https://www.pearsonpte.com/pte-academic/test-format/speaking-writing/' },
    pteR: { n: 'Pearson: Reading question types', u: 'https://www.pearsonpte.com/pte-academic/test-format/reading/' },
    pteL: { n: 'Pearson: Listening question types', u: 'https://www.pearsonpte.com/pte-academic/test-format/listening/' },
    pteScore: { n: 'Pearson: PTE Academic scoring', u: 'https://www.pearsonpte.com/pte-academic/scoring/' },
    pteGuide: { n: 'Pearson: PTE Academic Score Guide for test takers (PDF, concordance updated July 2025)', u: 'https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/pte-academic-pdfs/PTE-Academic-Test-Taker-Score-Guide.pdf' },
    pteHB: { n: 'Pearson: PTE Academic Test Taker Handbook (PDF, July 2025)', u: 'https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/test-taker-handbook-pte-academic.pdf' },
    pteConc: { n: 'Pearson: Concordance study summary, PTE Academic and IELTS Academic (PDF, July 2025)', u: 'https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/Concordance-study-summary-pte-academic-july-2025.pdf' },
    pteUKVI: { n: 'Pearson: PTE Academic UKVI', u: 'https://www.pearsonpte.com/pte-academic-ukvi/' },
    pteFees: { n: 'Pearson: Test centres and fees', u: 'https://www.pearsonpte.com/test-centers-and-fees/' },
    pteBook: { n: 'Pearson: How to book your PTE test', u: 'https://www.pearsonpte.com/articles/how-to-book-your-pte-exam/' },
    toeflContent: { n: 'ETS: TOEFL iBT test content and structure', u: 'https://www.ets.org/toefl/test-takers/ibt/about/content.html' },
    toeflScores: { n: 'ETS: Understanding TOEFL scores', u: 'https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html' },
    toeflScale: { n: 'ETS: TOEFL iBT score scale 1 to 6 (CEFR and IELTS comparison)', u: 'https://www.ets.org/toefl/institutions/ibt/score-scale-update.html' },
    toeflFees: { n: 'ETS: TOEFL iBT registration fees', u: 'https://www.ets.org/toefl/test-takers/ibt/register/fees.html' },
    auDHA: { n: 'Australian Department of Home Affairs: English language', u: 'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language' },
    ukStudent: { n: 'GOV.UK: Student visa, knowledge of English', u: 'https://www.gov.uk/student-visa/knowledge-of-english' },
    caIRCC: { n: 'IRCC Help Centre: language tests', u: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1356', linkOnly: true }
  };

  /* ---------- the three exams at a glance ---------- */
  E.EXAMS = {
    ielts: {
      name: 'IELTS Academic', tone: 'red',
      tag: ['মানুষ পরীক্ষকের সাথে মুখোমুখি স্পিকিং; কম্পিউটারে বা অনলাইনে বাকি অংশ', 'Face-to-face Speaking with a human examiner; other sections on computer or online'],
      quick: [
        [['সময়', 'Test time'], ['২ ঘণ্টা ৪৫ মিনিট', '2 hours 45 minutes'], 'ieltsAcad'],
        [['স্কোর', 'Score'], ['০–৯ ব্যান্ড, হাফ ব্যান্ডসহ', '0–9 bands, in half bands'], 'ieltsScore'],
        [['রেজাল্ট (কম্পিউটারে)', 'Results (on computer)'], ['সাধারণত ১–২ দিন; অফিশিয়াল সীমা ১–৫ দিন', 'Usually 1–2 days; official range 1–5 days'], 'ieltsFast'],
        [['মেয়াদ', 'Validity'], ['২ বছর ধরে নেওয়ার সুপারিশ', '2 years recommended'], 'ieltsScore']
      ]
    },
    pte: {
      name: 'PTE Academic', tone: 'teal',
      tag: ['পুরো পরীক্ষা কম্পিউটারে; স্পিকিং মাইক্রোফোনে রেকর্ড হয়', 'Fully computer-based; Speaking is recorded through a microphone'],
      quick: [
        [['সময়', 'Test time'], ['প্রায় ২ ঘণ্টা', 'About 2 hours'], 'pteAcad'],
        [['স্কোর', 'Score'], ['১০–৯০', '10–90'], 'pteScore'],
        [['রেজাল্ট', 'Results'], ['সাধারণত ২ দিনে; সর্বোচ্চ ৫ দিন পর্যন্ত লাগতে পারে', 'Typically 2 days; can take up to 5'], 'pteHB'],
        [['মেয়াদ', 'Validity'], ['পরীক্ষার তারিখ থেকে ২ বছর', '2 years from the test date'], 'pteHB']
      ]
    },
    toefl: {
      name: 'TOEFL iBT', tone: 'blue',
      tag: ['পরিপূরক তথ্য: জানুয়ারি ২০২৬ থেকে নতুন ১–৬ স্কেল', 'Supplementary: new 1–6 scale since January 2026'],
      quick: [
        [['সময়', 'Test time'], ['প্রায় ২ ঘণ্টা (অ্যাডাপটিভ)', 'About 2 hours (adaptive)'], 'toeflContent'],
        [['স্কোর', 'Score'], ['১–৬, হাফ পয়েন্টসহ', '1–6, in half points'], 'toeflScores'],
        [['রেজাল্ট', 'Results'], ['পরীক্ষার ৩ দিন পর', '3 days after the test'], 'toeflScores'],
        [['মেয়াদ', 'Validity'], ['২ বছর', '2 years'], 'toeflScores']
      ]
    }
  };

  /* ---------- IELTS overview blocks ---------- */
  E.IELTS_OVERVIEW = [
    { k: 'what', h: ['IELTS কী, কারা চালায়', 'What IELTS is and who runs it'], s: 'ieltsAcad',
      p: ['IELTS যৌথভাবে British Council, IDP IELTS আর Cambridge University Press & Assessment-এর মালিকানাধীন। চারটা অংশ: Listening, Reading, Writing, Speaking। Listening আর Speaking দুই ধরনের IELTS-এ একই; Reading আর Writing আলাদা।',
          'IELTS is jointly owned by the British Council, IDP IELTS and Cambridge University Press & Assessment. It has four sections: Listening, Reading, Writing and Speaking. Listening and Speaking are the same in both IELTS versions; Reading and Writing differ.'] },
    { k: 'type', h: ['Academic না General Training?', 'Academic or General Training?'], s: 'ieltsGT',
      p: ['বিশ্ববিদ্যালয়ে স্নাতক বা স্নাতকোত্তর পড়তে চাইলে, বা পেশাগত রেজিস্ট্রেশনের (যেমন ডাক্তার, নার্স) জন্য IELTS Academic। মাইগ্রেশন, বা ডিগ্রির নিচের লেভেলে ট্রেনিং বা পড়ার জন্য General Training। কোনটা লাগবে, সেটা তোমার বিশ্ববিদ্যালয় বা ভিসার নিয়মই ঠিক করে দেয়।',
          'IELTS Academic is for undergraduate or postgraduate study and for professional registration, such as doctors and nurses. General Training is for migration, or for training or study below degree level. Your university or visa rules decide which one you need.'] },
    { k: 'ukvi', h: ['IELTS for UKVI', 'IELTS for UKVI'], s: 'ieltsUKVI',
      p: ['IELTS for UKVI একটা Secure English Language Test (SELT)। UKVI শুধু অফিশিয়াল IELTS for UKVI টেস্ট সেন্টারে সামনাসামনি দেওয়া পরীক্ষাই নেয়। UK সরকার প্রতিটা অংশে আলাদা করে ন্যূনতম স্কোর চায়, যেমন CEFR B2 মানে চারটা অংশেই অন্তত ৫.৫। ডিগ্রি লেভেলের পড়ার জন্য বিশ্ববিদ্যালয় নিজেরাও তোমার ইংরেজি যাচাই করতে পারে, তখন সাধারণ IELTS Academic চলতে পারে। নিজের কোর্সের জন্য কোনটা লাগবে, বিশ্ববিদ্যালয়কে জিজ্ঞেস করো।',
          'IELTS for UKVI is a Secure English Language Test (SELT). UKVI only accepts tests taken in person at an official IELTS for UKVI test centre. The UK government sets a minimum in every component; for example, CEFR B2 means at least 5.5 in all four. For degree-level study a university can assess your English itself, so ordinary IELTS Academic may be enough. Ask your university which test your course needs.'] },
    { k: 'ways', h: ['কীভাবে দেওয়া যায়', 'Ways to take it'], s: 'ieltsWays',
      list: [
        ['<b>টেস্ট সেন্টারে কম্পিউটারে:</b> Listening, Reading, Writing কম্পিউটারে; Speaking পরীক্ষকের সাথে সামনাসামনি। রেজাল্ট ১–৫ দিনে।', '<b>On computer at a test centre:</b> Listening, Reading and Writing on screen; Speaking face to face with an examiner. Results in 1–5 days.'],
        ['<b>কম্পিউটারে, কিন্তু Writing কাগজে (Writing on Paper):</b> কিছু দেশে ২০২৬ সালের মাঝামাঝি থেকে চালু। প্রশ্ন স্ক্রিনে, উত্তর কলমে লেখা। রেজাল্ট ৫ দিনের মধ্যে। IELTS for UKVI-তে এই সুযোগ নেই।', '<b>On computer with Writing on Paper:</b> offered in selected countries from mid-2026. Questions on screen, answers written by pen. Results within 5 days. Not available for IELTS for UKVI.'],
        ['<b>IELTS Online:</b> শুধু Academic, বাসা থেকে; Speaking ভিডিও কলে। রেজাল্ট ৬–৮ দিনে। নেবে কি না, সেটা প্রতিষ্ঠান ঠিক করে; অস্ট্রেলিয়ার ভিসায় এটা চলে না।', '<b>IELTS Online:</b> Academic only, from home; Speaking by video call. Results in 6–8 days. Each organisation decides whether to accept it; Australian visas do not.']
      ] },
    { k: 'day', h: ['পরীক্ষার দিন আর আইডি', 'Test day and ID'], s: 'ieltsDay',
      p: ['বুকিংয়ের সময় যে আইডি দিয়েছিলে, সেটাই নিয়ে যেতে হবে; ভুল আইডি বা আইডি না নিলে পরীক্ষা দিতে দেবে না। Listening, Reading আর Writing এক সেশনে হয়, মোট ২ ঘণ্টা ৪০ মিনিট, মাঝে কোনো বিরতি নেই। স্বচ্ছ বোতলে পানি নেওয়া যায়।',
          'Bring the same ID you used when you booked; with the wrong ID or no ID you cannot sit the test. Listening, Reading and Writing run in one session of 2 hours 40 minutes with no breaks. You may take water in a clear bottle.'] },
    { k: 'results', h: ['রেজাল্ট আর শেয়ার করা', 'Results and sharing'], s: 'ieltsShare',
      p: ['রেজাল্ট আসে Test Report Form (TRF)-এ, কাগজে বা ডিজিটাল (eTRF)। পোস্টে ৫টা প্রতিষ্ঠানে বিনা খরচে পাঠানো যায়; e-delivery-তে যত খুশি। স্কোর নিয়ে সন্দেহ থাকলে Enquiry on Results করা যায়; এর ফি আছে, ব্যান্ড বদলালে ফেরত দেয়।',
          'Results come on a Test Report Form (TRF), on paper or digital (eTRF). You can post results to five organisations free; e-delivery has no limit. If you doubt a score, you can request an Enquiry on Results; there is a fee, refunded if your band changes.'] },
    { k: 'retake', h: ['আবার দেওয়া আর One Skill Retake', 'Retakes and One Skill Retake'], s: 'ieltsOSR',
      p: ['যখন প্রস্তুত মনে হবে তখনই আবার বুক করা যায়। কম্পিউটারে পুরো পরীক্ষা দিলে, যেসব সেন্টারে সুযোগ আছে সেখানে <b>One Skill Retake</b>-এ শুধু একটা অংশ আবার দেওয়া যায়: মূল পরীক্ষার ৬০ দিনের মধ্যে, প্রতি মূল পরীক্ষায় একবার। রেজাল্ট ৩–৫ দিনে, নতুন TRF আসে, পুরোনো বা নতুন যেকোনোটা ব্যবহার করতে পারো। UKVI কিছু জায়গায় কম্পিউটারের পরীক্ষার One Skill Retake নেয়। তোমার বিশ্ববিদ্যালয় বা ভিসা অফিস এটা নেয় কি না, বুক করার আগে জিজ্ঞেস করে নাও।',
          'You can book again as soon as you feel ready. After a full test on computer, at centres that offer it, <b>One Skill Retake</b> lets you redo just one section: within 60 days of the original test, once per original test. Results take 3–5 days and you get a new TRF; you can use either the original or the new one. UKVI accepts One Skill Retake for computer tests in selected locations. Ask your university or visa office whether they accept it before you book.'] }
  ];

  /* ---------- IELTS scoring ---------- */
  E.IELTS_BANDS = [
    [9, ['বিশেষজ্ঞ', 'Expert']], [8, ['খুব ভালো', 'Very good']], [7, ['ভালো', 'Good']], [6, ['দক্ষ', 'Competent']], [5, ['মাঝারি', 'Modest']],
    [4, ['সীমিত', 'Limited']], [3, ['অত্যন্ত সীমিত', 'Extremely limited']], [2, ['মাঝেমধ্যে', 'Intermittent']], [1, ['ব্যবহারকারী নন', 'Non-user']], [0, ['পরীক্ষা দেননি', 'Did not attempt the test']]
  ];
  E.IELTS_RAW = { s: 'ieltsScore',
    note: ['IELTS যে টেবিল প্রকাশ করে তা গড় হিসাব: এই ব্যান্ড পেতে সাধারণত কত নম্বর লাগে। প্রতিটা প্রশ্নপত্রে সঠিক সংখ্যা একটু আলাদা হয়, তাই এটা নিজের স্কোর হিসাবের যন্ত্র নয়।', 'IELTS publishes these as averages: roughly how many marks out of 40 people score at each band. The exact number changes slightly with each test version, so this is not a way to work out your own score.'],
    cols: [['ব্যান্ড', 'Band'], ['Listening', 'Listening'], ['Academic Reading', 'Academic Reading'], ['General Training Reading', 'General Training Reading']],
    rows: [['8', '35', '35', '—'], ['7', '30', '30', '35'], ['6', '23', '23', '30'], ['5', '16', '15', '23'], ['4', '—', '—', '15']],
    gtNote: ['General Training Reading-এ একই ব্যান্ড পেতে সাধারণত বেশি প্রশ্ন ঠিক করতে হয়, কারণ Academic-এর লেখা বেশি কঠিন হতে পারে।', 'General Training Reading usually needs more correct answers for the same band, because Academic texts can be harder.']
  };
  E.IELTS_OVERALL = { s: 'ieltsScore',
    rule: ['ওভারঅল ব্যান্ড হলো চার অংশের গড়, নিকটতম হাফ ব্যান্ডে রাউন্ড করা। গড় .২৫-এ শেষ হলে পরের হাফ ব্যান্ডে ওঠে, .৭৫-এ শেষ হলে পরের পূর্ণ ব্যান্ডে।', 'The overall band is the average of the four sections, rounded to the nearest half band. An average ending in .25 rounds up to the next half band; one ending in .75 rounds up to the next whole band.'],
    ex: { L: 6.5, R: 6, W: 6, S: 6.5, avg: '6.25', overall: '6.5' },
    exNote: ['স্থির উদাহরণ, ক্যালকুলেটর নয়: (৬.৫ + ৬ + ৬ + ৬.৫) ÷ ৪ = ৬.২৫ → .২৫ তাই ওভারঅল ৬.৫।', 'A fixed example, not a calculator: (6.5 + 6 + 6 + 6.5) ÷ 4 = 6.25 → ends in .25, so the overall band is 6.5.']
  };

  /* ---------- PTE overview ---------- */
  E.PTE_OVERVIEW = [
    { k: 'what', h: ['PTE Academic কী', 'What PTE Academic is'], s: 'pteAcad',
      p: ['Pearson-এর তৈরি PTE Academic একটা কম্পিউটার-ভিত্তিক, চার দক্ষতার ইংরেজি পরীক্ষা, টেস্ট সেন্টারে প্রায় ২ ঘণ্টায় হয়। প্রতি রুমে সর্বোচ্চ ১৫টা সিট। একটা পরীক্ষায় ২২ ধরনের মোট ৬৫–৭৫টা প্রশ্ন থাকে, শুরুতে একটা Personal Introduction থাকে যেটা স্কোরে যোগ হয় না।',
          'PTE Academic, made by Pearson, is a computer-based four-skills English test taken at a test centre in about 2 hours, with no more than 15 seats per room. A test has 65–75 questions across 22 question types, plus an unscored Personal Introduction at the start.'] },
    { k: 'parts', h: ['তিন ভাগ, চার দক্ষতা', 'Three parts, four skills'], s: 'pteSW',
      p: ['Pearson পরীক্ষাটা তিন ভাগে সাজায়: Part 1 Speaking & Writing (৭৬–৮৪ মিনিট), Part 2 Reading (২৩–৩০ মিনিট), Part 3 Listening (৩১–৩৯ মিনিট)। বোঝার সুবিধার জন্য এই সাইটে Speaking আর Writing আলাদা দেখানো হয়েছে। অনেক প্রশ্ন একসাথে দুটো দক্ষতা মাপে (integrated), যেমন Read Aloud স্কোর যায় Reading আর Speaking দুটোতেই।',
          'Pearson arranges the test in three parts: Part 1 Speaking & Writing (76–84 minutes), Part 2 Reading (23–30 minutes) and Part 3 Listening (31–39 minutes). This site shows Speaking and Writing separately for clarity. Many questions measure two skills at once (integrated); Read Aloud, for example, counts towards both Reading and Speaking.'] },
    { k: 'new', h: ['২০২৫ সালের নতুন দুই ধরন', 'The two newer task types (2025)'], s: 'pteSW',
      p: ['Pearson-এর বর্তমান ফরম্যাটে Speaking-এ দুটো নতুন ধরন আছে: <b>Summarize Group Discussion</b> (তিনজনের আলোচনা শুনে ২ মিনিটে সারাংশ বলা) আর <b>Respond to a Situation</b> (একটা দৈনন্দিন পরিস্থিতিতে কী বলবে, ৪০ সেকেন্ডে)। দুটোতেই Content অংশ AI ছাড়াও একজন মানুষ বিশেষজ্ঞ দেখে।',
          'Pearson\'s current format adds two Speaking task types: <b>Summarize Group Discussion</b> (summarise a three-person discussion in 2 minutes) and <b>Respond to a Situation</b> (say what you would say in an everyday situation, in 40 seconds). In both, a human expert also reviews Content alongside the AI score.'] },
    { k: 'ukvi', h: ['PTE Academic UKVI', 'PTE Academic UKVI'], s: 'pteUKVI',
      p: ['PTE Academic UKVI একই পরীক্ষা, একই ফরম্যাট আর স্কোরিং; শুধু স্কোর রিপোর্টে একটা SELT URN নম্বর থাকে, যেটা UK ভিসা আবেদনে লাগে। এটা UK-র ওয়ার্ক ভিসা আর ডিগ্রির নিচের পড়াশোনার জন্য; ডিগ্রি লেভেলে বিশ্ববিদ্যালয় সাধারণ PTE Academic চাইতে পারে।',
          'PTE Academic UKVI is the same test with the same format and scoring; the score report just adds a SELT URN that UK visa applications need. It is for UK work visas and study below degree level; for degree-level study a university may ask for ordinary PTE Academic.'] },
    { k: 'id', h: ['আইডি আর বুকিংয়ের নাম', 'ID and booking name'], s: 'pteHB',
      p: ['PTE Academic আর UKVI দিতে মেয়াদ থাকা পাসপোর্ট লাগে। বুকিংয়ের নাম, জন্মতারিখ, নাগরিকত্ব আর লিঙ্গ পাসপোর্টের সাথে হুবহু মিলতে হবে; না মিললে পরীক্ষা দিতে দেবে না, টাকাও ফেরত দেবে না। পরীক্ষার ৩ দিন আগে পর্যন্ত অ্যাকাউন্টের তথ্য ঠিক করা যায়। সেন্টারে হাতের তালুর শিরা (palm vein) স্ক্যান আর ছবি নেওয়া হয়।',
          'PTE Academic and UKVI need a valid, unexpired passport. Your name, date of birth, citizenship and gender must exactly match your booking; if they do not, you cannot test and get no refund. You can correct account details up to 3 days before the test. The centre takes a palm vein scan and a photo.'] },
    { k: 'results', h: ['রেজাল্ট, মেয়াদ, শেয়ার', 'Results, validity, sharing'], s: 'pteHB',
      p: ['রেজাল্ট সাধারণত ২ দিনে আসে, Pearson-এর লক্ষ্য ৫ কর্মদিবসের মধ্যে। স্কোর রিপোর্টের মেয়াদ পরীক্ষার তারিখ থেকে ২ বছর। স্কোর শুধু ডিজিটালি myPTE থেকে শেয়ার হয়, যত প্রতিষ্ঠানে খুশি, বিনা খরচে; প্রতিষ্ঠান কাগজ বা PDF নেয় না। বুকিংয়ের সময় DHA (অস্ট্রেলিয়া) বা INZ (নিউজিল্যান্ড)-এর ঘরে টিক দিলে স্কোর নিজে থেকেই তাদের কাছে যায়।',
          'Results typically arrive in 2 days; Pearson aims for within 5 business days. A score report is valid for 2 years from the test date. Scores are shared digitally from myPTE with as many institutions as you like, free; institutions do not accept paper or PDF copies. If you ticked DHA (Australia) or INZ (New Zealand) when booking, your score is sent to them automatically.'] },
    { k: 'retake', h: ['আবার দেওয়া, রিস্কোর, বাতিল', 'Retakes, rescoring, cancelling'], s: 'pteHB',
      p: ['আগের পরীক্ষার স্কোর পাওয়ার পরই নতুন পরীক্ষা বুক করা যায়, একসাথে একটাই বুকিং। ১২ মাসে সর্বোচ্চ ১২ বার। রিস্কোর পেইড সার্ভিস, শুধু কথা আর খোলা লেখার উত্তর আবার দেখা হয়, স্কোর বাড়তে বা কমতে পারে। ১৪ দিনের বেশি বাকি থাকলে বিনা খরচে রিশিডিউল; ১৪ দিন বা কম থাকলে রিশিডিউল হয় না। বাতিলে: ১৪ দিন আগে পুরো টাকা, ১৩–৮ দিনে ৫০%, ৭ দিনের কম হলে কিছুই না।',
          'You can book a new test only after you receive your last scores, one booking at a time, up to 12 tests in 12 months. Rescoring is a paid service; only spoken and open written responses are re-marked, and a score can go up or down. Rescheduling is free with more than 14 days left and not possible with 14 days or fewer. Cancelling: full refund 14+ days before, 50% at 13–8 days, nothing with under 7 days.'] }
  ];
  E.PTE_SCORING = { s: 'pteGuide', points: [
    ['ওভারঅল স্কোর ১০–৯০, পুরো পরীক্ষার পারফরম্যান্স থেকে। এটা চার দক্ষতার স্কোরের গড় <b>নয়</b>।', 'The overall score is 10–90 and comes from your performance across the whole test. It is <b>not</b> the average of the four skill scores.'],
    ['চারটা communicative skill (Listening, Reading, Speaking, Writing) প্রতিটাও ১০–৯০। Integrated প্রশ্নের নম্বর দুটো দক্ষতাতেই যোগ হয়।', 'Each communicative skill (Listening, Reading, Speaking, Writing) is also 10–90. Marks from integrated questions count towards both skills they test.'],
    ['দুই রকম নম্বর: <b>সঠিক/ভুল</b> (ঠিক হলে ১, ভুল হলে ০) আর <b>partial credit</b> (আংশিক ঠিক হলে আংশিক নম্বর)।', 'Two kinds of marking: <b>correct/incorrect</b> (1 if right, 0 if wrong) and <b>partial credit</b> (some marks for partly right answers).'],
    ['তিনটা ধরনে ভুল বাছলে নম্বর কাটে: Reading-এর Multiple Choice, Multiple Answers; Listening-এর Multiple Choice, Multiple Answers; আর Highlight Incorrect Words। প্রতিটা ঠিকে +১, ভুলে −১, তবে প্রশ্নে সর্বনিম্ন ০।', 'Three types deduct marks for wrong choices: Reading Multiple Choice, Multiple Answers; Listening Multiple Choice, Multiple Answers; and Highlight Incorrect Words. +1 for each right choice, −1 for each wrong one, with 0 as the minimum for the question.'],
    ['বলা আর লেখার উত্তরে trait-ভিত্তিক নম্বর: Content, Pronunciation, Oral Fluency, Form, Grammar, Vocabulary, Spelling, Development/Structure/Coherence, General Linguistic Range ইত্যাদি। Content বা Form-এ ০ পেলে সেই উত্তরে কোনো নম্বরই আসে না।', 'Spoken and written answers get trait marks: Content, Pronunciation, Oral Fluency, Form, Grammar, Vocabulary, Spelling, Development/Structure/Coherence, General Linguistic Range and so on. A 0 for Content or Form means no marks at all for that answer.'],
    ['সব প্রশ্ন AI দিয়ে নম্বর পায়। Describe Image, Retell Lecture, Respond to a Situation, Summarize Group Discussion, Summarize Written Text, Write Essay আর Summarize Spoken Text-এর Content একজন মানুষ বিশেষজ্ঞও দেখে; Write Essay-তে আরও দুটো trait। মুখস্থ টেমপ্লেট "irrelevant" ধরা হতে পারে।', 'All questions are AI-scored. For Describe Image, Retell Lecture, Respond to a Situation, Summarize Group Discussion, Summarize Written Text, Write Essay and Summarize Spoken Text, a human expert also reviews Content; Write Essay has two more traits reviewed. Memorised templates can be treated as irrelevant.'],
    ['Pearson প্রতিটা ধরনের আলাদা "ওজন" প্রকাশ করে না, তাই এখানেও কোনো ওজন বা শতাংশ দেখানো হয়নি।', 'Pearson does not publish a weighting for each question type, so none is shown here either.']
  ] };

  /* ---------- concordance (Pearson, July 2025) ---------- */
  E.CONC = { s: 'pteConc',
    pub: ['Pearson, জুলাই ২০২৫ (Hughes ও Clesham, ২০২৪ সালের গবেষণা, ১,৫২২ জন পরীক্ষার্থী)', 'Pearson, July 2025 (Hughes and Clesham; 2024 study of 1,522 test takers)'],
    cols: ['IELTS', 'PTE Overall', 'PTE Listening', 'PTE Reading', 'PTE Speaking', 'PTE Writing'],
    rows: [
      ['4.5', '24–30', '26–32', '29–35', '14–23', '17–28'], ['5.0', '31–38', '33–39', '36–41', '24–38', '29–40'],
      ['5.5', '39–46', '40–46', '42–47', '39–53', '41–50'], ['6.0', '47–54', '47–52', '48–53', '54–65', '51–59'],
      ['6.5', '55–62', '53–57', '54–58', '66–75', '60–68'], ['7.0', '63–70', '58–63', '59–64', '76–82', '69–76'],
      ['7.5', '71–78', '64–68', '65–69', '83–87', '77–84'], ['8.0', '79–85', '69–74', '70–74', '88–89', '85–89'],
      ['8.5', '86–89', '75–80', '75–80', '90', '90'], ['9.0', '90', '81–90', '81–90', '—', '—']
    ],
    warn: [
      ['এটা আনুমানিক সম্পর্ক, হুবহু রূপান্তর নয়। Pearson নিজেই বলে, এক পরীক্ষার স্কোর দিয়ে অন্যটার স্কোর আন্দাজ করলে মাপজোখের ভুল থাকবেই।', 'This is an approximate relationship, not an exact conversion. Pearson itself says predicting one test\'s score from another always carries measurement error.'],
      ['Speaking আর Writing-এ রেঞ্জ এত আলাদা কারণ IELTS-এ এই দুই অংশে খুব কম মানুষ ৯ পায়; হিসাবটা স্কোরের বণ্টন থেকে করা।', 'Speaking and Writing ranges look different because very few people get 9 in those IELTS sections; the method matches score distributions.'],
      ['বিশ্ববিদ্যালয়ের ভর্তির শর্ত আর ভিসার শর্ত আলাদা জিনিস। ভিসার জন্য সরকার নিজের টেবিল দেয়; এই একাডেমিক টেবিল ভিসার মানদণ্ড হিসেবে ব্যবহার করবে না।', 'University entry requirements and visa requirements are different things. Governments publish their own tables for visas; do not use this academic table as visa criteria.']
    ] };
  E.TOEFL_IELTS = { s: 'toeflScale',
    cols: ['IELTS', 'TOEFL Reading', 'TOEFL Listening', 'TOEFL Writing', 'TOEFL Speaking', 'TOEFL Total'],
    rows: [['9', '6', '6', '6', '6', '6'], ['8.5', '5.5', '6', '6', '6', '6'], ['8', '5.5', '5.5', '6', '6', '6'], ['7.5', '5', '5', '5.5', '5', '5.5'], ['7', '4.5', '5', '5', '4.5', '5'], ['6.5', '4', '4.5', '4.5', '4', '4.5'], ['6', '3.5', '3.5', '4', '3.5', '4'], ['5.5', '3.5', '3', '3', '3', '3.5'], ['5', '3', '2.5', '2', '2.5', '2.5'], ['4.5', '2.5', '1.5', '1.5', '2', '2'], ['4', '1', '1', '1', '1.5', '1.5']],
    note: ['ETS-এর টেবিল (২১ জানুয়ারি ২০২৬ বা পরে দেওয়া পরীক্ষার জন্য)। ETS বলে এটা আগের TOEFL আর IELTS-এর concordance গবেষণা থেকে তৈরি; হুবহু রূপান্তর নয়।', 'ETS table for tests taken on or after 21 January 2026. ETS says it is based on a concordance study between the earlier TOEFL iBT and IELTS; it is not an exact conversion.'] };

  /* ---------- IELTS vs PTE side by side ---------- */
  E.COMPARE = [
    [['প্রতিষ্ঠান', 'Provider'], ['British Council, IDP IELTS, Cambridge University Press & Assessment', 'British Council, IDP IELTS, Cambridge University Press & Assessment'], ['Pearson', 'Pearson'], 'ieltsAcad|pteAcad'],
    [['কীভাবে দেওয়া হয়', 'Delivery'], ['টেস্ট সেন্টারে কম্পিউটারে (কিছু দেশে Writing কাগজে); Academic অনলাইনেও', 'Computer at a test centre (Writing on Paper in some countries); Academic also online'], ['টেস্ট সেন্টারে কম্পিউটারে', 'Computer at a test centre'], 'ieltsWays|pteAcad'],
    [['স্পিকিং', 'Speaking format'], ['পরীক্ষকের সাথে সামনাসামনি কথোপকথন, ১১–১৪ মিনিট', 'Face-to-face conversation with an examiner, 11–14 minutes'], ['মাইক্রোফোনে রেকর্ড, ৭ ধরনের কাজ, Writing-এর সাথে এক ভাগে', 'Recorded through a microphone, 7 task types, in one part with Writing'], 'ieltsSpeak|pteSW'],
    [['মোট সময়', 'Duration'], ['২ ঘণ্টা ৪৫ মিনিট', '2 hours 45 minutes'], ['প্রায় ২ ঘণ্টা', 'About 2 hours'], 'ieltsAcad|pteAcad'],
    [['অংশ', 'Sections'], ['৪টা আলাদা অংশ', '4 separate sections'], ['৩টা ভাগ, অনেক প্রশ্নে দুই দক্ষতা একসাথে', '3 parts, many questions test two skills at once'], 'ieltsAcad|pteSW'],
    [['প্রশ্নের গঠন', 'Question structure'], ['Reading ১১ ধরন, Listening ৬ ধরন, Writing ২টা টাস্ক, Speaking ৩ পর্ব', 'Reading 11 types, Listening 6 types, Writing 2 tasks, Speaking 3 parts'], ['২২ ধরনের ৬৫–৭৫টা প্রশ্ন + স্কোরহীন পরিচিতি', '65–75 questions across 22 types + unscored introduction'], 'ieltsRead|pteGuide'],
    [['স্কোর', 'Scoring'], ['প্রতি অংশ ০–৯ ব্যান্ড; ওভারঅল = গড়, হাফ ব্যান্ডে রাউন্ড', '0–9 per section; overall = average rounded to a half band'], ['১০–৯০; ওভারঅল গড় নয়; AI আর মানুষের পর্যালোচনা', '10–90; overall is not an average; AI plus human review'], 'ieltsScore|pteGuide'],
    [['ফি', 'Fees'], ['দেশ আর প্রোভাইডারভেদে আলাদা; নিচে দেশ বাছো', 'Varies by country and provider; choose a country below'], ['দেশভেদে আলাদা; নিচে দেশ বাছো', 'Varies by country; choose a country below'], 'ieltsBook|pteFees'],
    [['রেজাল্ট', 'Results'], ['কম্পিউটারে ১–৫ দিন; অনলাইনে ৬–৮ দিন', 'On computer 1–5 days; online 6–8 days'], ['সাধারণত ২ দিন, সর্বোচ্চ ৫', 'Typically 2 days, up to 5'], 'ieltsWays|pteHB'],
    [['মেয়াদ', 'Validity'], ['২ বছর ধরার সুপারিশ; প্রতিষ্ঠান বেশি নিতে পারে', '2 years recommended; organisations may accept longer'], ['পরীক্ষার তারিখ থেকে ২ বছর', '2 years from the test date'], 'ieltsScore|pteHB'],
    [['আবার দেওয়া', 'Retakes'], ['প্রস্তুত হলেই; One Skill Retake ৬০ দিনের মধ্যে একবার', 'Whenever ready; One Skill Retake once within 60 days'], ['আগের স্কোর আসার পর; ১২ মাসে সর্বোচ্চ ১২ বার', 'After your last scores arrive; up to 12 in 12 months'], 'ieltsRemark|pteHB']
  ];
  E.PREFER = [
    [['মানুষের সাথে কথা বলতে স্বস্তি?', 'Comfortable talking to a person?'], ['IELTS-এ পরীক্ষক সামনে বসে প্রশ্ন করেন, প্রশ্ন বুঝতে না পারলে আবার বলতে বলা যায়, কথোপকথন স্বাভাবিকভাবে এগোয়।', 'In IELTS an examiner asks you questions in person, you can ask them to repeat, and the talk flows like a conversation.']],
    [['মাইক্রোফোনে কথা বলায় অভ্যস্ত?', 'Used to speaking into a microphone?'], ['PTE-তে কম্পিউটার রেকর্ড করে, সময় ঘড়ি ধরে, আশপাশে অন্যরাও কথা বলছে। কিছুক্ষণ চুপ থাকলে রেকর্ডিং থেমে যায়।', 'In PTE the computer records you against a timer while others in the room are also speaking. Pausing too long stops the recording.']],
    [['টাইপিং আর কম্পিউটারে স্বচ্ছন্দ?', 'Typing and computer confidence?'], ['দুই পরীক্ষাতেই কম্পিউটার লাগে। PTE-র Writing আর Listening-এর কিছু কাজে বানান আর টাইপিং সরাসরি নম্বরে প্রভাব ফেলে; IELTS-এ কিছু দেশে Writing কাগজে দেওয়ার সুযোগ আছে।', 'Both tests use computers. In PTE, spelling and typing affect marks directly in several Writing and Listening tasks; IELTS offers Writing on Paper in some countries.']],
    [['কোনটা "সহজ"?', 'Which is "easier"?'], ['কোনোটাই সবার জন্য সহজ নয়। তোমার বিশ্ববিদ্যালয় আর ভিসা কোনটা নেয়, আর কোন ফরম্যাটে তুমি স্বাভাবিক থাকো, সেটা দেখে বাছো। দুটোরই অফিশিয়াল নমুনা দেখে সিদ্ধান্ত নাও।', 'Neither is easier for everyone. Choose by what your university and visa accept, and by the format you feel natural in. Look at official samples of both before deciding.']]
  ];

  /* ---------- TOEFL (supplementary) ---------- */
  E.TOEFL = {
    blocks: [
      { h: ['TOEFL iBT কী', 'What TOEFL iBT is'], s: 'toeflContent',
        p: ['ETS-এর তৈরি TOEFL iBT চার দক্ষতার পরীক্ষা, কম্পিউটারে টেস্ট সেন্টারে বা বাসায় (Home Edition, লাইভ প্রক্টরসহ)। পরীক্ষা অ্যাডাপটিভ, তাই সময় আর প্রশ্নসংখ্যা একটু বদলাতে পারে; ETS প্রায় দুই ঘণ্টা রাখতে বলে।', 'TOEFL iBT, made by ETS, is a four-skills test taken on computer at a test centre or at home (Home Edition, with a live proctor). It is adaptive, so time and items can vary; ETS suggests allowing about two hours.'] },
      { h: ['নতুন স্কোর স্কেল (২১ জানুয়ারি ২০২৬ থেকে)', 'New score scale (from 21 January 2026)'], s: 'toeflScores',
        p: ['চার অংশ আর ওভারঅল এখন ১–৬ স্কেলে, হাফ পয়েন্টে, CEFR-এর সাথে মিলিয়ে (যেমন ৫ = C1)। ওভারঅল হলো চার অংশের গড়, নিকটতম হাফে রাউন্ড। দুই বছর রিপোর্টে CEFR লেভেল, ১–৬ স্কোর আর তুলনার জন্য ০–১২০ স্কোরও থাকবে।', 'The four sections and the overall score are now on a 1–6 scale in half points, aligned to the CEFR (for example 5 = C1). The overall is the average of the sections rounded to the nearest half. For two years, reports also show the CEFR level and a comparable 0–120 score.'] },
      { h: ['রেজাল্ট আর মেয়াদ', 'Results and validity'], s: 'toeflScores',
        p: ['স্কোর ETS অ্যাকাউন্টে পরীক্ষার ৩ দিন পর আসে, মেয়াদ ২ বছর। পরীক্ষার দিন রাত ১০টা পর্যন্ত ৪টা প্রতিষ্ঠান বেছে নিলে তাদের কাছে বিনা খরচে স্কোর যায়।', 'Scores appear in your ETS account 3 days after the test and are valid for 2 years. Up to four institutions chosen by 10 p.m. on test day receive scores free.'] },
      { h: ['অস্ট্রেলিয়ার ভিসার জন্য সাবধান', 'Careful for Australian visas'], s: 'auDHA',
        p: ['অস্ট্রেলিয়ার ভিসায় TOEFL iBT দিলে রেজিস্ট্রেশনের সময় "Taking TOEFL for Australia" বেছে নিতে হয়। Home Edition অস্ট্রেলিয়ার ভিসায় চলে না।', 'For an Australian visa, choose "Taking TOEFL for Australia" when registering for TOEFL iBT. The Home Edition is not accepted for Australian visas.'] }
    ],
    sections: [['Reading', ['Complete the Words', 'Read in Daily Life', 'Read an Academic Passage'], '50', '30'], ['Listening', ['Listen and Choose a Response', 'Listen to a Conversation', 'Listen to an Announcement', 'Listen to an Academic Talk'], '47', '29'], ['Writing', ['Build a Sentence', 'Write an Email', 'Write for an Academic Discussion'], '12', '23'], ['Speaking', ['Listen and Repeat', 'Take an Interview'], '11', '8']],
    secNote: ['ETS-এর টেবিল: প্রশ্নসংখ্যা আর আনুমানিক মূল সময় (মিনিট), নির্দেশনার সময় বাদে। অ্যাডাপটিভ হওয়ায় বদলাতে পারে।', 'ETS table: number of items and approximate base time in minutes, excluding directions. It can vary because the test adapts.']
  };

  /* ---------- roadmap ---------- */
  E.ROADMAP = [
    ['পরীক্ষাগুলো বোঝো', 'Understand the exams', 'IELTS, PTE আর TOEFL-এর ফরম্যাট, সময় আর স্কোর এই পেজেই দেখে নাও।', 'Learn the format, timing and scoring of IELTS, PTE and TOEFL on this page.'],
    ['কত স্কোর লাগবে নিশ্চিত করো', 'Confirm the score you need', 'কোর্সের পেজ আর ভিসার সরকারি পেজ দেখো; ওভারঅল আর প্রতি অংশের ন্যূনতম দুটোই লিখে রাখো।', 'Check the course page and the official visa page; note both the overall and the minimum per section.'],
    ['এখনকার ইংরেজি যাচাই করো', 'Check your current English', 'অফিশিয়াল নমুনা প্রশ্ন বা প্রোভাইডারের প্র্যাকটিস টেস্ট দিয়ে নিজের অবস্থা বোঝো (এই সাইটে কোনো টেস্ট নেই)।', 'Use official sample questions or the provider\'s practice tests to see where you stand (this site has no tests).'],
    ['প্রশ্নের ধরনগুলো শেখো', 'Learn the question types', 'প্রতিটা ধরন কী চায়, কোথায় নম্বর কাটে, এখানে সমাধান করা উদাহরণসহ পড়ো।', 'Read what each type asks for and where marks are lost, with the solved examples here.'],
    ['চার দক্ষতা বাড়াও', 'Build all four skills', 'রোজ পড়া, শোনা, লেখা আর কথা বলা; শুধু কৌশল নয়, আসল ইংরেজি।', 'Read, listen, write and speak every day; real English, not just tricks.'],
    ['অফিশিয়াল রিসোর্স ব্যবহার করো', 'Use official resources', 'ielts.org, pearsonpte.com আর ets.org-এর ফ্রি আর পেইড প্রস্তুতি।', 'Free and paid preparation from ielts.org, pearsonpte.com and ets.org.'],
    ['সময় ধরে অভ্যাস করো', 'Practise under timed conditions', 'প্রোভাইডারের প্র্যাকটিস টেস্টে ঘড়ি ধরে পুরো পরীক্ষার অভ্যাস করো।', 'Do full timed practice with the provider\'s practice tests.'],
    ['প্রস্তুত হলে বুক করো', 'Book when ready', 'ভর্তির আর ভিসার সময়সীমা থেকে পিছিয়ে হিসাব করে, রেজাল্টের সময় হাতে রেখে।', 'Count back from admission and visa deadlines, leaving time for results.'],
    ['আইডি তৈরি রাখো', 'Prepare your ID', 'বুকিংয়ের নাম আর আইডির নাম হুবহু মিলিয়ে রাখো; PTE-তে পাসপোর্ট লাগে।', 'Make sure your booking name matches your ID exactly; PTE needs a passport.'],
    ['রেজাল্ট নাও আর পাঠাও', 'Receive and send results', 'প্রোভাইডারের পোর্টাল থেকে বিশ্ববিদ্যালয় আর ভিসা অফিসে পাঠাও।', 'Send results to universities and visa offices from the provider\'s portal.']
  ];
  E.BOOKING = {
    ielts: { s: 'ieltsBook', links: ['ieltsCentres', 'idpBook', 'bcBD', 'bcUK'], steps: [
      ['ঠিক পরীক্ষা বাছো: IELTS Academic, General Training, নাকি IELTS for UKVI।', 'Choose the right test: IELTS Academic, General Training or IELTS for UKVI.'],
      ['অফিশিয়াল IELTS ওয়েবসাইট বা প্রোভাইডারের (IDP বা British Council) সাইটে যাও, দরকার হলে অ্যাকাউন্ট খোলো।', 'Go to the official IELTS site or a provider (IDP or British Council) and create an account if needed.'],
      ['দেশ, শহর, টেস্ট সেন্টার, তারিখ আর কম্পিউটার/অনলাইন বাছো।', 'Choose country, city, test centre, date and computer or online.'],
      ['যে আইডি নিয়ে যাবে, ঠিক সেটার মতো করে নাম আর তথ্য লেখো।', 'Enter your name and details exactly as on the ID you will bring.'],
      ['ফি দেখে নাও আর সরাসরি প্রোভাইডারকে পেমেন্ট করো।', 'Check the fee and pay the provider directly.'],
      ['কনফার্মেশন ইমেইল রাখো; সেখানে সময় আর ঠিকানা থাকে।', 'Keep the confirmation email with the time and address.'],
      ['পরীক্ষার দিনের নিয়ম পড়ো, একই আইডি নিয়ে আগেভাগে পৌঁছাও।', 'Read the test day rules and arrive early with the same ID.']
    ] },
    pte: { s: 'pteBook', links: ['pteBook', 'pteFees'], steps: [
      ['pearsonpte.com-এ "Book a test" চাপো; কোথায় যাবে আর কী করবে বললে Pearson ঠিক পরীক্ষাটা সাজেস্ট করে।', 'Click "Book a test" on pearsonpte.com; tell Pearson where you are going and why, and it suggests the right test.'],
      ['কোথায় পরীক্ষা দেবে লেখো, সেন্টার আর অন্তত ২৪ ঘণ্টা পরের তারিখ-সময় বাছো।', 'Enter where you will test, then choose a centre and a date and time at least 24 hours ahead.'],
      ['myPTE অ্যাকাউন্ট খোলো; নাম পাসপোর্টের সাথে হুবহু মেলাও, মাঝের নাম থাকলে "Given names"-এ লেখো।', 'Create a myPTE account; match your name exactly to your passport and put any middle names in "Given names".'],
      ['বুকিংয়ের প্রশ্নের উত্তর দাও (যেমন DHA বা INZ-কে স্কোর পাঠাবে কি না) আর নীতিমালায় সম্মতি দাও।', 'Answer the booking questions (such as sending scores to DHA or INZ) and accept the policies.'],
      ['কার্ডে সরাসরি Pearson-কে পেমেন্ট করো; ভাউচার থাকলে এখানে দাও।', 'Pay Pearson directly by card; enter a voucher here if you have one.'],
      ['অর্ডার জমা দাও; বুকিং myPTE-তে আর ইমেইলে আসবে।', 'Submit the order; the booking appears in myPTE and by email.'],
      ['পাসপোর্ট নিয়ে সেন্টারে যাও; তথ্য ঠিক করার শেষ সুযোগ পরীক্ষার ৩ দিন আগে।', 'Bring your passport to the centre; the last chance to fix details is 3 days before the test.']
    ] },
    note: ['এই সাইট কোনো আইডি, পাসপোর্ট বা পেমেন্ট নেয় না। বুকিং আর পেমেন্ট শুধু প্রোভাইডারের অফিশিয়াল সাইটে।', 'This site never collects ID, passport or payment details. Booking and payment happen only on the provider\'s official site.']
  };

  /* ---------- fees by country ---------- */
  E.FEE_COUNTRIES = [['bd', ['বাংলাদেশ', 'Bangladesh'], 'BDT'], ['au', ['অস্ট্রেলিয়া', 'Australia'], 'AUD'], ['nz', ['নিউজিল্যান্ড', 'New Zealand'], 'NZD'], ['uk', ['যুক্তরাজ্য', 'United Kingdom'], 'GBP'], ['ca', ['কানাডা', 'Canada'], 'CAD']];
  E.FEES = {
    bd: { ielts: ['idpBD', 'bcBD'], toefl: 'US$215' },
    au: { ielts: ['idpAU'], toefl: 'US$293' },
    nz: { ielts: ['idpBook', 'ieltsCentres'], toefl: 'US$280' },
    uk: { ielts: ['bcUK', 'ieltsCentres'], toefl: 'US$270' },
    ca: { ielts: ['idpCA', 'ieltsCentres'], toefl: 'US$249' }
  };
  E.FEE_NOTE = {
    ielts: ['IELTS-এর ফি দেশ, প্রোভাইডার, পরীক্ষার ধরন (Academic, UKVI, Online) আর সেন্টারভেদে আলাদা, আর অফিশিয়াল সাইট দাম দেখায় বুকিং পেজে তারিখ বাছার পর। তাই এখানে আন্দাজে কোনো সংখ্যা দেওয়া হয়নি; অফিশিয়াল পেজে দেখো।', 'IELTS fees vary by country, provider, test type (Academic, UKVI, Online) and centre, and the official sites show prices on the booking page after you pick a date. So no estimated figure is shown here; check the official page.'],
    pte: ['Pearson দাম দেখায় তোমার পরীক্ষার জায়গা বাছার পর, স্থানীয় মুদ্রায়। তাই এখানে কোনো সংখ্যা বসানো হয়নি।', 'Pearson shows the price in local currency after you choose where you will test. So no figure is shown here.'],
    toefl: ['ETS-এর অফিশিয়াল ফি তালিকা থেকে, মার্কিন ডলারে; VAT বা অন্য কর এতে ধরা নেই (EU ছাড়া)। রিশিডিউল US$৬৯, ৭ দিনের মধ্যে রেজিস্ট্রেশনে US$৪৯ বাড়তি।', 'From ETS\'s official fee list, in US dollars; VAT and other taxes are not included (except in the EU). Rescheduling is US$69; registering within 7 days of the test costs US$49 extra.']
  };

  /* ---------- FAQ ---------- */
  E.FAQ = [
    [['বিদেশে পড়তে কি IELTS বাধ্যতামূলক?', 'Is IELTS compulsory to study abroad?'], ['না। ইংরেজির প্রমাণ অনেক সময় লাগে, কিন্তু IELTS-ই একমাত্র উপায় নয়। অনেক বিশ্ববিদ্যালয় PTE, TOEFL বা অন্য পরীক্ষা নেয়, আর কোনো কোনো ক্ষেত্রে আগের ইংরেজি-মাধ্যম পড়াশোনা বা অন্য নিয়মে ছাড় হয়। যেমন UK-র Student ভিসায় ডিগ্রি লেভেলে বিশ্ববিদ্যালয় নিজেই ইংরেজি যাচাই করতে পারে। নিজের কোর্স আর ভিসার অফিশিয়াল পেজ দেখো।', 'No. English evidence is often required, but IELTS is not the only way. Many universities accept PTE, TOEFL or other tests, and some cases are exempt because of earlier English-medium study or other rules. For a UK Student visa at degree level, for example, the university can assess your English itself. Check your course and the official visa page.'], 'ukStudent'],
    [['Academic আর General Training-এর পার্থক্য কী?', 'What is the difference between Academic and General Training?'], ['Listening আর Speaking একই। Reading আর Writing আলাদা। বিশ্ববিদ্যালয়ে পড়তে সাধারণত Academic লাগে; General Training মাইগ্রেশন বা ডিগ্রির নিচের পড়ার জন্য।', 'Listening and Speaking are the same; Reading and Writing differ. University study usually needs Academic; General Training is for migration or study below degree level.'], 'ieltsGT'],
    [['PTE কি সব জায়গায় চলে?', 'Is PTE accepted everywhere?'], ['Pearson বলে অস্ট্রেলিয়া, কানাডা, নিউজিল্যান্ড আর UK-র প্রায় সব বিশ্ববিদ্যালয় PTE Academic নেয়, আর অস্ট্রেলিয়া ও নিউজিল্যান্ড সরকার ভিসায় নেয়। UK ভিসার কিছু রুটে লাগে PTE Academic UKVI। তবু নিজের কোর্স আর ভিসার পেজে নিশ্চিত হও।', 'Pearson says almost all universities in Australia, Canada, New Zealand and the UK accept PTE Academic, and the Australian and New Zealand governments accept it for visas. Some UK visa routes need PTE Academic UKVI. Still, confirm on your course and visa pages.'], 'pteAcad'],
    [['কোন পরীক্ষাটা বাছব?', 'Which test should I choose?'], ['আগে দেখো তোমার বিশ্ববিদ্যালয় আর ভিসা কোনগুলো নেয়। তারপর ফরম্যাট: মানুষের সাথে কথা বলতে স্বস্তি হলে IELTS, কম্পিউটারে আর মাইক্রোফোনে স্বচ্ছন্দ হলে PTE ভালো লাগতে পারে। দুটোরই অফিশিয়াল নমুনা দেখে সিদ্ধান্ত নাও।', 'First check which tests your university and visa accept. Then the format: if you are comfortable talking to a person, IELTS may suit you; if you are at ease with computers and microphones, PTE may. Look at official samples of both.'], ''],
    [['প্রস্তুতিতে কত সময় লাগে?', 'How long does preparation take?'], ['এটা নির্ভর করে এখনকার ইংরেজি আর লক্ষ্য স্কোরের পার্থক্যের ওপর, তাই কেউ নির্দিষ্ট সময়ের নিশ্চয়তা দিতে পারে না। আগে অফিশিয়াল প্র্যাকটিস দিয়ে নিজের অবস্থা দেখো, তারপর ভর্তির সময়সীমা ধরে পরিকল্পনা করো।', 'It depends on the gap between your current English and your target, so nobody can promise a fixed time. Check your level with official practice first, then plan back from your admission deadlines.'], ''],
    [['কী আইডি লাগবে?', 'What ID do I need?'], ['IELTS-এ বুকিংয়ের সময় যে আইডি দিয়েছিলে, সেটাই। PTE-তে মেয়াদ থাকা পাসপোর্ট, আর বুকিংয়ের তথ্য পাসপোর্টের সাথে হুবহু মিলতে হবে।', 'For IELTS, the same ID you used when booking. For PTE, a valid passport, and your booking details must match it exactly.'], 'ieltsDay|pteHB'],
    [['আবার পরীক্ষা দেওয়া যায়?', 'Can I retake the test?'], ['হ্যাঁ। IELTS প্রস্তুত হলেই আবার বুক করা যায়। PTE আগের স্কোর আসার পর বুক করা যায়, ১২ মাসে সর্বোচ্চ ১২ বার। স্কোর বাড়াতে শুধু আবার দেওয়া নয়, আসল প্রস্তুতি লাগে।', 'Yes. IELTS can be booked again whenever you are ready. PTE can be booked after your last scores arrive, up to 12 times in 12 months. Retaking alone rarely helps without real preparation.'], 'ieltsRemark|pteHB'],
    [['One Skill Retake কী, সবাই কি নেয়?', 'What is One Skill Retake, and does everyone accept it?'], ['কম্পিউটারে পুরো IELTS দেওয়ার পর ৬০ দিনের মধ্যে একটা অংশ একবার আবার দেওয়ার সুযোগ, যেসব সেন্টারে আছে। সব প্রতিষ্ঠান নেয় না; UKVI কিছু জায়গায় নেয়। বুক করার আগে বিশ্ববিদ্যালয় বা ভিসা অফিসকে জিজ্ঞেস করো।', 'A chance to redo one section once, within 60 days of a full IELTS on computer, at centres that offer it. Not every organisation accepts it; UKVI does in selected locations. Ask your university or visa office before booking.'], 'ieltsOSR'],
    [['স্কোরের মেয়াদ কতদিন?', 'How long are scores valid?'], ['IELTS ২ বছর ধরে নেওয়ার সুপারিশ করে; PTE আর TOEFL-এর স্কোর ২ বছর বৈধ। কিন্তু শেষ কথা বলে বিশ্ববিদ্যালয় আর ভিসার নিয়ম; যেমন অস্ট্রেলিয়ার ভিসার সময়সীমা ভিসার ধরনভেদে আলাদা।', 'IELTS recommends treating results as valid for 2 years; PTE and TOEFL scores are valid for 2 years. The final word belongs to the university and visa rules; Australian visa timeframes, for example, vary by visa subclass.'], 'ieltsScore|auDHA'],
    [['ওভারঅল স্কোর আর প্রতি অংশের স্কোর, কোনটা গুরুত্বপূর্ণ?', 'Overall score or individual scores: which matters?'], ['দুটোই। অনেক কোর্স ওভারঅলের সাথে প্রতি অংশে ন্যূনতম স্কোরও চায় (যেমন "৬.৫, কোনো অংশ ৬-এর নিচে নয়")। একটা অংশ কম হলে ওভারঅল ভালো হলেও শর্ত পূরণ না-ও হতে পারে।', 'Both. Many courses set an overall score plus a minimum in each section (for example "6.5 with no band below 6"). One low section can fail the requirement even with a good overall.'], ''],
    [['ভর্তির শর্ত আর ভিসার শর্ত কি একই?', 'Are admission and visa requirements the same?'], ['না। বিশ্ববিদ্যালয় নিজের ভর্তির স্কোর ঠিক করে; ভিসার স্কোর আর গ্রহণযোগ্য পরীক্ষা ঠিক করে সরকার। অস্ট্রেলিয়ার ভিসায় পুরো অনলাইন পরীক্ষা (যেমন IELTS Online, TOEFL Home Edition) চলে না। দুটো আলাদা করে দেখো।', 'No. Universities set their own entry scores; governments set visa scores and which tests count. Australian visas do not accept fully online tests such as IELTS Online or TOEFL Home Edition. Check both separately.'], 'auDHA']
  ];
})(window.NSE);

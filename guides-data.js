/* Practical guides: the gaps found in the 22 Dec 2026 review.
   Every rule below was read on the linked official page on 22 December 2026.
   Where an official Bangladeshi site could not be read automatically (pages built by script),
   the guide links it and states no rule from it ("link only"). Text pairs are [Bangla, English]. */
window.NSG = (() => {
  const B = (bn, en) => [bn, en];
  const S = (n, u, linkOnly) => ({ n, u, linkOnly: !!linkOnly });
  const SRC = {
    auChar: S('Home Affairs – Character requirements (police certificates)', 'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/character'),
    nzFps: S('Immigration New Zealand – Fee Paying Student Visa', 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/'),
    caPolice: S('IRCC – Police certificates', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates.html'),
    ukDocs: S('GOV.UK – Student visa: documents you must provide', 'https://www.gov.uk/student-visa/documents-you-must-provide'),
    bdPcc: S('Bangladesh Police – online police clearance (PCC)', 'https://pcc.police.gov.bd/', true),
    nzScam: S('Immigration New Zealand – Protecting yourself from immigration scams', 'https://www.immigration.govt.nz/work/protecting-yourself-from-immigration-scams/'),
    caFraud: S('IRCC – Immigration and citizenship fraud and scams', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud.html'),
    auScam: S('Scamwatch – Jobs and employment scams', 'https://www.scamwatch.gov.au/types-of-scams/jobs-and-employment-scams'),
    au500: S('Home Affairs – Student visa (subclass 500)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'),
    auEng: S('Home Affairs – English language (accepted tests)', 'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language'),
    ukEng: S('GOV.UK – Student visa: knowledge of English', 'https://www.gov.uk/student-visa/knowledge-of-english'),
    bb: S('Bangladesh Bank (foreign exchange rules)', 'https://www.bb.org.bd/', true),
    mofa: S('Ministry of Foreign Affairs, Bangladesh (attestation)', 'https://mofa.gov.bd/', true),
    ato: S('Australian Taxation Office – TFN for temporary visitors', 'https://www.ato.gov.au/individuals-and-families/tax-file-number/apply-for-a-tfn/foreign-passport-holders-permanent-migrants-and-temporary-visitors-tfn-application'),
    sin: S('Service Canada – Social Insurance Number', 'https://www.canada.ca/en/employment-social-development/services/sin.html'),
    ird: S('Inland Revenue NZ – IRD numbers', 'https://www.ird.govt.nz/managing-my-tax/ird-numbers', true),
    ni: S('GOV.UK – Apply for a National Insurance number', 'https://www.gov.uk/apply-national-insurance-number'),
    ukAr: S('GOV.UK – Ask for a visa administrative review', 'https://www.gov.uk/ask-for-a-visa-administrative-review'),
    art: S('Administrative Review Tribunal (Australia)', 'https://www.art.gov.au/', true)
  };

  const GUIDES = [
    { id: 'police', icon: 'shield', phase: 4,
      t: B('পুলিশ ক্লিয়ারেন্স সার্টিফিকেট (PCC)', 'Police clearance certificate (PCC)'),
      why: B('কিছু দেশ ভিসার আবেদনে পুলিশ সার্টিফিকেট চায়। দরকার হলে সময়মতো না দিলে আবেদন আটকে যেতে পারে বা বাতিল হতে পারে।', 'Some countries ask for a police certificate with a visa application. If one is needed and missing, the application can stall or be refused.'),
      rules: [
        ['nz', B('তোমার বয়স ১৭ বা বেশি আর নিউজিল্যান্ডে মোট থাকা (আগের ভিসাসহ) ২৪ মাস বা বেশি হলে, আবেদনের সময় ৬ মাসের কম পুরোনো পুলিশ সার্টিফিকেট লাগে: নাগরিকত্বের দেশ আর ১৭ বছর বয়সের পর ৫ বছরের বেশি থাকা দেশগুলোর। আবেদনের রসিদ গ্রহণ করা হয় না। আগের আবেদনে ৩৬ মাসের মধ্যে দেওয়া থাকলে আবার লাগে না।', 'If you are 17 or older and your total time in New Zealand (including earlier visas) will be 24 months or more, you need police certificates less than 6 months old: from your countries of citizenship and any country you lived in for more than 5 years since turning 17. Application receipts are not accepted. Not needed again if provided with an earlier application within the last 36 months.'), 'nzFps'],
        ['au', B('Home Affairs চাইলে তখন দিতে হয়: সাধারণত বয়স ১৭-এর বেশি হলে আর গত ১০ বছরে কোনো দেশে অন্তত ১২ মাস থাকলে সেই দেশের। সার্টিফিকেট ইস্যুর তারিখ থেকে ১২ মাস বৈধ।', 'Provide one if Home Affairs asks: usually if you are over 17, for each country you lived in for at least 12 months in the past 10 years. Certificates are valid for 12 months from the issue date.'), 'auChar'],
        ['ca', B('IRCC চাইতে পারে; চিঠিতে কোন দেশের লাগবে বলা থাকে। ইংরেজি বা ফরাসি না হলে প্রত্যয়িত অনুবাদকের অনুবাদসহ দিতে হয়।', 'IRCC may ask for one; the request says which countries. If it is not in English or French, include a translation by a certified translator.'), 'caPolice'],
        ['uk', B('GOV.UK-এর Student visa কাগজের তালিকায় পুলিশ সার্টিফিকেট নেই। তবে বাংলাদেশ থেকে আবেদনে যক্ষ্মা (TB) পরীক্ষার ফল লাগে কি না দেখে নাও, আর মাস্টার্স বা তার ওপরে কিছু কোর্সে ATAS সার্টিফিকেট লাগতে পারে।', 'GOV.UK’s Student visa document list does not include a police certificate. Check whether you need tuberculosis (TB) test results, and some master’s or higher courses need an ATAS certificate.'), 'ukDocs']
      ],
      bd: B('বাংলাদেশে PCC-র আবেদন হয় বাংলাদেশ পুলিশের অনলাইন পোর্টালে। পোর্টালটা স্ক্রিপ্টে চলে বলে এর ফি আর সময় আমরা স্বয়ংক্রিয়ভাবে যাচাই করতে পারিনি; আবেদনের আগে পোর্টালেই দেখে নাও।', 'In Bangladesh, PCC applications are made on the Bangladesh Police online portal. The portal runs on scripts, so we could not verify its fees and timing automatically; check them on the portal before applying.'),
      steps: [B('ভিসার শর্তে PCC লাগে কি না আগে নিশ্চিত করো', 'Confirm whether your visa needs a PCC'), B('পাসপোর্টের তথ্য হুবহু মিলিয়ে আবেদন করো', 'Apply with details matching your passport exactly'), B('ইস্যুর তারিখ খেয়াল রাখো: NZ-এ ৬ মাসের কম, AU-তে ১২ মাস বৈধ', 'Watch the issue date: under 6 months old for NZ, valid 12 months for AU')],
      mistakes: [B('রসিদ জমা দিয়ে ভাবা কাজ শেষ (NZ রসিদ নেয় না)', 'Submitting a receipt and assuming that is enough (NZ does not accept receipts)'), B('অনেক আগে তুলে রাখা, পরে মেয়াদ পেরিয়ে যাওয়া', 'Getting it too early so it expires')] },

    { id: 'scams', icon: 'alert', phase: 1,
      t: B('প্রতারণা আর ভুয়া এজেন্ট থেকে সাবধান', 'Avoid scams and fake agents'),
      why: B('ভিসা, চাকরি আর ভর্তির নামে টাকা নিয়ে উধাও হওয়ার ঘটনা ঘটে। সরকারগুলো নিজেই সতর্ক করে।', 'People lose money to visa, job and admission scams. Governments warn about this themselves.'),
      rules: [
        ['nz', B('INZ কখনো ব্যাংক অ্যাকাউন্টে ভিসা ফি জমা দিতে বলে না; ফি দেওয়া যায় শুধু অফিশিয়াল আবেদন ফর্মে কার্ডে বা অনুমোদিত Visa Application Centre-এ। মেডিকেলের টাকা যায় প্যানেল ডাক্তারের ক্লিনিকে, INZ নেয় না। নিউজিল্যান্ডের নিয়োগকর্তা চাকরির জন্য তোমার কাছ থেকে ফি নিতে পারে না। পরামর্শ নিলে শুধু licensed immigration adviser বা আইনজীবী।', 'INZ never asks you to pay visa fees into a bank account; fees are paid by card on official forms or at an approved Visa Application Centre. Medical fees go to the panel doctor’s clinic, not INZ. New Zealand employers cannot charge you fees for a job. If you use an adviser, use only a licensed immigration adviser or lawyer.'), 'nzScam'],
        ['ca', B('পেইড প্রতিনিধি নিলে তিনি অনুমোদিত কি না IRCC-র টুলে দেখো, আর স্কুল Designated Learning Institution (DLI) তালিকায় আছে কি না মিলিয়ে নাও।', 'If you use a paid representative, check they are authorised with IRCC’s tool, and check your school is on the Designated Learning Institution (DLI) list.'), 'caFraud'],
        ['au', B('অপ্রত্যাশিতভাবে WhatsApp বা Telegram-এ চাকরির প্রস্তাব, কম কাজে বেশি আয়, আর আগে টাকা চাওয়া (ব্যাংক ট্রান্সফার বা ক্রিপ্টো): এগুলো Scamwatch-এর বলা সতর্ক সংকেত। এভাবে পাঠানো টাকা ফেরত পাওয়া বিরল।', 'Unexpected job offers on WhatsApp or Telegram, high pay for little work, and up-front payment by bank transfer or crypto are the warning signs Scamwatch lists. Money sent this way is rarely recovered.'), 'auScam']
      ],
      bd: B('যে কেউ ভিসা, ভর্তি বা PR-এর "নিশ্চয়তা" দেয়, সেটা বড় সতর্কসংকেত: সিদ্ধান্ত নেয় শুধু সরকার আর প্রতিষ্ঠান। অফার লেটার প্রতিষ্ঠানের অফিশিয়াল পোর্টাল বা ইমেইলে মিলিয়ে নাও। কাউকে নিজের অ্যাকাউন্টের পাসওয়ার্ড দেবে না। Next Stop Abroad কখনো পাসওয়ার্ড, পাসপোর্টের কপি বা পেমেন্টের তথ্য সাইটে চায় না।', 'Anyone who “guarantees” a visa, admission or PR is a red flag: only governments and institutions decide. Verify an offer letter through the institution’s official portal or email. Never share your account passwords. Next Stop Abroad never asks for passwords, passport copies or payment details on this site.'),
      steps: [B('ফি শুধু সরকারি বা প্রতিষ্ঠানের অফিশিয়াল সিস্টেমে দাও', 'Pay fees only through official government or institution systems'), B('এজেন্টের লাইসেন্স বা অনুমোদন অফিশিয়াল তালিকায় দেখো', 'Check an agent’s licence or authorisation on the official register'), B('সন্দেহ হলে সরাসরি দূতাবাস বা প্রতিষ্ঠানে লেখো', 'If in doubt, write to the embassy or institution directly')],
      mistakes: [B('"শেষ সুযোগ" বলে তাড়াহুড়ো করালে টাকা দিয়ে ফেলা', 'Paying because someone says it is your “last chance”'), B('চাকরি পাওয়ার জন্য ফি দেওয়া', 'Paying a fee to get a job')] },

    { id: 'gs', icon: 'mic', phase: 8,
      t: B('Genuine Student প্রশ্ন আর নিজের পরিকল্পনা ব্যাখ্যা', 'Genuine Student questions and explaining your plan'),
      why: B('ভিসা কর্মকর্তা দেখতে চান তুমি সত্যিই পড়তে যাচ্ছ আর কোর্সটা তোমার পরিকল্পনার সাথে মেলে।', 'Visa officers want to see that you genuinely intend to study and that the course fits your plans.'),
      rules: [
        ['au', B('অনলাইন আবেদনে ইংরেজিতে কয়েকটা প্রশ্নের উত্তর দিতে হয়, প্রতিটায় সর্বোচ্চ ১৫০ শব্দ; আগে Student visa থাকলে বা অন্য ভিসা থেকে আবেদন করলে একটা বাড়তি প্রশ্ন থাকে। সাথে প্রমাণের কাগজ ImmiAccount-এ দিতে হয়।', 'In the online application you answer a set of questions in English, each up to 150 words; there is an extra question if you held a Student visa before or apply from another visa. You attach supporting documents in ImmiAccount.'), 'au500'],
        ['uk', B('GOV.UK-এর Student visa পেজে নিয়মিত ইন্টারভিউয়ের কথা নেই। তবু কোর্স, প্রতিষ্ঠান, খরচ আর পরের পরিকল্পনা নিজের ভাষায় বলতে পারার প্রস্তুতি রাখো; কেউ যোগাযোগ করলে সেটা অফিশিয়াল কি না নিশ্চিত হও।', 'GOV.UK’s Student visa pages do not mention a routine interview. Still be ready to explain your course, institution, costs and plans in your own words, and confirm any contact is official.'), 'ukDocs']
      ],
      bd: B('উত্তর নিজের লেখা হতে হবে: অন্যের টেমপ্লেট কপি করলে সন্দেহ বাড়ে। আগের পড়াশোনা, গ্যাপ, কেন এই কোর্স আর দেশ, খরচ কে দেবে, পড়ার পরে কী: এগুলো সত্যি আর কাগজের সাথে মিলিয়ে বলো।', 'Write your own answers: copied templates raise doubts. Explain your past study, any gaps, why this course and country, who pays, and your plans after study, truthfully and consistent with your documents.'),
      steps: [B('কোর্সের মডিউল আর ক্যারিয়ারের সম্পর্ক লিখে রাখো', 'Note how the course modules link to your career'), B('গ্যাপ থাকলে প্রমাণসহ ব্যাখ্যা', 'Explain any gap with evidence'), B('সব কাগজের তথ্য একে অপরের সাথে মেলাও', 'Make every document consistent')],
      mistakes: [B('মুখস্থ বা কপি করা উত্তর', 'Memorised or copied answers'), B('কাগজের সাথে না মেলা তথ্য', 'Statements that do not match your documents')] },

    { id: 'english', icon: 'book', phase: 3,
      t: B('IELTS ছাড়া ইংরেজির অন্য প্রমাণ (Duolingo, MOI ইত্যাদি)', 'Other English evidence (Duolingo, MOI and more)'),
      why: B('অনেকে জানতে চায় Duolingo বা ইংরেজি-মাধ্যমে পড়ার চিঠি (MOI) দিয়ে চলবে কি না। উত্তর নির্ভর করে ভিসা আর প্রতিষ্ঠানের ওপর, আর দুটো আলাদা।', 'Many ask whether Duolingo or a medium-of-instruction (MOI) letter will do. The answer depends on the visa and the institution, which are separate.'),
      rules: [
        ['au', B('অস্ট্রেলিয়ার ভিসার জন্য (৭ আগস্ট ২০২৫ বা পরে দেওয়া পরীক্ষা) গ্রহণযোগ্য: Cambridge C1 Advanced, CELPIP General, IELTS Academic ও General Training (One Skill Retake-সহ), LANGUAGECERT Academic, Michigan English Test, OET, PTE Academic আর TOEFL iBT ("Taking TOEFL for Australia" বেছে)। Duolingo এই তালিকায় নেই। পরীক্ষা হতে হবে নিরাপদ টেস্ট সেন্টারে।', 'For Australian visas (tests taken on or after 7 August 2025) the accepted tests are Cambridge C1 Advanced, CELPIP General, IELTS Academic and General Training (including One Skill Retake), LANGUAGECERT Academic, Michigan English Test, OET, PTE Academic and TOEFL iBT (choosing “Taking TOEFL for Australia”). Duolingo is not on the list. Tests must be taken at a secure test centre.'), 'auEng'],
        ['uk', B('ডিগ্রি লেভেলে পড়লে বিশ্ববিদ্যালয় (Higher Education Provider) নিজেই তোমার ইংরেজি যাচাই করতে পারে, তাই অন্য পরীক্ষা চাইতে পারে, তবে CEFR B2-এর সমান হতে হবে। ডিগ্রির নিচে পড়লে সাধারণত SELT লাগে।', 'At degree level the university (Higher Education Provider) can assess your English itself and may ask for a different test, but it must be equivalent to CEFR B2. Below degree level you usually need a SELT.'), 'ukEng']
      ],
      bd: B('Duolingo বা MOI লেটার কোনো প্রতিষ্ঠান নেয় কি না, সেটা কোর্সের অফিশিয়াল পেজে লেখা থাকে; ভর্তির জন্য চললেও ভিসার জন্য আলাদা নিয়ম থাকতে পারে (যেমন অস্ট্রেলিয়া)।', 'Whether an institution accepts Duolingo or an MOI letter is stated on the course page; even if accepted for admission, the visa can have different rules (for example Australia).'),
      steps: [B('কোর্স পেজে গ্রহণযোগ্য পরীক্ষার তালিকা দেখো', 'Check the accepted tests on the course page'), B('ভিসার তালিকাও আলাদা করে দেখো', 'Check the visa list separately'), B('বিস্তারিত: ইংরেজি পরীক্ষার গাইড', 'Details: the English test guide')],
      link: ['english.html', B('ইংরেজি পরীক্ষার গাইড খোলো', 'Open the English test guide')],
      mistakes: [B('ভর্তির জন্য যা চলে, ভিসার জন্যও চলবে ধরে নেওয়া', 'Assuming what works for admission also works for the visa')] },

    { id: 'money', icon: 'money', phase: 5,
      t: B('বাংলাদেশ থেকে টাকা পাঠানো আর এডুকেশন লোন', 'Sending money from Bangladesh and education loans'),
      why: B('টিউশন আর থাকার টাকা বিদেশে পাঠাতে বাংলাদেশের বৈদেশিক মুদ্রার নিয়ম মানতে হয়, আর ব্যাংকভেদে কাগজ আলাদা।', 'Sending tuition and living money abroad follows Bangladesh’s foreign exchange rules, and banks ask for different documents.'),
      rules: [],
      bd: B('এই নিয়মগুলো বাংলাদেশ ব্যাংকের। ওদের সাইট স্ক্রিপ্টে চলে বলে নির্দিষ্ট নিয়ম আমরা স্বয়ংক্রিয়ভাবে পড়তে পারিনি, তাই এখানে কোনো সীমা, হার বা কাগজের তালিকা লিখিনি। তোমার ব্যাংকের বৈদেশিক মুদ্রা (foreign exchange) শাখায় জিজ্ঞেস করো: স্টুডেন্ট ফাইল খুলতে কী লাগে, টিউশন কীভাবে পাঠাবে, জীবনযাত্রার টাকার নিয়ম কী। এডুকেশন লোনের শর্তও ব্যাংকই দেবে। ভিসার জন্য টাকার যে প্রমাণ লাগে, সেটা দেশের নিয়মে আলাদা (খরচের হিসাব দেখো)।', 'These are Bangladesh Bank rules. Its site runs on scripts, so we could not read the specific rules automatically and have not written any limits, rates or document lists here. Ask your bank’s foreign exchange branch: what is needed to open a student file, how to send tuition, and the rules for living money. Education loan terms also come from the bank. The funds evidence a visa needs is a separate, country rule (see the cost calculator).'),
      steps: [B('ব্যাংকের foreign exchange শাখায় প্রয়োজনীয় কাগজের তালিকা লিখিত নাও', 'Get the list of required documents in writing from the bank’s foreign exchange branch'), B('অফার লেটারে টিউশন আর ডিপোজিটের অঙ্ক মিলিয়ে নাও', 'Match tuition and deposit amounts to your offer letter'), B('ভিসার টাকার প্রমাণ আলাদা হিসাব', 'Treat visa funds evidence as a separate calculation')],
      link: ['courses.html#cost', B('খরচের হিসাব খোলো', 'Open the cost calculator')],
      mistakes: [B('অন্যের অভিজ্ঞতা শুনে নিয়ম ধরে নেওয়া', 'Assuming the rules from someone else’s experience')] },

    { id: 'attest', icon: 'stamp', phase: 4,
      t: B('কাগজ সত্যায়ন আর অনুবাদ', 'Document attestation and translation'),
      why: B('কিছু প্রতিষ্ঠান বা কাজের জন্য সনদের সত্যায়ন চাওয়া হতে পারে; বাংলা কাগজের ইংরেজি অনুবাদ প্রায় সবসময় লাগে।', 'Some institutions or purposes ask for attested certificates; Bangla documents almost always need English translations.'),
      rules: [['ca', B('কানাডায় পুলিশ সার্টিফিকেটের মতো কাগজ ইংরেজি বা ফরাসিতে না হলে প্রত্যয়িত অনুবাদকের অনুবাদ লাগে।', 'In Canada, documents such as police certificates that are not in English or French need a certified translator’s translation.'), 'caPolice']],
      bd: B('বাংলাদেশে সনদ সত্যায়নের নিয়ম শিক্ষা বোর্ড, বিশ্ববিদ্যালয় আর পররাষ্ট্র মন্ত্রণালয়ের। মন্ত্রণালয়ের সাইট স্ক্রিপ্টে চলে বলে এর ধাপ আর ফি আমরা যাচাই করতে পারিনি। আগে প্রতিষ্ঠান কী চায় জেনে নাও: অনেক বিশ্ববিদ্যালয় সত্যায়ন ছাড়াই ভর্তির আবেদনে স্ক্যান নেয়, পরে মূল কাগজ দেখে।', 'In Bangladesh, attestation is handled by education boards, universities and the Ministry of Foreign Affairs. The ministry’s site runs on scripts, so we could not verify its steps and fees. First find out what your institution wants: many universities take scans for the application and check originals later.'),
      steps: [B('প্রতিষ্ঠানের লিখিত চাহিদা দেখো', 'Read the institution’s written requirement'), B('বানান সব কাগজে পাসপোর্টের সাথে মেলাও', 'Match spellings to your passport on every document')],
      link: ['readiness.html', B('রেডিনেস হাবে কাগজের তালিকা', 'Document list in the Readiness Hub')],
      mistakes: [B('দরকার নেই এমন সত্যায়নে সময় আর টাকা নষ্ট', 'Spending time and money on attestation nobody asked for')] },

    { id: 'arrive', icon: 'plane', phase: 10,
      t: B('পৌঁছানোর পর: ট্যাক্স নম্বর আর কাজের প্রস্তুতি', 'After you arrive: tax numbers and getting ready to work'),
      why: B('পার্ট-টাইম কাজ করতে চাইলে দেশের ট্যাক্স বা সামাজিক নিরাপত্তা নম্বর লাগে।', 'To work part-time you need the country’s tax or social insurance number.'),
      rules: [
        ['au', B('Tax File Number (TFN) আবেদন ফ্রি, অনলাইনে করা যায়, কাগজ পাঠাতে হয় না; সাধারণত ২৮ দিনের মধ্যে অস্ট্রেলিয়ার ঠিকানায় ডাকে আসে।', 'Applying for a Tax File Number (TFN) is free and online, with no documents to send; it usually arrives by post at your Australian address within 28 days.'), 'ato'],
        ['ca', B('অস্থায়ী বাসিন্দার Social Insurance Number (SIN) "9" দিয়ে শুরু হয় আর ইমিগ্রেশন কাগজের সাথে মেয়াদ শেষ হয়। পারমিটে কাজের অনুমতি থাকলে প্রথম SIN-এর আবেদন করো।', 'A temporary resident’s Social Insurance Number (SIN) starts with “9” and expires with your immigration documents. Apply for your first SIN if your permit authorises work.'), 'sin'],
        ['uk', B('যুক্তরাজ্যে থাকলে আর কাজের অধিকার থাকলে National Insurance নম্বরের আবেদন করা যায়। কাজের অধিকার প্রমাণ করতে পারলে নম্বর আসার আগেই কাজ শুরু করা যায়।', 'You can apply for a National Insurance number if you live in the UK and have the right to work. You can start work before it arrives if you can prove your right to work.'), 'ni'],
        ['nz', B('নিউজিল্যান্ডে কাজের জন্য IRD নম্বর লাগে; আবেদনের নিয়ম Inland Revenue-র পেজে।', 'In New Zealand you need an IRD number to work; how to apply is on Inland Revenue’s page.'), 'ird']
      ],
      bd: B('কাজের ঘণ্টার সীমা মানো: দেশের গাইডে প্রতিটা দেশের সীমা আছে। জার্নি প্ল্যানারের "পৌঁছে থিতু হওয়া" পর্বে প্রথম সপ্তাহের ১৩টা কাজের তালিকা আছে।', 'Keep within your work-hour limits: each country’s limit is in the country guide. The Journey Planner’s “Arrival and settling in” phase lists 13 first-week tasks.'),
      steps: [B('ঠিকানা ঠিক হলেই ট্যাক্স নম্বরের আবেদন', 'Apply for the tax number once you have an address'), B('ব্যাংক অ্যাকাউন্ট খোলো', 'Open a bank account'), B('কাজের সীমা লিখে রাখো', 'Write down your work limit')],
      link: ['journey.html#road', B('জার্নি প্ল্যানারে প্রথম সপ্তাহের কাজ', 'First-week tasks in the Journey Planner')],
      mistakes: [B('ভিসার কাজের সীমা পেরিয়ে যাওয়া', 'Going over the visa work limit')] },

    { id: 'refusal', icon: 'refresh', phase: 8,
      t: B('ভিসা রিফিউজ হলে কী করবে', 'If your visa is refused'),
      why: B('রিফিউজাল মানেই শেষ নয়, তবে তাড়াহুড়ো করে আবার আবেদন করলে একই কারণে আবার হতে পারে।', 'A refusal is not the end, but rushing a new application can lead to the same result.'),
      rules: [
        ['uk', B('যুক্তরাজ্যের বাইরে থেকে আবেদন করে রিফিউজ হলে, সিদ্ধান্তের চিঠিতে বলা থাকে administrative review চাওয়া যাবে কি না। চাইলে সিদ্ধান্তের ২৮ দিনের মধ্যে, ফি £৮০; ফল পেতে এখন ১২ মাস বা তার বেশিও লাগতে পারে। নতুন আবেদন করলে রিভিউ বাতিল হয়ে যায়।', 'If you applied outside the UK and were refused, your decision letter says whether you can ask for an administrative review. It must be within 28 days of the decision and costs £80; it can currently take 12 months or more. Making a new application withdraws the review.'), 'ukAr'],
        ['au', B('রিফিউজালের চিঠিতে লেখা থাকে সিদ্ধান্তটা Administrative Review Tribunal (ART)-এ রিভিউ করা যাবে কি না আর কত দিনের মধ্যে। যাবে না লেখা থাকলে কারণগুলো ঠিক করে নতুন আবেদন একমাত্র পথ।', 'Your refusal letter states whether the decision can be reviewed by the Administrative Review Tribunal (ART) and the deadline. If it cannot, a new application that fixes the reasons is the only route.'), 'art']
      ],
      bd: B('চিঠির প্রতিটা কারণ আলাদা করে লেখো, প্রতিটার জন্য নতুন প্রমাণ জোগাড় করো। ব্যক্তিগত আইনি পরামর্শ লাগলে অনুমোদিত বা নিবন্ধিত ইমিগ্রেশন পেশাদারের কাছে যাও; Next Stop Abroad নিবন্ধিত মাইগ্রেশন এজেন্ট নয়।', 'List every reason in the letter and gather new evidence for each. For personal legal advice, go to an authorised or registered immigration professional; Next Stop Abroad is not a registered migration agent.'),
      steps: [B('সিদ্ধান্তের চিঠি মন দিয়ে পড়ো, সময়সীমা লিখে রাখো', 'Read the decision letter and note any deadline'), B('কারণ ধরে ধরে প্রমাণ', 'Evidence for each reason'), B('দরকার হলে অনুমোদিত পেশাদার', 'An authorised professional if needed')],
      mistakes: [B('কারণ না বুঝে একই কাগজে আবার আবেদন', 'Reapplying with the same documents without addressing the reasons'), B('রিভিউ চলাকালীন নতুন আবেদন করে রিভিউ নষ্ট করা (UK)', 'Withdrawing a UK review by making a new application')] }
  ];
  return { SRC, GUIDES, CHECKED: B('২২ ডিসেম্বর ২০২৬', '22 December 2026') };
})();

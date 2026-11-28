/**
 * MD Rasel Hossen - Portfolio Application Scripts
 * Implements:
 * 1. Dynamic Language Switcher (বাংলা ⇄ English) with full reactive translations
 * 2. Dynamic Typewriter Animation for role titles
 * 3. Interactive Skill Tabs & Category Filtering
 * 4. Animated Statistics Counters with IntersectionObserver & numeral localization
 * 5. Floating Quick-Action Dock & Back-to-Top
 * 6. Theme Toggle (Dark/Light) with localStorage persistence
 * 7. One-Click Clipboard Copying & Interactive Toast Notifications
 * 8. CV Printing & Multi-Language Plain-Text Resume Export
 */

// Global State
let currentLang = 'en';
let typewriterTimeout = null;
let typewriterState = {
  textIndex: 0,
  charIndex: 0,
  isDeleting: false,
};

// Comprehensive Localization Dictionary
const translations = {
  en: {
    // Navigation
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_education: 'Education',
    nav_certifications: 'Certifications',
    nav_vision: 'Vision',
    nav_cv: 'CV Preview',
    nav_contact: 'Contact',
    nav_status_badge: 'Available',
    nav_print_cv: 'Print CV',
    lang_btn_text: 'বাংলা',

    // Hero Section
    hero_status: 'Open for Business Operations & Administrative Roles',
    hero_name_prefix: 'MD RASEL',
    hero_name_suffix: 'HOSSEN',
    hero_role_lead: 'Aspiring Entrepreneur &',
    hero_bio: 'Honours student at Dhaka Govt Alia Madrasah, certified in NSDA Computer Operation Level-3, and trained in Small Business Management by As-Sunnah Skill Development Institute. Dedicated to driving enterprise efficiency, disciplined accounting, and ethical operations.',
    hero_cta_cv: 'View & Print CV',
    hero_cta_contact: 'Contact Me',
    hero_cta_call: '01765338338',
    hero_stat_dakhil_label: 'GPA (Dakhil Golden)',
    hero_stat_alim_label: 'GPA (Alim Exam)',
    hero_stat_nsda_label: 'NSDA Certified',
    hero_stat_nsda_val: 'Level-3',
    hero_stat_biz_label: 'As-Sunnah Trained',
    hero_stat_biz_val: 'Business',
    hero_photo_badge_institution: 'Dhaka Govt Alia Madrasah',
    hero_photo_badge_program: 'Honours in Al-Hadith & Islamic Studies',
    hero_photo_tag_nsda: 'NSDA Level-3 Certified',
    hero_photo_tag_ops: 'Business Operations',

    // About Section
    about_eyebrow: 'My Journey & Background',
    about_title: 'Grounded in Ethics, Driven by Operational Discipline',
    about_subtitle: 'From rural roots in Cumilla to academic honors in Dhaka, combining strong personal values with modern computing and enterprise management.',
    about_p1: 'I was born and raised in Korpati, Nangalkot, Cumilla. Early on, I was taught that steadfast honesty, humility, and rigorous discipline form the foundation of any enduring enterprise. This philosophy has shaped every step of my academic and vocational journey.',
    about_p2: 'My academic progression began with distinction at Baytush Sharaf Adarsha Kamil Madrasah (PSC GPA 4.56), followed by standout achievements at Abeda Noor Fazil Madrasah where I earned a Golden GPA 5.00 in Dakhil and GPA 4.71 in Alim. Today, I am pursuing my undergraduate Honours in Al-Hadith & Islamic Studies at the historic Dhaka Govt Alia Madrasah.',
    about_p3: 'Recognizing the demands of today\'s business landscape, I coupled my moral studies with rigorous technical training. I achieved national certification as an NSDA Level-3 Computer Operator, mastered spreadsheet modeling and office automation, and completed professional Small Business Management certification under the As-Sunnah Skill Development Institute.',
    about_quote: '"My mission is to integrate ethical transparency with modern corporate efficiency—bringing precision to bookkeeping, clarity to operations, and high accountability to team goals."',
    about_card1_title: 'High Integrity',
    about_card1_desc: 'Moral clarity, complete transparency in cash handling, and trustworthy record-keeping.',
    about_card2_title: 'NSDA Level-3 IT',
    about_card2_desc: 'Advanced MS Office, spreadsheet data modeling, bilingual typing, and database precision.',
    about_card3_title: 'Business Acumen',
    about_card3_desc: 'Trained in cash flow, expense monitoring, inventory controls, and commercial ethics.',
    about_card4_title: 'Leadership',
    about_card4_desc: 'Classroom teaching, Quran recitation pedagogy, active listening, and punctuality.',

    // Skills Section
    skills_eyebrow: 'Professional Expertise',
    skills_title: 'Core Competencies & Skill Matrix',
    skills_subtitle: 'A balanced profile combining certified technical proficiency, business operations, and organizational leadership.',
    skills_tab_all: 'All Competencies',
    skills_tab_it: 'IT & Computing',
    skills_tab_biz: 'Business & Accounts',
    skills_tab_lead: 'Leadership & Ethics',
    skills_p1_badge: 'NSDA Standard',
    skills_p1_title: 'IT & Computing',
    skills_p1_desc: 'Certified Level-3 Computer Operator under the National Skills Development Authority (NSDA), PMO Bangladesh.',
    skills_p1_item1: 'MS Excel: Formulas, spreadsheets, financial entries, pivot analysis',
    skills_p1_item2: 'MS Word: Advanced formatting, formal contracts, official reporting',
    skills_p1_item3: 'MS PowerPoint: Clean business decks and meeting presentations',
    skills_p1_item4: 'Bilingual Typing: Rapid English and Bangla (Unicode & Bijoy)',
    skills_p1_item5: 'Data Management: Database input, archiving, backup, and cyber safety',
    skills_p2_badge: 'As-Sunnah SDI',
    skills_p2_title: 'Business Operations',
    skills_p2_desc: 'Structured training from As-Sunnah Skill Development Institute covering small enterprise execution and bookkeeping.',
    skills_p2_item1: 'Bookkeeping: Daily cash inflow/outflow, voucher audits, ledger balances',
    skills_p2_item2: 'Operations Support: Office documentation, procurement, and asset logging',
    skills_p2_item3: 'Inventory Control: Stock monitoring, requisition orders, and vendor checks',
    skills_p2_item4: 'Business Planning: Feasibility analysis, margin calculations, cost optimization',
    skills_p2_item5: 'Enterprise Ethics: Truthful representation, customer satisfaction, halal commerce',
    skills_p3_badge: 'Interpersonal',
    skills_p3_title: 'Leadership & Ethics',
    skills_p3_desc: 'Pedagogical experience through Darul Qirat Fultoli Trust teaching appointment and community engagement.',
    skills_p3_item1: 'Pedagogy & Teaching: Appointed instructor for Quranic recitation (Ramadan 2026)',
    skills_p3_item2: 'Clear Communication: Concise written reports and articulate verbal delivery',
    skills_p3_item3: 'Process Reliability: High punctuality, strict confidentiality, and meeting deadlines',
    skills_p3_item4: 'Team Coordination: Facilitating group projects with mutual respect and alignment',
    skills_p3_item5: 'Adaptive Learner: Fast uptake of modern software tools and organizational protocols',

    // Education Timeline
    edu_eyebrow: 'Academic Track Record',
    edu_title: 'Education & Academic Milestones',
    edu_subtitle: 'A continuous record of academic dedication from primary school to undergraduate studies.',
    edu_1_status: 'Current Program (Ongoing)',
    edu_1_time: 'Present',
    edu_1_title: 'Honours (Undergraduate) in Al-Hadith & Islamic Studies',
    edu_1_inst: 'Dhaka Govt Alia Madrasah',
    edu_1_desc: 'Deep study of classical Hadith methodology, jurisprudence, moral ethics, Arabic literature, and critical textual evaluation.',
    edu_2_status: 'Result: GPA 4.71 / 5.00',
    edu_2_time: 'Passing Year: 2025',
    edu_2_title: 'Alim (HSC Equivalent)',
    edu_2_inst: 'Abeda Noor Fazil Madrasah',
    edu_2_desc: 'Achieved high marks across Arabic, Islamic studies, and general academic subjects, demonstrating exceptional dedication.',
    edu_3_status: 'Golden GPA 5.00 / 5.00',
    edu_3_time: 'Passing Year: 2023',
    edu_3_title: 'Dakhil (SSC Equivalent)',
    edu_3_inst: 'Abeda Noor Fazil Madrasah',
    edu_3_desc: 'Secured the highest possible academic score (Golden GPA 5.00), demonstrating exceptional mastery across the secondary curriculum.',
    edu_4_status: 'Status: Passed',
    edu_4_time: 'Passing Year: 2020',
    edu_4_title: 'JDC (Junior Dakhil Certificate)',
    edu_4_inst: 'Abeda Noor Fazil Madrasah',
    edu_4_desc: 'Completed junior secondary education with a solid foundation in languages, mathematics, and ethics.',
    edu_5_status: 'Result: GPA 4.56 / 5.00',
    edu_5_time: 'Passing Year: 2018',
    edu_5_title: 'PSC (Primary Samaponi Certificate)',
    edu_5_inst: 'Baytush Sharaf Adarsha Kamil Madrasah',
    edu_5_desc: 'Outstanding primary school completion with GPA 4.56, initiating a sustained habit of high academic achievement.',

    // Certifications
    cert_eyebrow: 'Recognized Credentials',
    cert_title: 'Professional Certifications & Training',
    cert_subtitle: 'Official national and institutional credentials validating technical competence, business readiness, and leadership.',
    cert_1_tag: 'National Standard',
    cert_1_title: 'National Skills Standard Certificate - Computer Operation Level-3',
    cert_1_inst: 'National Skills Development Authority (NSDA), Prime Minister\'s Office, Bangladesh',
    cert_1_desc: 'Standardized qualification confirming competency in professional document composition, spreadsheet formulas, database maintenance, OS handling, and office workflow automation.',
    cert_2_tag: 'Professional Training',
    cert_2_title: 'Small Business Management Certification',
    cert_2_inst: 'As-Sunnah Skill Development Institute',
    cert_2_desc: 'Practical enterprise curriculum covering business strategy, cash flow management, inventory controls, customer relationship building, and Islamic commercial contracts.',
    cert_3_tag: 'Year: 2025',
    cert_3_title: 'Darul Qirat Intensive Quranic Recitation & Tajweed (6-Month Course)',
    cert_3_inst: 'Darul Qirat Majidiya Fultoli Trust',
    cert_3_desc: 'Completed comprehensive theoretical and practical recitation discipline under traditional sanad frameworks, instilling supreme phonetic accuracy and vocal mastery.',
    cert_4_tag: 'Ramadan 2026',
    cert_4_title: 'Certified Instructor / Teacher Appointment',
    cert_4_inst: 'Darul Qirat Majidiya Fultoli Trust',
    cert_4_desc: 'Official appointment to instruct students during Ramadan 2026, overseeing student progression, recitation evaluation, classroom order, and moral guidance.',

    // Career Vision
    vision_eyebrow: 'Strategic Trajectory',
    vision_title: 'Career Vision & Entrepreneurial Ambition',
    vision_subtitle: 'A phased, disciplined roadmap from corporate operational immersion to building ethical enterprises.',
    vision_p1_badge: 'Phase 1 (Immediate Target)',
    vision_p1_title: 'Corporate Immersion & Operational Mastery',
    vision_p1_desc: 'Secure an active position within a dynamic corporate or growing SME environment in Dhaka. Focus on:',
    vision_p1_item1: 'Executive office administration & multi-department communication',
    vision_p1_item2: 'Bookkeeping, invoice verification, and financial spreadsheet modeling',
    vision_p1_item3: 'Supply chain tracking, vendor relationships, and inventory audits',
    vision_p1_item4: 'Mastering modern ERP workflows, reporting tools, and client coordination',
    vision_p1_goal: 'Goal: Deliver immediate operational value while building real-world corporate muscle.',
    vision_p2_badge: 'Phase 2 (Long-Term Vision)',
    vision_p2_title: 'Building Ethical Commercial Enterprises',
    vision_p2_desc: 'Translate operational expertise, Islamic commercial principles, and modern computing into sustainable businesses in Bangladesh:',
    vision_p2_item1: 'Establishing value-driven SME businesses with transparent accounting',
    vision_p2_item2: 'Creating dignified, fair employment opportunities for energetic youth',
    vision_p2_item3: 'Deploying computerized inventory, cash flow, and logistics systems',
    vision_p2_item4: 'Practicing zero-deception, halal customer service, and community uplift',
    vision_p2_goal: 'Goal: Build self-sustaining, ethical commercial ventures that empower society.',
    vision_quote: '"True success is not merely generating revenue; it is conducting commerce with immaculate honesty, treating employees with dignity, and utilizing computing tools to maximize precision and accountability."',

    // CV Preview
    cv_title: 'Curriculum Vitae (CV)',
    cv_subtitle: 'Review the executive summary below or print directly to clean A4 format.',
    cv_btn_copy: 'Copy CV Text',
    cv_btn_print: 'Print / Save PDF',
    cv_head_name: 'MD RASEL HOSSEN',
    cv_head_title: 'Aspiring Entrepreneur & Business Operations Specialist',
    cv_head_phone_label: 'Phone:',
    cv_head_email_label: 'Email:',
    cv_head_addr_label: 'Permanent Address:',
    cv_head_addr_val: 'Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla, Bangladesh',
    cv_head_current_label: 'Current Residence:',
    cv_head_current_val: 'Dhaka, Bangladesh',
    cv_sec_obj: 'Career Objective',
    cv_obj_text: 'Disciplined, proactive, and detail-oriented candidate with an Honours background in Al-Hadith & Islamic Studies at Dhaka Govt Alia Madrasah, certified in NSDA Computer Operation Level-3, and trained in Small Business Management by As-Sunnah Skill Development Institute. Seeking an operational, accounts assistance, or administrative role where ethical integrity, technical computing precision, and reliable communication will contribute to measurable organizational growth.',
    cv_sec_edu: 'Academic Qualifications',
    cv_th_exam: 'Exam / Degree',
    cv_th_inst: 'Institution',
    cv_th_year: 'Passing Year',
    cv_th_res: 'GPA / Result',
    cv_sec_cert: 'Professional Certifications & Training',
    cv_sec_skills: 'Technical & Operational Competencies',
    cv_sec_personal: 'Personal Information',
    cv_p_nat: 'Bangladeshi',
    cv_p_rel: 'Islam',
    cv_p_dist: 'Cumilla',
    cv_p_mar: 'Single',
    cv_declaration: 'I solemnly declare that all particulars given above are true and accurate.',

    // Contact
    contact_eyebrow: 'Get In Touch',
    contact_title: 'Contact & Direct Connectivity',
    contact_subtitle: 'Reach out for business management opportunities, office administration roles, or professional networking.',
    contact_p1_label: 'Primary Phone',
    contact_p2_label: 'Secondary Phone',
    contact_email_label: 'Email Address',
    contact_addr_label: 'Permanent Address',
    contact_addr_val: 'Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla, Bangladesh.',
    contact_curr_val: 'Current Base: Dhaka, Bangladesh',
    contact_btn_copy: 'Copy',
    contact_wa_btn: 'WhatsApp Chat',
    contact_form_title: 'Send a Direct Message',
    contact_form_subtitle: 'Have an opportunity or inquiry? Send a note directly and I will respond promptly.',
    contact_lbl_name: 'Your Name',
    contact_ph_name: 'e.g. Tariq Ahmed',
    contact_lbl_email: 'Your Email',
    contact_ph_email: 'name@company.com',
    contact_lbl_subject: 'Subject',
    contact_ph_subject: 'e.g. Business Operations Role / Inquiry',
    contact_lbl_msg: 'Message',
    contact_ph_msg: 'Write your message or inquiry here...',
    contact_btn_send: 'Send Message',

    // Footer
    footer_role: 'Aspiring Entrepreneur & Business Operations Specialist | Dhaka, Bangladesh',
    footer_rights: 'All rights reserved.',

    // Floating Dock Tooltips
    dock_call: 'Call',
    dock_wa: 'WhatsApp',
    dock_email: 'Email',
    dock_cv: 'CV',
    dock_lang: 'বাংলা',
  },

  bn: {
    // Navigation
    nav_about: 'পরিচিতি',
    nav_skills: 'দক্ষতা',
    nav_education: 'শিক্ষা',
    nav_certifications: 'সনদসমূহ',
    nav_vision: 'ভিশন',
    nav_cv: 'সিভি প্রিভিউ',
    nav_contact: 'যোগাযোগ',
    nav_status_badge: 'উপলব্ধ',
    nav_print_cv: 'সিভি প্রিন্ট',
    lang_btn_text: 'English',

    // Hero Section
    hero_status: 'ব্যবসায়িক কার্যক্রম ও প্রশাসনিক পদের জন্য প্রস্তুত',
    hero_name_prefix: 'এমডি রাসেল',
    hero_name_suffix: 'হোসেন',
    hero_role_lead: 'উদ্যোক্তা ও',
    hero_bio: 'ঐতিহ্যবাহী ঢাকা সরকারি আলিয়া মাদরাসায় আল-হাদিস ও ইসলামিক স্টাডিজে অনার্স শিক্ষার্থী, এনএসডিএ লেভেল-৩ সার্টিফাইড কম্পিউটার অপারেটর এবং আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট থেকে ক্ষুদ্র ব্যবসায় ব্যবস্থাপনায় প্রশিক্ষিত। প্রাতিষ্ঠানিক দক্ষতা, আর্থিক সততা এবং নৈতিক ব্যবসায়িক কার্যক্রম পরিচালনায় নিবেদিতপ্রাণ।',
    hero_cta_cv: 'সিভি দেখুন ও প্রিন্ট করুন',
    hero_cta_contact: 'যোগাযোগ করুন',
    hero_cta_call: '০১৭৬৫৩৩৮৩৩৮',
    hero_stat_dakhil_label: 'জিপিএ (দাখিল গোল্ডেন)',
    hero_stat_alim_label: 'জিপিএ (আলিম পরীক্ষা)',
    hero_stat_nsda_label: 'এনএসডিএ সনদ',
    hero_stat_nsda_val: 'লেভেল-৩',
    hero_stat_biz_label: 'আস-সুন্নাহ প্রশিক্ষিত',
    hero_stat_biz_val: 'ব্যবস্থাপনা',
    hero_photo_badge_institution: 'ঢাকা সরকারি আলিয়া মাদরাসা',
    hero_photo_badge_program: 'অনার্স (আল-হাদীস ও ইসলামিক স্টাডিজ)',
    hero_photo_tag_nsda: 'এনএসডিএ লেভেল-৩ সনদপ্রাপ্ত',
    hero_photo_tag_ops: 'ব্যবসায়িক কার্যক্রম',

    // About Section
    about_eyebrow: 'আমার জীবনযাত্রা ও পটভূমি',
    about_title: 'নৈতিক আদর্শে অবিচল, ব্যবসায়িক শৃঙ্খলায় আত্মবিশ্বাসী',
    about_subtitle: 'কুমিল্লার নাঙ্গলকোটের গ্রামীণ ভিত্তি থেকে ঢাকার উচ্চশিক্ষা—সততা, কঠোর শ্রম এবং আধুনিক কম্পিউটার দক্ষতার সমন্বয়।',
    about_p1: 'কুমিল্লার নাঙ্গলকোট উপজেলার করপাটি গ্রামে আমার জন্ম ও বেড়ে ওঠা। শৈশব থেকেই সততা, কঠোর নিয়মানুবর্তিতা ও পরিশ্রমের মূল্যবোধ নিয়ে আমি বড় হয়েছি। এই নৈতিক ভিত্তিই আমার জীবনের প্রতিটি পদক্ষেপে চালিকাশক্তি হিসেবে কাজ করে।',
    about_p2: 'আমার শিক্ষাজীবনের শুরুতে বায়তুশ শরফ আদর্শ কামিল মাদরাসা থেকে পিএসসি (জিপিএ ৪.৫৬), পরবর্তীতে আবেদা নূর ফাজিল মাদরাসা থেকে দাখিলে গোল্ডেন জিপিএ ৫.০০ এবং আলিমে জিপিএ ৪.৭১ অর্জন করি। বর্তমানে ঐতিহ্যের ধারক ঢাকা সরকারি আলিয়া মাদরাসায় আল-হাদিস অ্যান্ড ইসলামিক স্টাডিজে অনার্স অধ্যয়নরত আছি।',
    about_p3: 'যুগোপযোগী দক্ষতার প্রয়োজনে জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ (NSDA) থেকে কম্পিউটার অপারেশন লেভেল-৩ পেশাদার সনদ অর্জন করেছি এবং আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট থেকে ক্ষুদ্র ব্যবসায় ব্যবস্থাপনা প্রশিক্ষণ সম্পন্ন করেছি।',
    about_quote: '"আমার লক্ষ্য হলো ইসলামিক নৈতিকতা ও আধুনিক কর্পোরেট শৃঙ্খলার মেলবন্ধন ঘটানো—সততার সাথে নিখুঁত হিসাবরক্ষণ ও সর্বোচ্চ দায়িত্বশীলতার সাথে প্রতিষ্ঠান পরিচালনা করা।"',
    about_card1_title: 'সর্বোচ্চ সততা',
    about_card1_desc: 'আর্থিক লেনদেনে শতভাগ স্বচ্ছতা, আমানতদারি ও নির্ভরযোগ্য হিসাবরক্ষণ।',
    about_card2_title: 'এনএসডিএ লেভেল-৩ আইটি',
    about_card2_desc: 'উন্নত এমএস অফিস, এক্সেল স্প্রেডশিট ডেটা মডেলিং ও দ্রুত দ্বিভাষিক টাইপিং।',
    about_card3_title: 'ব্যবসায়িক বিচক্ষণতা',
    about_card3_desc: 'ক্যাশ ফ্লো ট্র্যাকিং, ইনভেন্টরি নিয়ন্ত্রণ, কস্ট অপটিমাইজেশন ও হালাল বাণিজ্য।',
    about_card4_title: 'নেতৃত্ব ও যোগাযোগ',
    about_card4_desc: 'শ্রেণিকক্ষে শিক্ষাদান, বিশুদ্ধ উচ্চারণ, দায়িত্বশীলতা ও সময়ানুবর্তিতা।',

    // Skills Section
    skills_eyebrow: 'পেশাদার দক্ষতা',
    skills_title: 'মূল দক্ষতা ও কর্মক্ষমতার ম্যাট্রিক্স',
    skills_subtitle: 'কম্পিউটার প্রযুক্তি, ব্যবসায়িক হিসাবরক্ষণ এবং মানবিক নেতৃত্বের একটি সুষম সমন্বয়।',
    skills_tab_all: 'সকল দক্ষতা',
    skills_tab_it: 'আইটি ও কম্পিউটার',
    skills_tab_biz: 'ব্যবসা ও হিসাবরক্ষণ',
    skills_tab_lead: 'নেতৃত্ব ও নৈতিকতা',
    skills_p1_badge: 'জাতীয় মানদণ্ড',
    skills_p1_title: 'আইটি ও কম্পিউটার দক্ষতা',
    skills_p1_desc: 'প্রধানমন্ত্রীর কার্যালয়ের অধীন জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ (NSDA) কর্তৃক লেভেল-৩ সনদপ্রাপ্ত।',
    skills_p1_item1: 'এমএস এক্সেল: অ্যাডভান্সড ফর্মুলা, স্প্রেডশিট, আর্থিক এন্ট্রি ও পিভট টেবিল',
    skills_p1_item2: 'এমএস ওয়ার্ড: প্রাতিষ্ঠানিক ডকুমেন্টেশন, অফিশিয়াল লেটার ও ফরম্যাটিং',
    skills_p1_item3: 'এমএস পাওয়ারপয়েন্ট: পরিচ্ছন্ন ও প্রফেশনাল প্রেজেন্টেশন স্লাইড তৈরি',
    skills_p1_item4: 'দ্বিভাষিক টাইপিং: দ্রুত গতিতে নির্ভুল বাংলা (ইউনিকোড/বিজয়) ও ইংরেজি টাইপিং',
    skills_p1_item5: 'ডেটাবেজ ও নিরাপত্তা: নির্ভুল ডেটা এন্ট্রি, ফাইল ব্যাকআপ ও সাইবার সচেতনতা',
    skills_p2_badge: 'আস-সুন্নাহ এসডিআই',
    skills_p2_title: 'ব্যবসায়িক কার্যক্রম ও হিসাবরক্ষণ',
    skills_p2_desc: 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট থেকে ক্ষুদ্র ব্যবসা পরিচালনা ও হিসাবরক্ষণের বাস্তবমুখী প্রশিক্ষণ।',
    skills_p2_item1: 'বুককিপিং: দৈনন্দিন ক্যাশ ফ্লো ট্র্যাকিং, ভাউচার অডিট ও লেজার ব্যালেন্সিং',
    skills_p2_item2: 'অফিস ম্যানেজমেন্ট: অফিশিয়াল ডকুমেন্টস সংরক্ষণ ও সাপোর্টিং অপারেশন',
    skills_p2_item3: 'ইনভেন্টরি কন্ট্রোল: স্টক মনিটরিং, মালামাল রিকুইজিশন ও সরবরাহকারী সমন্বয়',
    skills_p2_item4: 'ব্যবসায়িক পরিকল্পনা: লাভ-ক্ষতি বিশ্লেষণ ও প্রাতিষ্ঠানিক খরচ নিয়ন্ত্রণ',
    skills_p2_item5: 'বাণিজ্যিক নৈতিকতা: সত্যবাদী লেনদেন, হালাল পরিচালনা ও গ্রাহক সন্তুষ্টি',
    skills_p3_badge: 'নেতৃত্ব ও ব্যক্তিত্ব',
    skills_p3_title: 'নেতৃত্ব, শিক্ষাদান ও যোগাযোগ',
    skills_p3_desc: 'দারুল কিরাত মাজিদীয়া ফুলতলী ট্রাস্টের মাধ্যমে শিক্ষাদান ও সমাজসেবামূলক কাজের অভিজ্ঞতা।',
    skills_p3_item1: 'বিশুদ্ধ তিলাওয়াত ও শিক্ষাদান: দারুল কিরাত ট্রাস্টের সনদপ্রাপ্ত শিক্ষক (রমজান ২০২৬)',
    skills_p3_item2: 'স্পষ্ট যোগাযোগ: সুস্পষ্ট প্রাতিষ্ঠানিক প্রতিবেদন ও নম্র-দৃঢ় উপস্থাপনা',
    skills_p3_item3: 'কঠোর গোপনীয়তা ও সময়নিষ্ঠা: প্রাতিষ্ঠানিক তথ্যের নিরাপত্তা ও ডেডলাইন রক্ষা',
    skills_p3_item4: 'দলগত সমন্বয়: পারস্পরিক সম্মানবোধ বজায় রেখে যৌথ কাজে নেতৃত্ব দান',
    skills_p3_item5: 'দ্রুত শিক্ষণ ক্ষমতা: নতুন সফটওয়্যার ও যেকোনো প্রাতিষ্ঠানিক প্রক্রিয়ায় দ্রুত অভিযোজন',

    // Education Timeline
    edu_eyebrow: 'শিক্ষাজীবনের অগ্রগতি',
    edu_title: 'শিক্ষাগত যোগ্যতা ও ফলাফল',
    edu_subtitle: 'প্রাথমিক সমাপনী থেকে শুরু করে বর্তমান স্নাতক পর্যায় পর্যন্ত অবিচল নিষ্ঠার স্মারক।',
    edu_1_status: 'বর্তমান প্রোগ্রাম (চলমান)',
    edu_1_time: 'বর্তমান',
    edu_1_title: 'অনার্স (স্নাতক) - আল-হাদীস ও ইসলামিক স্টাডিজ',
    edu_1_inst: 'ঢাকা সরকারি আলিয়া মাদরাসা',
    edu_1_desc: 'হাদিস শাস্ত্রের মূলনীতি, ফিকাহ, নৈতিক দর্শন ও আরবি সাহিত্যের গভীর অধ্যয়ন।',
    edu_2_status: 'ফলাফল: জিপিএ ৪.৭১ / ৫.০০',
    edu_2_time: 'পাশের সন: ২০২৫',
    edu_2_title: 'আলিম (এইচএসসি সমমান)',
    edu_2_inst: 'আবেদা নূর ফাজিল মাদরাসা',
    edu_2_desc: 'উচ্চ মাধ্যমিক পর্যায়ে আরবি, মানবিক ও সাধারণ শিক্ষায় গৌরবজনক ফলাফল অর্জন।',
    edu_3_status: 'গোল্ডেন জিপিএ ৫.০০ / ৫.০০',
    edu_3_time: 'পাশের সন: ২০২৩',
    edu_3_title: 'দাখিল (এসএসসি সমমান)',
    edu_3_inst: 'আবেদা নূর ফাজিল মাদরাসা',
    edu_3_desc: 'মাধ্যমিক পরীক্ষায় সর্বোচ্চ ফলাফল (গোল্ডেন জিপিএ ৫.০০) অর্জন করে মেধার স্বাক্ষর।',
    edu_4_status: 'ফলাফল: উত্তীর্ণ',
    edu_4_time: 'পাশের সন: ২০২০',
    edu_4_title: 'জেডিসি (জুনিয়র দাখিল সার্টিফিকেট)',
    edu_4_inst: 'আবেদা নূর ফাজিল মাদরাসা',
    edu_4_desc: 'ভাষাজ্ঞান, গণিত ও নীতিশিক্ষার সুদৃঢ় ভিত্তি গঠনের মাধ্যমে নিম্ন-মাধ্যমিক সমাপনী।',
    edu_5_status: 'ফলাফল: জিপিএ ৪.৫৬ / ৫.০০',
    edu_5_time: 'পাশের সন: ২০১৮',
    edu_5_title: 'পিএসসি (ইবতেদায়ী শিক্ষা সমাপনী)',
    edu_5_inst: 'বায়তুশ শরফ আদর্শ কামিল মাদরাসা',
    edu_5_desc: 'জিপিএ ৪.৫৬ অর্জন করে কৃতিত্বের সাথে প্রাথমিক শিক্ষাজীবন সম্পন্ন।',

    // Certifications
    cert_eyebrow: 'অর্জিত পেশাদার সনদসমূহ',
    cert_title: 'প্রফেশনাল সার্টিফিকেশন ও প্রশিক্ষণ',
    cert_subtitle: 'প্রযুক্তিগত দক্ষতা, ব্যবসায়িক সক্ষমতা ও সামাজিক নেতৃত্বের স্বীকৃতিস্বরূপ অর্জিত সনদ।',
    cert_1_tag: 'জাতীয় মানদণ্ড',
    cert_1_title: 'জাতীয় দক্ষতা মান সনদ - কম্পিউটার অপারেশন লেভেল-৩',
    cert_1_inst: 'জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ (NSDA), প্রধানমন্ত্রীর কার্যালয়, বাংলাদেশ',
    cert_1_desc: 'অফিস ডকুমেন্টেশন, স্প্রেডশিট ডেটা মডেলিং, ডেটাবেজ রক্ষণাবেক্ষণ এবং সিস্টেম অপারেশনের জাতীয় স্বীকৃতি।',
    cert_2_tag: 'পেশাদার প্রশিক্ষণ',
    cert_2_title: 'ক্ষুদ্র ব্যবসায় ব্যবস্থাপনা সনদ',
    cert_2_inst: 'আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট',
    cert_2_desc: 'ব্যবসায়িক কৌশল, আয়-ব্যয় ট্র্যাকিং, ইনভেন্টরি কন্ট্রোল, গ্রাহক সেবা এবং ব্যবসায়িক লেনদেনের ইসলামিক নীতিমালা।',
    cert_3_tag: 'সন: ২০২৫',
    cert_3_title: 'দারুল কিরাত ৬ মাসের নিবিড় তাজবিদ কোর্স',
    cert_3_inst: 'দারুল কিরাত মাজিদীয়া ফুলতলী ট্রাস্ট',
    cert_3_desc: 'বিশুদ্ধ উচ্চারণ, মাখরাজ ও তাজবিদ শাস্ত্রের সনাতন সনদে তিলাওয়াত প্রশিক্ষণ সম্পন্ন।',
    cert_4_tag: 'রমজান ২০২৬',
    cert_4_title: 'সনদপ্রাপ্ত শিক্ষক / প্রশিক্ষক নিয়োগ',
    cert_4_inst: 'দারুল কিরাত মাজিদীয়া ফুলতলী ট্রাস্ট',
    cert_4_desc: 'রমজান ২০২৬-এ ছাত্রদের তাজবিদ প্রশিক্ষণ, তিলাওয়াত মূল্যায়ন ও শ্রেণিকক্ষ পরিচালনার আনুষ্ঠানিক দায়িত্ব।',

    // Career Vision
    vision_eyebrow: 'ভবিষ্যৎ কর্মপরিকল্পনা',
    vision_title: 'ক্যারিয়ার ভিশন ও উদ্যোক্তা লক্ষ্য',
    vision_subtitle: 'কর্পোরেট অপারেশনে নিজেকে শাণিত করে দীর্ঘমেয়াদে নৈতিক বাণিজ্যিক প্রতিষ্ঠান গড়ে তোলার সুনির্দিষ্ট রোডম্যাপ।',
    vision_p1_badge: 'প্রথম ধাপ (তাৎক্ষণিক লক্ষ্য)',
    vision_p1_title: 'কর্পোরেট অভিজ্ঞতা ও অপারেশনাল দক্ষতা অর্জন',
    vision_p1_desc: 'ঢাকার কোনো সম্ভাবনাময় কর্পোরেট বা দ্রুত বর্ধনশীল প্রতিষ্ঠানে দায়িত্ব গ্রহণ। মূল ফোকাস:',
    vision_p1_item1: 'নির্বাহী অফিস প্রশাসন ও আন্তঃবিভাগীয় যোগাযোগ রক্ষা',
    vision_p1_item2: 'বুককিপিং, ইনভয়েস যাচাই ও আর্থিক স্প্রেডশিট প্রস্তুতকরণ',
    vision_p1_item3: 'সাপ্লাই চেইন, সরবরাহকারী সম্পর্ক ও ইনভেন্টরি অডিট',
    vision_p1_item4: 'আধুনিক ইআরপি সফটওয়্যার ও ডেটা রিপোর্টিং প্রক্রিয়ায় পারদর্শিতা অর্জন',
    vision_p1_goal: 'উদ্দেশ্য: তাৎক্ষণিক কার্যকর সেবা প্রদানের পাশাপাশি বাস্তবসম্মত কর্পোরেট অভিজ্ঞতা অর্জন।',
    vision_p2_badge: 'দ্বিতীয় ধাপ (দীর্ঘমেয়াদী ভিশন)',
    vision_p2_title: 'নৈতিক বাণিজ্যিক প্রতিষ্ঠান গড়ে তোলা',
    vision_p2_desc: 'অর্জিত বাস্তব অভিজ্ঞতা, আধুনিক কম্পিউটার দক্ষতা এবং ইসলামিক বাণিজ্যিক নীতিমালার সমন্বয়ে বাংলাদেশে টেকসই ব্যবসা প্রতিষ্ঠা:',
    vision_p2_item1: 'স্বচ্ছ হিসাবরক্ষণ ও জবাবদিহিতা নিশ্চিতকারী এসএমই প্রতিষ্ঠান গঠন',
    vision_p2_item2: 'মেধাবী ও উদ্যমী যুবকদের জন্য সম্মানজনক কর্মসংস্থান সৃষ্টি',
    vision_p2_item3: 'কম্পিউটারাইজড ইনভেন্টরি, ক্যাশ ফ্লো ও লজিস্টিক সিস্টেম বাস্তবায়ন',
    vision_p2_item4: 'শতভাগ হালাল, প্রতারণামুক্ত গ্রাহকসেবা ও সমাজকল্যাণমূলক উদ্যোগ পরিচালনা',
    vision_p2_goal: 'উদ্দেশ্য: আত্মনির্ভরশীল, নৈতিক বাণিজ্যিক প্রতিষ্ঠান গড়ে তুলে অর্থনীতিতে অবদান রাখা।',
    vision_quote: '"প্রকৃত সাফল্য কেবল অর্থ উপার্জনে নয়; বরং পরিপূর্ণ সততা বজায় রেখে ব্যবসা পরিচালনা, কর্মীদের মর্যাদা নিশ্চিত করা এবং আধুনিক প্রযুক্তির সাহায্যে সর্বোচ্চ স্বচ্ছতা রক্ষা করাই আসল সার্থকতা।"',

    // CV Preview
    cv_title: 'কারিকুলাম ভিটা (সিভি)',
    cv_subtitle: 'নিচে পূর্ণাঙ্গ সিভিটি পর্যালোচনা করুন অথবা সরাসরি এ৪ আকারে প্রিন্ট/পিডিএফ সংরক্ষণ করুন।',
    cv_btn_copy: 'সিভি টেক্সট কপি',
    cv_btn_print: 'প্রিন্ট / পিডিএফ সেভ',
    cv_head_name: 'এমডি রাসেল হোসেন',
    cv_head_title: 'উদ্যোক্তা ও ব্যবসায়িক কার্যক্রম বিশেষজ্ঞ',
    cv_head_phone_label: 'ফোন:',
    cv_head_email_label: 'ইমেইল:',
    cv_head_addr_label: 'স্থায়ী ঠিকানা:',
    cv_head_addr_val: 'গ্রাম: করপাটি, ডাকঘর: চোদিয়া বাজার, উপজেলা: নাঙ্গলকোট, জেলা: কুমিল্লা, বাংলাদেশ',
    cv_head_current_label: 'বর্তমান ঠিকানা:',
    cv_head_current_val: 'ঢাকা, বাংলাদেশ',
    cv_sec_obj: 'ক্যারিয়ার অবজেক্টিভ',
    cv_obj_text: 'ঐতিহ্যবাহী ঢাকা সরকারি আলিয়া মাদরাসায় আল-হাদিস ও ইসলামিক স্টাডিজে অনার্স অধ্যয়নরত, জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ (NSDA) কর্তৃক লেভেল-৩ সনদপ্রাপ্ত এবং আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট থেকে ক্ষুদ্র ব্যবসায় ব্যবস্থাপনায় প্রশিক্ষিত একজন উদ্যমী, শৃঙ্খলাপরায়ণ ও বিশ্বস্ত প্রার্থী। যেখানে নৈতিক সততা, আধুনিক কম্পিউটার দক্ষতা ও কার্যকর হিসাবরক্ষণের মাধ্যমে প্রতিষ্ঠানের লক্ষ্য অর্জনে সক্রিয় অবদান রাখা সম্ভব, এমন কোনো ব্যবসায়িক বা প্রশাসনিক দায়িত্বে যোগদানে আগ্রহী।',
    cv_sec_edu: 'শিক্ষাগত যোগ্যতা',
    cv_th_exam: 'পরীক্ষা / ডিগ্রি',
    cv_th_inst: 'শিক্ষা প্রতিষ্ঠান',
    cv_th_year: 'পাশের সন',
    cv_th_res: 'জিপিএ / ফলাফল',
    cv_sec_cert: 'পেশাদার সার্টিফিকেশন ও প্রশিক্ষণ',
    cv_sec_skills: 'প্রযুক্তিগত ও ব্যবসায়িক দক্ষতা',
    cv_sec_personal: 'ব্যক্তিগত তথ্য',
    cv_p_nat: 'বাংলাদেশী',
    cv_p_rel: 'ইসলাম',
    cv_p_dist: 'কুমিল্লা',
    cv_p_mar: 'অবিবাহিত',
    cv_declaration: 'আমি শপথপূর্বক অঙ্গীকার করছি যে উপরে বর্ণিত সকল তথ্য সম্পূর্ণ সত্য ও সঠিক।',

    // Contact
    contact_eyebrow: 'যোগাযোগ করুন',
    contact_title: 'সরাসরি যোগাযোগ ও সংযোগ',
    contact_subtitle: 'ব্যবসায়িক ব্যবস্থাপনা, অফিস প্রশাসন বা প্রফেশনাল নেটওয়ার্কিংয়ের জন্য যোগাযোগ করুন।',
    contact_p1_label: 'প্রাথমিক মোবাইল',
    contact_p2_label: 'দ্বিতীয় মোবাইল',
    contact_email_label: 'ইমেইল ঠিকানা',
    contact_addr_label: 'স্থায়ী ঠিকানা',
    contact_addr_val: 'গ্রাম: করপাটি, ডাকঘর: চোদিয়া বাজার, উপজেলা: নাঙ্গলকোট, জেলা: কুমিল্লা, বাংলাদেশ।',
    contact_curr_val: 'বর্তমান অবস্থান: ঢাকা, বাংলাদেশ',
    contact_btn_copy: 'কপি',
    contact_wa_btn: 'হোয়াটসঅ্যাপ চ্যাট',
    contact_form_title: 'সরাসরি বার্তা পাঠান',
    contact_form_subtitle: 'কোনো প্রস্তাব বা অনুসন্ধান থাকলে সরাসরি বার্তা পাঠান, আমি দ্রুত উত্তর দেব।',
    contact_lbl_name: 'আপনার নাম',
    contact_ph_name: 'উদা: তারিক আহমেদ',
    contact_lbl_email: 'আপনার ইমেইল',
    contact_ph_email: 'name@company.com',
    contact_lbl_subject: 'বিষয়',
    contact_ph_subject: 'উদা: ব্যবসায়িক কাজের প্রস্তাব / অনুসন্ধান',
    contact_lbl_msg: 'বার্তা',
    contact_ph_msg: 'আপনার বার্তা বা প্রস্তাব এখানে লিখুন...',
    contact_btn_send: 'বার্তা পাঠান',

    // Footer
    footer_role: 'উদ্যোক্তা ও ব্যবসায়িক কার্যক্রম বিশেষজ্ঞ | ঢাকা, বাংলাদেশ',
    footer_rights: 'সর্বস্বত্ব সংরক্ষিত।',

    // Floating Dock Tooltips
    dock_call: 'কল',
    dock_wa: 'হোয়াটসঅ্যাপ',
    dock_email: 'ইমেইল',
    dock_cv: 'সিভি',
    dock_lang: 'English',
  }
};

// Typewriter Roles Array
const typewriterData = {
  en: [
    'Aspiring Entrepreneur',
    'Business Operations Specialist',
    'NSDA Certified Computer Operator (Level-3)',
    'Honours Scholar at Dhaka Govt Alia',
    'Office Accounts & Bookkeeping Associate'
  ],
  bn: [
    'উদ্যোক্তা ও ব্যবসায়িক কার্যক্রম বিশেষজ্ঞ',
    'এনএসডিএ লেভেল-৩ সার্টিফাইড কম্পিউটার অপারেটর',
    'ঢাকা সরকারি আলিয়া মাদরাসার শিক্ষার্থী',
    'হিসাবরক্ষণ ও অফিস প্রশাসন সহযোগী',
    'ক্ষুদ্র ব্যবসায় ব্যবস্থাপনা বিশেষজ্ঞ'
  ]
};

// Bengali Number Converter
function toBengaliNumerals(numStr) {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(numStr).replace(/[0-9]/g, digit => bnDigits[digit]);
}

// Portrait switcher (Client Portrait vs Luminous vs Original)
function setPortraitMode(mode) {
  const img = document.getElementById('hero-profile-img');
  const btnClient = document.getElementById('btn-portrait-client');
  const btnLuminous = document.getElementById('btn-portrait-luminous');
  const btnOriginal = document.getElementById('btn-portrait-original');
  if (!img) return;

  const buttons = [btnClient, btnLuminous, btnOriginal].filter(Boolean);
  buttons.forEach(btn => {
    btn.classList.remove('bg-brand-600', 'text-white');
    btn.classList.add('bg-transparent', 'text-slate-600', 'dark:text-slate-300');
  });

  if (mode === 'original') {
    img.src = 'assets/images/profile.jpg';
    if (btnOriginal) {
      btnOriginal.classList.add('bg-brand-600', 'text-white');
      btnOriginal.classList.remove('bg-transparent', 'text-slate-600', 'dark:text-slate-300');
    }
    showToast(currentLang === 'bn' ? 'মূল ছবি প্রদর্শন করা হচ্ছে' : 'Showing original photograph', 'info');
  } else if (mode === 'luminous') {
    img.src = 'assets/images/profile-luminous.png';
    if (btnLuminous) {
      btnLuminous.classList.add('bg-brand-600', 'text-white');
      btnLuminous.classList.remove('bg-transparent', 'text-slate-600', 'dark:text-slate-300');
    }
    showToast(currentLang === 'bn' ? 'আলোকোজ্জ্বল স্টুডিও ব্যাকলাইট পোর্ট্রেট' : 'Showing luminous studio backlight portrait', 'info');
  } else {
    img.src = 'assets/images/profile-client.jpg';
    if (btnClient) {
      btnClient.classList.add('bg-brand-600', 'text-white');
      btnClient.classList.remove('bg-transparent', 'text-slate-600', 'dark:text-slate-300');
    }
    showToast(currentLang === 'bn' ? 'ক্লায়েন্ট পোর্ট্রেট প্রদর্শিত' : 'Showing client portrait', 'info');
  }
}

// Initialization on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initTypewriter();
  initSkillTabs();
  initAnimatedCounters();
  setupMobileMenu();
  setupContactForm();
  setupBackToTop();
  setupSmoothScroll();
  setupInteractiveCards();
  initTimelineCascadeMotion();
});

/**
 * Initialize language from localStorage or default
 */
function initLanguage() {
  const savedLang = localStorage.getItem('lang');
  currentLang = savedLang === 'bn' ? 'bn' : 'en';
  applyLanguage(currentLang, false);

  const langToggles = document.querySelectorAll('.lang-toggle-btn');
  langToggles.forEach(btn => {
    btn.addEventListener('click', toggleLanguage);
  });
}

/**
 * Toggle Language between English and Bengali
 */
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  localStorage.setItem('lang', currentLang);
  applyLanguage(currentLang, true);
  showToast(currentLang === 'bn' ? 'বাংলা ভাষা নির্বাচন করা হয়েছে' : 'Switched to English', 'info');
}

/**
 * Apply Language translations across DOM
 */
function applyLanguage(lang, triggerRerender = true) {
  document.documentElement.lang = lang;
  const dict = translations[lang];
  if (!dict) return;

  // Text content translation
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // HTML content translation
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Placeholder translation
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  // Language display text buttons
  document.querySelectorAll('.lang-display-text').forEach(el => {
    el.textContent = dict.lang_btn_text;
  });

  // Re-start typewriter with appropriate language titles
  initTypewriter();

  // Re-format counters if active
  updateCounterDisplay(lang);
}

/**
 * Dynamic Typewriter Engine
 */
function initTypewriter() {
  if (typewriterTimeout) {
    clearTimeout(typewriterTimeout);
  }
  typewriterState.charIndex = 0;
  typewriterState.isDeleting = false;
  runTypewriter();
}

function runTypewriter() {
  const container = document.getElementById('typewriter-text');
  if (!container) return;

  const roles = typewriterData[currentLang] || typewriterData.en;
  const currentRole = roles[typewriterState.textIndex % roles.length];

  if (typewriterState.isDeleting) {
    typewriterState.charIndex--;
  } else {
    typewriterState.charIndex++;
  }

  container.textContent = currentRole.substring(0, typewriterState.charIndex);

  let typeSpeed = typewriterState.isDeleting ? 40 : 80;

  if (!typewriterState.isDeleting && typewriterState.charIndex === currentRole.length) {
    typeSpeed = 2200; // Pause at end of text
    typewriterState.isDeleting = true;
  } else if (typewriterState.isDeleting && typewriterState.charIndex === 0) {
    typewriterState.isDeleting = false;
    typewriterState.textIndex++;
    typeSpeed = 400; // Pause before typing next title
  }

  typewriterTimeout = setTimeout(runTypewriter, typeSpeed);
}

/**
 * Interactive Skill Tabs & Category Filtering
 */
function initSkillTabs() {
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      // Update button visual styles
      filterBtns.forEach(b => {
        b.classList.remove('bg-brand-600', 'text-white', 'shadow-md', 'dark:bg-brand-600');
        b.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-700');
      });

      btn.classList.add('bg-brand-600', 'text-white', 'shadow-md', 'dark:bg-brand-600');
      btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-700');

      // Filter cards
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/**
 * Animated Statistics Counters
 */
let countersAnimated = false;

function initAnimatedCounters() {
  const statsSection = document.getElementById('stats-container');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.25 });

  observer.observe(statsSection);
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter-val');
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
    const duration = 1600; // ms
    const startTime = performance.now();

    function update(time) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = (easeProgress * target).toFixed(decimals);

      counter.setAttribute('data-current', current);
      counter.textContent = currentLang === 'bn' ? toBengaliNumerals(current) : current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        const finalVal = target.toFixed(decimals);
        counter.setAttribute('data-current', finalVal);
        counter.textContent = currentLang === 'bn' ? toBengaliNumerals(finalVal) : finalVal;
      }
    }

    requestAnimationFrame(update);
  });
}

function updateCounterDisplay(lang) {
  const counters = document.querySelectorAll('.counter-val');
  counters.forEach(counter => {
    const currentVal = counter.getAttribute('data-current') || counter.getAttribute('data-target');
    if (currentVal !== null) {
      counter.textContent = lang === 'bn' ? toBengaliNumerals(currentVal) : currentVal;
    }
  });
}

/**
 * Theme Manager
 */
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeIcons(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeIcons(false);
  }

  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcons(isDark);
  showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled', 'info');
}

function updateThemeIcons(isDark) {
  const themeIcons = document.querySelectorAll('.theme-toggle-icon');
  themeIcons.forEach(icon => {
    if (isDark) {
      icon.className = 'theme-toggle-icon fa-solid fa-sun text-amber-400 text-lg transition-transform duration-300 hover:rotate-45';
    } else {
      icon.className = 'theme-toggle-icon fa-solid fa-moon text-slate-600 text-lg transition-transform duration-300 hover:-rotate-12';
    }
  });
}

/**
 * Mobile Navigation Drawer
 */
function setupMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.innerHTML = '<i class="fa-solid fa-xmark text-xl"></i>';
    } else {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    }
  });

  const navLinks = mobileMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    });
  });
}

/**
 * Copy to Clipboard with toast and button feedback
 */
function copyToClipboard(text, btn) {
  if (!text) return;

  const performCopy = () => {
    showToast(`${currentLang === 'bn' ? 'ক্লিপবোর্ডে কপি করা হয়েছে: ' : 'Copied to clipboard: '} ${text}`, 'success');
    if (btn) {
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `<i class="fa-solid fa-check text-emerald-500 mr-1.5"></i><span>${currentLang === 'bn' ? 'কপি হয়েছে' : 'Copied!'}</span>`;
      btn.classList.add('ring-2', 'ring-emerald-400', 'bg-emerald-50', 'dark:bg-emerald-950/40');
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('ring-2', 'ring-emerald-400', 'bg-emerald-50', 'dark:bg-emerald-950/40');
      }, 2000);
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(performCopy)
      .catch(() => fallbackCopy(text, performCopy));
  } else {
    fallbackCopy(text, performCopy);
  }
}

function fallbackCopy(text, callback) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '-9999px';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    if (callback) callback();
  } catch (err) {
    showToast('Failed to copy text', 'error');
  }
  document.body.removeChild(textArea);
}

/**
 * Print CV
 */
function printCV() {
  window.print();
}

/**
 * Copy Full CV Text (English or Bengali)
 */
function copyFullCV() {
  let cvText = '';
  if (currentLang === 'bn') {
    cvText = `=====================================================
এমডি রাসেল হোসেন
উদ্যোক্তা ও ব্যবসায়িক কার্যক্রম বিশেষজ্ঞ
=====================================================
যোগাযোগ:
- মোবাইল: ০১৭৬৫৩৩৮৩৩৮ / ০১৬০৬২৪৫১৪৭
- ইমেইল: mdraselhossen200568@gmail.com
- স্থায়ী ঠিকানা: গ্রাম: করপাটি, ডাকঘর: চোদিয়া বাজার, উপজেলা: নাঙ্গলকোট, জেলা: কুমিল্লা, বাংলাদেশ
- বর্তমান অবস্থান: ঢাকা, বাংলাদেশ

ক্যারিয়ার অবজেক্টিভ:
ঐতিহ্যবাহী ঢাকা সরকারি আলিয়া মাদরাসায় আল-হাদিস ও ইসলামিক স্টাডিজে অনার্স অধ্যয়নরত, জাতীয় দক্ষতা উন্নয়ন কর্তৃপক্ষ (NSDA) কর্তৃক লেভেল-৩ সনদপ্রাপ্ত এবং আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট থেকে ক্ষুদ্র ব্যবসায় ব্যবস্থাপনায় প্রশিক্ষিত একজন উদ্যমী ও বিশ্বস্ত প্রার্থী। সততা, আধুনিক কম্পিউটার দক্ষতা ও কার্যকর হিসাবরক্ষণের মাধ্যমে প্রতিষ্ঠানের লক্ষ্য অর্জনে সক্রিয় অবদান রাখতে আগ্রহী।

শিক্ষাগত যোগ্যতা:
১. অনার্স (স্নাতক) - আল-হাদীস ও ইসলামিক স্টাডিজ
   - প্রতিষ্ঠান: ঢাকা সরকারি আলিয়া মাদরাসা | অবস্থা: অধ্যয়নরত (চলমান)
২. আলিম (এইচএসসি সমমান)
   - প্রতিষ্ঠান: আবেদা নূর ফাজিল মাদরাসা | পাশের সন: ২০২৫ | ফলাফল: জিপিএ ৪.৭১ / ৫.০০
৩. দাখিল (এসএসসি সমমান)
   - প্রতিষ্ঠান: আবেদা নূর ফাজিল মাদরাসা | পাশের সন: ২০২৩ | ফলাফল: গোল্ডেন জিপিএ ৫.০০ / ৫.০০
৪. জেডিসি (জুনিয়র দাখিল সার্টিফিকেট)
   - প্রতিষ্ঠান: আবেদা নূর ফাজিল মাদরাসা | পাশের সন: ২০২০ | ফলাফল: উত্তীর্ণ
৫. পিএসসি (ইবতেদায়ী শিক্ষা সমাপনী)
   - প্রতিষ্ঠান: বায়তুশ শরফ আদর্শ কামিল মাদরাসা | পাশের সন: ২০১৮ | ফলাফল: জিপিএ ৪.৫৬ / ৫.০০

পেশাদার সার্টিফিকেশন:
- জাতীয় দক্ষতা মান সনদ - কম্পিউটার অপারেশন লেভেল-৩ (NSDA, প্রধানমন্ত্রীর কার্যালয়)
- ক্ষুদ্র ব্যবসায় ব্যবস্থাপনা সনদ (আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউট)
- দারুল কিরাত ৬ মাসের নিবিড় তাজবিদ কোর্স (২০২৫) (দারুল কিরাত মাজিদীয়া ফুলতলী ট্রাস্ট)
- সনদপ্রাপ্ত শিক্ষক / প্রশিক্ষক নিয়োগ (রমজান ২০২৬) (দারুল কিরাত মাজিদীয়া ফুলতলী ট্রাস্ট)

মূল দক্ষতা:
- এমএস এক্সেল (অ্যাডভান্সড ফর্মুলা, পিভট), ওয়ার্ড, পাওয়ারপয়েন্ট
- দ্রুত দ্বিভাষিক টাইপিং (বাংলা ইউনিকোড/বিজয় এবং ইংরেজি)
- বুককিপিং, ক্যাশ ফ্লো ট্র্যাকিং, ইনভেন্টরি কন্ট্রোল ও ভাউচার অডিট
- দলীয় নেতৃত্ব, শ্রেণিকক্ষে শিক্ষাদান, স্পষ্ট প্রাতিষ্ঠানিক যোগাযোগ
=====================================================`;
  } else {
    cvText = `=====================================================
MD RASEL HOSSEN
Aspiring Entrepreneur & Business Operations Specialist
=====================================================
Contact:
- Phone: 01765338338 / 01606245147
- Email: mdraselhossen200568@gmail.com
- Permanent Address: Village: Korpati, Post Office: Chodiya Bazar, Upazila: Nangalkot, District: Cumilla, Bangladesh
- Current Location: Dhaka, Bangladesh

CAREER OBJECTIVE:
Dedicated and detail-oriented professional with an Honours background in Al-Hadith & Islamic Studies at Dhaka Govt Alia Madrasah, certified in NSDA Computer Operation Level-3 and As-Sunnah Small Business Management. Aspiring to apply strong administrative, accounting, and computing competencies in a corporate operations role while working toward building sustainable enterprises.

ACADEMIC QUALIFICATIONS:
1. Honours (Undergraduate) in Al-Hadith & Islamic Studies
   - Institution: Dhaka Govt Alia Madrasah | Status: Currently Studying (Ongoing)
2. Alim (HSC Equivalent)
   - Institution: Abeda Noor Fazil Madrasah | Passing Year: 2025 | Result: GPA 4.71 / 5.00
3. Dakhil (SSC Equivalent)
   - Institution: Abeda Noor Fazil Madrasah | Passing Year: 2023 | Result: GPA 5.00 / 5.00 (Golden)
4. JDC (Junior Dakhil Certificate)
   - Institution: Abeda Noor Fazil Madrasah | Passing Year: 2020 | Result: Passed
5. PSC (Primary Samaponi Certificate)
   - Institution: Baytush Sharaf Adarsha Kamil Madrasah | Passing Year: 2018 | Result: GPA 4.56 / 5.00

PROFESSIONAL CERTIFICATIONS:
- National Skills Standard Certificate - Computer Operation Level-3 (NSDA, PMO Bangladesh)
- Small Business Management Certification (As-Sunnah Skill Development Institute)
- Darul Qirat Intensive Quranic Recitation & Tajweed 6-Month Course (2025)
- Certified Instructor / Teacher (Ramadan 2026)

CORE SKILLS:
- Microsoft Office (Word, Advanced Excel Spreadsheets, PowerPoint)
- Fast bilingual typing (English & Bangla Unicode/Bijoy)
- Basic Accounting, Invoicing, Cash Flow, and Bookkeeping
- Office Administration, Archiving, and Data Integrity
- Team Leadership, Public Speaking & Community Coordination
=====================================================`;
  }

  copyToClipboard(cvText, null);
  showToast(currentLang === 'bn' ? 'সম্পূর্ণ সিভি টেক্সট ক্লিপবোর্ডে কপি হয়েছে!' : 'Full plain-text CV copied to clipboard!', 'success');
}

/**
 * Interactive Toast Notification
 */
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-medium transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto ${
    type === 'success' 
      ? 'bg-emerald-600 text-white' 
      : type === 'error'
      ? 'bg-rose-600 text-white'
      : 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900'
  }`;

  const iconClass = type === 'success' 
    ? 'fa-solid fa-circle-check text-emerald-200' 
    : type === 'error'
    ? 'fa-solid fa-circle-exclamation text-rose-200'
    : 'fa-solid fa-circle-info text-sky-400';

  toast.innerHTML = `
    <i class="${iconClass} text-lg"></i>
    <span class="flex-1">${message}</span>
  `;

  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 2500);
}

/**
 * Contact Form Simulation
 */
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value || 'Guest';
    const message = form.querySelector('[name="message"]')?.value || '';

    if (!name.trim() || !message.trim()) {
      showToast(currentLang === 'bn' ? 'অনুগ্রহ করে আবশ্যক ঘরগুলো পূরণ করুন' : 'Please fill in required fields', 'error');
      return;
    }

    showToast(currentLang === 'bn' 
      ? `ধন্যবাদ, ${name}! আপনার বার্তাটি সফলভাবে গৃহীত হয়েছে।` 
      : `Thank you, ${name}! Your message has been received.`, 'success');
    form.reset();
  });
}

/**
 * Back to Top Floating Button
 */
function setupBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove('opacity-0', 'invisible');
      backToTopBtn.classList.add('opacity-100', 'visible');
    } else {
      backToTopBtn.classList.add('opacity-0', 'invisible');
      backToTopBtn.classList.remove('opacity-100', 'visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Smooth Scrolling with 85px Sticky Header Offset & Clean URL Hash Handling
 */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 85;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Clean hash from URL so it doesn't clutter address bar or cause jumpy renders
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      }
    });
  });
}

/**
 * Interactive Beam Cards Click Pulse Effect
 */
function setupInteractiveCards() {
  document.querySelectorAll('.interactive-beam-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.add('is-active');
      setTimeout(() => card.classList.remove('is-active'), 650);
    });
  });
}

/**
 * Scroll-Driven Cascading Accordion / Telescoping Timeline Motion
 * Downscroll: Cards drop down sequentially with spring physics & 3D tilt
 * Upscroll: Cards retract and tuck back up into one another
 */
function initTimelineCascadeMotion() {
  const container = document.getElementById('timeline-scroll-container');
  if (!container) return;
  const items = container.querySelectorAll('.timeline-cascade-node');
  const progressLine = document.getElementById('timeline-scroll-progress');
  if (!items.length) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    items.forEach(item => {
      const card = item.querySelector('.interactive-beam-card');
      if (card) {
        card.style.opacity = '1';
        card.style.transform = 'none';
      }
    });
    if (progressLine) progressLine.style.height = '100%';
    return;
  }

  let ticking = false;

  function updateCascade() {
    const viewportHeight = window.innerHeight;
    // Dynamic trigger line in lower 78% of viewport
    const triggerOffset = viewportHeight * 0.82;

    items.forEach((item, idx) => {
      const card = item.querySelector('.interactive-beam-card');
      const badge = item.querySelector('.timeline-badge');
      const itemRect = item.getBoundingClientRect();

      // Calculation of scroll progress:
      // Distance from trigger line to the item's top
      const distance = triggerOffset - itemRect.top;
      const transitionRange = Math.max(120, itemRect.height * 0.7);
      const rawProgress = Math.max(0, Math.min(1, distance / transitionRange));

      // Smooth spring-like cubic bezier easing
      const eased = rawProgress < 0.5 
        ? 4 * rawProgress * rawProgress * rawProgress 
        : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

      if (card) {
        // As you scroll down: card drops down from -48px to 0px
        // As you scroll up: card retracts and tucks back up into the card above it
        const translateY = -48 * (1 - eased);
        const scale = 0.94 + 0.06 * eased;
        const opacity = Math.max(0.12, Math.min(1, 0.12 + 0.88 * eased));
        const rotateX = -6 * (1 - eased);

        card.style.transform = `perspective(1000px) translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotateX.toFixed(2)}deg)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.willChange = 'transform, opacity';
      }

      if (badge) {
        const badgeScale = 0.55 + 0.45 * eased;
        badge.style.transform = `scale(${badgeScale.toFixed(2)})`;
        badge.style.opacity = (0.35 + 0.65 * eased).toFixed(2);
        if (eased > 0.85) {
          badge.classList.add('ring-brand-500/60', 'shadow-brand-500/50');
        } else {
          badge.classList.remove('ring-brand-500/60', 'shadow-brand-500/50');
        }
      }
    });

    // Update connecting vertical animated gradient line
    if (progressLine && items.length > 0) {
      const firstItem = items[0].getBoundingClientRect();
      const lastItem = items[items.length - 1].getBoundingClientRect();
      const totalSpan = lastItem.top - firstItem.top + lastItem.height * 0.7;
      const currentScroll = Math.max(0, Math.min(totalSpan, triggerOffset - firstItem.top));
      const linePercent = Math.min(100, Math.max(0, (currentScroll / totalSpan) * 100));
      progressLine.style.height = `${linePercent.toFixed(1)}%`;
    }

    ticking = false;
  }

  // RAF scroll listener for 120fps hardware acceleration
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateCascade);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateCascade);
      ticking = true;
    }
  }, { passive: true });

  // Initial trigger on load
  updateCascade();
}

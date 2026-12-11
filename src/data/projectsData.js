export const PROFILE = {
  wordmark: 'sirawich.com',
  fullName: 'Sirawich Ingkawatcharakul',
  fullNameTh: 'สิรวิชญ์ อิงควัชรกุล',
  nickname: 'Bom',
  nicknameTh: 'บอม',
  location: {
    en: 'Bangkok, Thailand',
    th: 'กรุงเทพมหานคร, ประเทศไทย',
  },
  role: {
    en: 'Digital Transformation | Innovation Driven Problem Solving',
    th: 'การเปลี่ยนผ่านสู่ดิจิทัล | แก้ปัญหาด้วยนวัตกรรมและเทคโนโลยี',
  },
  bioParagraphs: {
    en: [
      "I'm a Digital Innovation graduate with strong interests in AI, data analytics, workflow automation, and digital product development.",
      'My focus is on using technology to solve real problems in organizations and day-to-day work, particularly applying AI and automation to reduce repetitive tasks, streamline processes, and make digital services easier to use.',
      "I'm currently building my skills in data analysis, AI automation, product thinking, and applied technology, with the goal of growing into a role that connects business problems to practical, technology-driven solutions.",
    ],
    th: [
      'ผมเป็นบัณฑิตสาขานวัตกรรมดิจิทัลที่มีความสนใจอย่างลึกซึ้งในด้าน AI, การวิเคราะห์ข้อมูล (Data Analytics), ระบบอัตโนมัติ (Workflow Automation) และการพัฒนาผลิตภัณฑ์ดิจิทัล',
      'จุดมุ่งหมายของผมคือการนำเทคโนโลยีมาแก้ปัญหาที่เกิดขึ้นจริงในองค์กรและการทำงานประจำวัน โดยเฉพาะการประยุกต์ใช้ AI และ Automation เพื่อลดงานซ้ำซ้อน ทำให้กระบวนการทำงานคล่องตัวขึ้น และช่วยให้บริการดิจิทัลใช้งานได้ง่ายขึ้น',
      'ปัจจุบันผมกำลังต่อยอดทักษะด้านการวิเคราะห์ข้อมูล, AI Automation, การคิดเชิงผลิตภัณฑ์ (Product Thinking) และเทคโนโลยีประยุกต์ โดยมีเป้าหมายที่จะเติบโตในบทบาทที่เชื่อมโยงโจทย์ทางธุรกิจเข้ากับโซลูชันเทคโนโลยีที่ใช้งานได้จริง',
    ],
  },
  portrait: '/assets/profile/sirawich-portrait.webp',
  resumePdf: '/Sirawich-Ingkawatcharakul-Resume.pdf',
  email: 'sirawich.ing@gmail.com',
  phone: '(+66) 88-667-6425',
  github: 'https://github.com/Sirawich1101',
  linkedin: 'https://www.linkedin.com/in/sirawich-ingkawatcharakul-a131562b9/',
  facebook: 'https://www.facebook.com/sirawichingg/',
  facebookName: 'Sirawich Ingkawatcharakul',
}

export const CATEGORIES = [
  {
    id: 'all',
    label: { en: 'All Categories', th: 'ทุกหมวดหมู่' },
  },
  {
    id: 'startup',
    label: { en: 'Startup & Health-Tech', th: 'สตาร์ทอัพ & Health-Tech' },
    shortLabel: { en: 'Startup', th: 'สตาร์ทอัพ' },
    description: {
      en: 'The Scanalyze ecosystem: iOS beta app, Cloudflare web app, and interactive mobile prototype.',
      th: 'โปรเจกต์ในเครือ Scanalyze ทั้งแอป iOS, WebApp และตัวต้นแบบ Mobile Prototype',
    },
  },
  {
    id: 'step',
    label: { en: 'CMU STeP Internship', th: 'ฝึกงาน CMU STeP' },
    shortLabel: { en: 'CMU STeP', th: 'ฝึกงาน STeP' },
    description: {
      en: 'Production tools built during my 3-month Digital Transformation internship at CMU STeP.',
      th: 'ระบบที่พัฒนาและใช้งานจริงระหว่างฝึกงานด้าน Digital Transformation 3 เดือนที่ CMU STeP',
    },
  },
  {
    id: 'ai',
    label: { en: 'AI & Automation', th: 'AI & Automation' },
    shortLabel: { en: 'AI & Auto', th: 'AI & ระบบอัตโนมัติ' },
    description: {
      en: 'AI-powered chatbots, vision workflows, and smart travel concept apps.',
      th: 'แชทบอทวิเคราะห์อาหารด้วย AI, Workflow อัตโนมัติ และแอปท่องเที่ยวพลัง AI',
    },
  },
  {
    id: 'web',
    label: { en: 'Web Apps & Fintech', th: 'เว็บแอป & Fintech' },
    shortLabel: { en: 'Web & Fintech', th: 'เว็บ & Fintech' },
    description: {
      en: 'Marketplace prototypes, real-time wealth dashboards, and live currency converters.',
      th: 'แพลตฟอร์มซื้อขายสินค้ามือสอง แดชบอร์ดมูลค่าทรัพย์สิน และแอปแปลงสกุลเงินเรียลไทม์',
    },
  },
  {
    id: 'data',
    label: { en: 'Data & Interactive', th: 'ข้อมูล & อินเทอร์แอกทีฟ' },
    shortLabel: { en: 'Data & Games', th: 'ข้อมูล & เกม' },
    description: {
      en: 'Interactive Thai university employment visualizations and browser games.',
      th: 'งานวิเคราะห์ข้อมูลสถิติบัณฑิตนิติศาสตร์แบบโต้ตอบ และเกม Wordle บนเบราว์เซอร์',
    },
  },
]

export const PROJECTS = [
  {
    slug: 'scanalyze-app',
    title: 'ScanalyzeApp',
    category: 'startup',
    featured: true,
    year: '2025–2026',
    sortYear: 2026,
    role: { en: 'Tech Lead & Co-Creator', th: 'Tech Lead & ผู้ร่วมพัฒนา' },
    award: {
      en: '2nd Runner-up · ICDI Pitching Day 2026',
      th: 'รองชนะเลิศอันดับ 2 · ICDI Pitching Day 2026',
    },
    tagline: {
      en: 'Food-label scanning iOS & web app with NOVA, Nutri-Score, and Green-Score.',
      th: 'แอปสแกนฉลากอาหารบรรจุภัณฑ์ วิเคราะห์ NOVA, Nutri-Score และ Green-Score พร้อมบันทึกมื้ออาหาร',
    },
    description: {
      en: 'A health-tech startup project built to help people understand packaged food in seconds and log actual portions eaten. Combines Open Food Facts barcode lookup with OpenAI vision label analysis for NOVA processing levels, Nutri-Score, Green-Score, and allergen alerts. Tested with 30 CMU students on TestFlight with 86.7% satisfaction (26/30).',
      th: 'โปรเจกต์ Health-Tech Startup ที่ช่วยให้เข้าใจอาหารบรรจุภัณฑ์ได้ในไม่กี่วินาทีและบันทึกปริมาณการกินจริง ผสานฐานข้อมูลบาร์โค้ด Open Food Facts กับ OpenAI Vision เพื่อแสดงคะแนน NOVA, Nutri-Score, Green-Score และแจ้งเตือนสารก่อภูมิแพ้ ทดสอบ Beta บน TestFlight กับนักศึกษา มช. 30 คน โดยมีผู้พึงพอใจและอยากใช้ต่อ 26/30 คน (86.7%)',
    },
    highlights: {
      en: [
        'Led iOS and backend engineering using React Native, Expo, TypeScript, Express, and Supabase.',
        'Integrated OpenAI Vision fallback when a product barcode is missing from Open Food Facts.',
        'Completed competitor research, freemium pricing strategy, and a 3-year financial forecast.',
        'Awarded 2nd Runner-up at ICDI Pitching Day 2026.',
      ],
      th: [
        'รับหน้าที่ Tech Lead พัฒนาแอป iOS และระบบหลังบ้านด้วย React Native, Expo, TypeScript, Express และ Supabase',
        'ผสาน OpenAI Vision วิเคราะห์ฉลากอัตโนมัติในกรณีที่ไม่พบบาร์โค้ดในฐานข้อมูล Open Food Facts',
        'จัดทำแผนธุรกิจ วิเคราะห์คู่แข่ง โมเดลราคา Freemium และประมาณการทางการเงิน 3 ปี',
        'คว้ารางวัลรองชนะเลิศอันดับ 2 ในงาน ICDI Pitching Day 2026',
      ],
    },
    metrics: [
      { value: '30', label: { en: 'CMU TestFlight testers', th: 'ผู้ทดสอบ TestFlight มช.' } },
      { value: '86.7%', label: { en: 'Satisfied (26/30)', th: 'พึงพอใจอยากใช้ต่อ (26/30)' } },
      { value: '24/30', label: { en: 'Tracked meals smoothly', th: 'บันทึกมื้ออาหารได้ดี' } },
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Express', 'Supabase', 'OpenAI API', 'Open Food Facts'],
    cover: '/assets/sites/scanalyze-app.webp',
    liveUrl: 'https://scanalyzewebapp.canalyze-pp.workers.dev',
    testflightUrl: 'https://testflight.apple.com/join/DWEXskHt',
    githubUrl: null,
    orgLogo: '/assets/logos/icdi-cmu.webp',
    orgName: 'ICDI, Chiang Mai University',
    qrCodes: {
      ios: '/assets/scanalyze/qr-ios.svg',
      web: '/assets/scanalyze/qr-web.svg',
    },
    gallery: [
      { src: '/assets/sites/scanalyze-app.webp', caption: { en: 'iOS App Screens — Home, NOVA 4, Nutri-Score C, Green-Score B', th: 'หน้าจอแอป iOS จริง — หน้าหลัก, NOVA 4, Nutri-Score C, Green-Score B' } },
      { src: '/assets/sites/scanalyze-webapp.webp', caption: { en: 'Live Scanalyze WebApp (Cloudflare Workers)', th: 'หน้าเว็บ Scanalyze WebApp จริงบน Cloudflare Workers' } },
      { src: '/assets/pitching/photo1.webp', caption: { en: 'Pitching ScanalyzeApp at ICDI Pitching Day 2026', th: 'นำเสนอ ScanalyzeApp บนเวที ICDI Pitching Day 2026' } },
      { src: '/assets/pitching/photo5.webp', caption: { en: '2nd Runner-up Award — ICDI Pitching Day 2026', th: 'รับรางวัลรองชนะเลิศอันดับ 2 · ICDI Pitching Day 2026' } },
      { src: '/assets/pitching/photo2.webp', caption: { en: 'Q&A Session with Judges', th: 'ช่วงถาม-ตอบกับคณะกรรมการ' } },
    ],
  },
  {
    slug: 'smartmeter',
    title: 'SmartMeter Web App',
    category: 'step',
    featured: true,
    year: '2026',
    sortYear: 2026,
    role: { en: 'Full-Stack & AI Developer (CMU STeP Intern)', th: 'ผู้พัฒนา Full-Stack & AI (ฝึกงาน CMU STeP)' },
    tagline: {
      en: 'AI water-meter OCR web app replacing manual LINE-group logging at CMU STeP.',
      th: 'เว็บแอปอ่านและบันทึกค่ามิเตอร์น้ำอัตโนมัติด้วย AI พร้อมส่งออก Excel สำหรับ CMU STeP',
    },
    description: {
      en: 'Built during my 3-month internship at Science and Technology Park (CMU STeP). Field staff photograph water meters from their phones, OpenAI Vision reads the digits for quick human confirmation, abnormal conditions like leaks or cracked glass are flagged, and records sync to a Supabase dashboard with one-click Excel/CSV export.',
      th: 'พัฒนาขึ้นระหว่างฝึกงาน 3 เดือนที่อุทยานวิทยาศาสตร์และเทคโนโลยี มช. (CMU STeP) เปลี่ยนกระบวนการถ่ายรูปส่งในกลุ่ม LINE แล้วพิมพ์ลง Excel ให้เป็นเว็บแอปบนมือถือ เมื่อถ่ายรูป AI จะอ่านตัวเลขมิเตอร์ให้อัตโนมัติ พร้อมตรวจสอบความถูกต้อง ระบุสภาพมิเตอร์ (เช่น น้ำรั่ว หน้าปัดแตก) และส่งออกไฟล์ CSV/Excel ได้ในคลิกเดียว',
    },
    beforeAfter: {
      before: {
        en: 'Technicians photographed meters, sent images into a LINE group, and staff manually typed digits into Excel.',
        th: 'เจ้าหน้าที่ถ่ายรูปมิเตอร์ ส่งเข้า LINE กลุ่ม แล้วปลายทางเปิดอ่านตัวเลขพิมพ์ลง Excel เอง',
      },
      after: {
        en: 'Snap photo in web app, AI reads digits automatically, human rechecks, saves to Dashboard, exports CSV/Excel.',
        th: 'ถ่ายรูปผ่านเว็บแอป AI อ่านตัวเลขให้อัตโนมัติ ตรวจสอบความถูกต้อง เก็บลง Dashboard กลาง และ Export เป็น Excel/CSV ทันที',
      },
    },
    highlights: {
      en: [
        'Mobile-first frontend in HTML/CSS/Vanilla JS tailored for on-site technicians.',
        'Python backend + OpenAI Vision API for automated water-meter digit extraction.',
        'Supabase database powering filters by location, shift, condition, and recorder.',
      ],
      th: [
        'หน้าเว็บ Mobile-first ด้วย HTML/CSS/Vanilla JS ออกแบบให้เจ้าหน้าที่หน้างานใช้งานง่าย',
        'หลังบ้าน Python + OpenAI Vision API สำหรับอ่านตัวเลขจากภาพถ่ายมิเตอร์น้ำ',
        'ฐานข้อมูล Supabase พร้อม Dashboard กรองตามพื้นที่ รอบเวลา สภาพมิเตอร์ และผู้บันทึก',
      ],
    },
    tech: ['HTML/CSS/JS', 'Python', 'OpenAI Vision API', 'Supabase', 'CSV/Excel Export'],
    cover: '/assets/sites/smartmeter.webp',
    liveUrl: 'https://waterrrrrr.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Waterrrrrr',
    orgLogo: '/assets/logos/cmu-step.webp',
    orgName: 'Science and Technology Park (CMU STeP)',
    gallery: [
      { src: '/assets/sites/smartmeter.webp', caption: { en: 'Live SmartMeter Web App (Vercel)', th: 'หน้าเว็บ SmartMeter จริงบน Vercel' } },
      { src: '/assets/smartmeter/scanning.webp', caption: { en: 'AI Scanning Water Meter Digits', th: 'AI กำลังอ่านค่ามิเตอร์จากภาพถ่าย' } },
      { src: '/assets/smartmeter/result.webp', caption: { en: 'Auto-Read Result (067595)', th: 'ผลลัพธ์การอ่านตัวเลขอัตโนมัติ (067595)' } },
      { src: '/assets/smartmeter/dashboard.webp', caption: { en: 'Centralized Dashboard & Filters', th: 'หน้า Dashboard กลางพร้อมตัวกรอง' } },
      { src: '/assets/smartmeter/csv-export.webp', caption: { en: 'Exported Excel / CSV Report', th: 'ไฟล์ Excel / CSV ที่ส่งออกจากระบบ' } },
    ],
  },
  {
    slug: 'step-document-request',
    title: 'STeP CMU Document System',
    category: 'step',
    featured: true,
    year: '2026',
    sortYear: 2026,
    role: { en: 'AI Automation & Workflow Engineer (CMU STeP)', th: 'วิศวกรระบบ AI Automation (ฝึกงาน CMU STeP)' },
    tagline: {
      en: 'LINE OA, LIFF, and n8n AI Agent workflow for building renovation blueprint approvals.',
      th: 'ระบบขอและอนุมัติแบบแปลนปรับปรุงอาคารผ่าน LINE OA, LIFF และ n8n AI Agent',
    },
    description: {
      en: 'Replaced paper-based building renovation blueprint requests at CMU STeP with three coordinated LINE Official Account channels (Tenant Official, Admin, Engineer), custom LIFF forms for submitting requests and uploading revised blueprints (PDF/DWG/DXF/ZIP), and an n8n + AI Agent backend handling status tracking and initial tenant inquiries.',
      th: 'เปลี่ยนระบบขอเอกสารแบบแปลนแก้ไขอาคารของ CMU STeP จากระบบกระดาษมาเป็น LINE Official Account 3 ช่องทางที่เชื่อมต่อกัน (ผู้เช่าพื้นที่, แอดมิน, วิศวกร) พร้อมหน้าเว็บ LIFF กรอกคำขอ อัปโหลดแบบแปลนที่แก้ไขแล้ว และตรวจสอบสถานะ โดยมี n8n และ AI Agent ช่วยตอบคำถามและแจ้งเตือน SLA อัตโนมัติ',
    },
    beforeAfter: {
      before: {
        en: 'Tenants visited STeP in person, filled paper forms, and had no visibility into approval progress.',
        th: 'ผู้เช่าพื้นที่ต้องติดต่อขอแบบแปลนด้วยตนเอง ใช้กระดาษ และไม่สามารถตรวจสอบสถานะคำขอได้',
      },
      after: {
        en: 'Submit requests and upload blueprints via LINE LIFF anywhere, automated Admin-to-Engineer routing, real-time DOC tracking, and AI Agent support.',
        th: 'ขอเอกสารและส่งแบบแปลนกลับผ่าน LINE LIFF ได้ทุกที่ ส่งต่อแอดมิน-วิศวกรอัตโนมัติ เช็กสถานะด้วยรหัส DOC พร้อม AI Agent ตอบคำถาม',
      },
    },
    highlights: {
      en: [
        'Connected 3 LINE OA channels: STeP CMU Official, STeP CMU Admin, and STeP CMU Engineer.',
        'Built 3-step LIFF request form, revised blueprint uploader, and real-time status lookup.',
        'Orchestrated webhooks, Google Sheets state management, SLA checks, and AI Agent Q&A in n8n.',
      ],
      th: [
        'ออกแบบและเชื่อม LINE OA 3 ช่องทาง: STeP CMU Official, STeP CMU Admin และ STeP CMU Engineer',
        'พัฒนาหน้าเว็บ LIFF 3 ขั้นตอนสำหรับขอเอกสาร อัปโหลดแบบแปลนกลับ และค้นหาสถานะแบบเรียลไทม์',
        'จัดการ Webhook, Google Sheets, ระบบแจ้งเตือน SLA และ AI Agent ตอบคำถามบน n8n',
      ],
    },
    tech: ['n8n', 'LINE Official Account', 'LINE LIFF', 'AI Agent', 'Webhooks', 'Google Sheets'],
    cover: '/assets/sites/step-liff.webp',
    liveUrl: 'https://liff-s-te-p.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/STeP-CMU',
    orgLogo: '/assets/logos/cmu-step.webp',
    orgName: 'Science and Technology Park (CMU STeP)',
    gallery: [
      { src: '/assets/sites/step-liff.webp', caption: { en: 'Live LINE LIFF Blueprint Request Form (Vercel)', th: 'หน้าเว็บ LINE LIFF กรอกคำขอแบบแปลนจริงบน Vercel' } },
      { src: '/assets/step/n8n-workflow-overview.webp', caption: { en: 'n8n Multi-Stage Workflow & AI Agent Architecture', th: 'โครงสร้าง Workflow และ AI Agent บน n8n' } },
      { src: '/assets/docrequest/line-official.webp', caption: { en: 'STeP CMU Official — Tenant Rich Menu', th: 'LINE OA สำหรับผู้เช่าพื้นที่' } },
      { src: '/assets/docrequest/line-admin.webp', caption: { en: 'STeP CMU Admin — 1-Tap Approval', th: 'LINE Admin สำหรับอนุมัติคำขอ' } },
      { src: '/assets/docrequest/line-engineer.webp', caption: { en: 'STeP CMU Engineer — Blueprint Review', th: 'LINE Engineer สำหรับรับงานตรวจแบบแปลน' } },
    ],
  },
  {
    slug: 'pm-workspace',
    title: 'PM Workspace — STeP CMU',
    category: 'step',
    featured: true,
    year: '2026',
    sortYear: 2026,
    role: { en: 'Creator & Project Coordinator', th: 'ผู้พัฒนาและผู้ประสานงานโปรเจกต์' },
    tagline: {
      en: 'Bilingual PMBOK internship workspace tracking SmartMeter and Document System deliverables.',
      th: 'แดชบอร์ดบริหารโครงการฝึกงาน CMU STeP ตามมาตรฐาน PMBOK ครบ 10 ด้าน พร้อม Gantt & WBS',
    },
    description: {
      en: 'A dedicated project management workspace built for my 2026 STeP CMU internship. Tracks active milestones across SmartMeter and the Building Document Request System, overall task completion, Gantt timelines, and interactive PMBOK Knowledge Area tools including WBS, Budget Tracker, and Risk Register.',
      th: 'พื้นที่ทำงานด้าน Project Management ที่พัฒนาขึ้นเองเพื่อใช้บริหารจัดการโปรเจกต์ฝึกงานที่ CMU STeP ปี 2026 ติดตามความคืบหน้าของทั้ง SmartMeter และระบบเอกสารแบบแปลน แสดงสถานะงาน Gantt Chart และเครื่องมือตาม PMBOK 10 Knowledge Areas เช่น WBS, Budget Tracker และ Risk Register',
    },
    highlights: {
      en: [
        'Tracks progress across both active CMU STeP internship systems in one view.',
        'Includes 10 PMBOK Knowledge Area modules: WBS, Gantt Chart, Budget Tracker, Risk Register, and more.',
        'Clean Thai/English operational interface deployed live on Vercel.',
      ],
      th: [
        'ติดตามความคืบหน้าของโปรเจกต์ฝึกงาน CMU STeP ทั้ง 2 ระบบในหน้าเดียว',
        'รวมเครื่องมือบริหารโครงการตาม PMBOK 10 ด้าน เช่น WBS, Gantt Chart, งบประมาณ และความเสี่ยง',
        'หน้าตาใช้งานง่าย รองรับทั้งไทย-อังกฤษ และ deploy ใช้งานจริงบน Vercel',
      ],
    },
    tech: ['HTML/CSS/JS', 'PMBOK Framework', 'Gantt & WBS', 'Vercel'],
    cover: '/assets/sites/pm-workspace.webp',
    liveUrl: 'https://pm-workspace-ashy.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/PM_workspace',
    orgLogo: '/assets/logos/cmu-step.webp',
    orgName: 'Science and Technology Park (CMU STeP)',
    gallery: [
      { src: '/assets/sites/pm-workspace.webp', caption: { en: 'STeP CMU · IQI PM Workspace Dashboard', th: 'หน้าแดชบอร์ด STeP CMU · IQI PM Workspace' } },
    ],
  },
  {
    slug: 'scanalyze-prototype',
    title: 'Scanalyze Mobile Prototype',
    category: 'startup',
    featured: false,
    year: '2025',
    sortYear: 2025,
    role: { en: 'Product Designer & Frontend Developer', th: 'ออกแบบผลิตภัณฑ์และพัฒนา Frontend' },
    tagline: {
      en: 'Bilingual EN/TH interactive mobile UX prototype built ahead of the native iOS app.',
      th: 'ตัวต้นแบบแอปมือถือ Scanalyze สองภาษา (EN/TH) สำหรับทดสอบ UX ก่อนพัฒนาแอป iOS จริง',
    },
    description: {
      en: 'An interactive browser-based mobile prototype of Scanalyze ("Your Smart Food Scanner") translated from Figma into React. Built to validate onboarding, bilingual Thai/English copy, and core pillars (Smart Scanning, NOVA Analysis, Goal Tracking, Privacy First) with real CMU students before native TestFlight development.',
      th: 'ตัวต้นแบบ Interactive Prototype บนเว็บที่แปลงจาก Figma สู่โค้ด React เพื่อทดสอบประสบการณ์ใช้งานจริงกับนักศึกษา มช. ก่อนพัฒนาแอป iOS บน TestFlight รองรับการสลับภาษา EN/TH และจำลองฟีเจอร์หลักทั้ง Smart Scanning, NOVA Analysis, Goal Tracking และ Privacy First',
    },
    highlights: {
      en: [
        'Bilingual EN/TH toggle designed for Thai university users from day one.',
        'Used during early user interviews to validate feature hierarchy before coding React Native.',
      ],
      th: [
        'รองรับสลับภาษา EN/TH สำหรับการทดสอบกับนักศึกษาไทยตั้งแต่ระยะต้นแบบ',
        'ใช้เก็บฟีดแบ็กจริงจากผู้ใช้ก่อนเริ่มพัฒนาแอป React Native',
      ],
    },
    tech: ['Figma', 'React', 'Vite', 'TypeScript', 'Vercel'],
    cover: '/assets/sites/scanalyze-proto.webp',
    liveUrl: 'https://scanalyze-mu.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Scanalyze',
    gallery: [
      { src: '/assets/sites/scanalyze-proto.webp', caption: { en: 'Scanalyze Mobile Prototype — Onboarding & Features', th: 'หน้าจอเริ่มต้นและฟีเจอร์หลักของ Scanalyze Prototype' } },
    ],
  },
  {
    slug: 'ai-food-tracker',
    title: 'AI Food Tracker (LINE)',
    category: 'ai',
    featured: true,
    year: '2025',
    sortYear: 2025,
    role: { en: 'Solo Developer', th: 'ผู้พัฒนาหลัก' },
    tagline: {
      en: 'LINE chatbot estimating calories and macros from meal photos via n8n & Gemini API.',
      th: 'แชทบอท LINE วิเคราะห์แคลอรี่ โปรตีน คาร์บ และไขมันจากรูปถ่ายอาหารทันทีด้วย n8n + Gemini',
    },
    description: {
      en: 'An automated LINE chatbot that lets users snap any meal — from Thai street food like Khao Man Gai to desserts — and immediately returns structured calories, protein, carbohydrates, and fats. Powered end-to-end by n8n webhooks, HTTP binary image retrieval, Google Gemini Vision, and a Structured Output Parser.',
      th: 'แชทบอท LINE อัจฉริยะที่ให้ผู้ใช้ส่งรูปถ่ายอาหาร เช่น ข้าวมันไก่สองอย่าง หรือขนมหวาน แล้วระบบจะวิเคราะห์พร้อมตอบกลับค่าแคลอรี่ โปรตีน คาร์โบไฮเดรต และไขมันทันที เชื่อมต่อครบวงจรด้วย n8n Webhooks, HTTP Request, Google Gemini Vision และ Structured Output Parser',
    },
    highlights: {
      en: [
        'End-to-end automation in n8n connecting LINE Messaging API webhooks with Google Gemini Vision.',
        'Uses an AI Agent node + Structured Output Parser for consistent nutrition formatting.',
        'Tested accurately on local Thai dishes and desserts.',
      ],
      th: [
        'สร้าง Workflow อัตโนมัติบน n8n เชื่อม LINE Messaging API เข้ากับ Google Gemini Vision',
        'ใช้ AI Agent ร่วมกับ Structured Output Parser เพื่อให้ข้อความตอบกลับอ่านง่ายสม่ำเสมอ',
        'ทดสอบใช้งานจริงกับเมนูอาหารไทยและของหวานได้อย่างแม่นยำ',
      ],
    },
    tech: ['n8n', 'Google Gemini API', 'LINE Messaging API', 'Webhooks', 'Structured Output'],
    cover: '/assets/sites/food-tracker.webp',
    liveUrl: null,
    githubUrl: null,
    gallery: [
      { src: '/assets/sites/food-tracker.webp', caption: { en: 'n8n Gemini Workflow & Real LINE Chat Output', th: 'โครงสร้าง Workflow บน n8n และภาพแชท LINE จริง' } },
      { src: '/assets/foodtracker/n8n-gemini.webp', caption: { en: 'Full n8n + Google Gemini Pipeline', th: 'Workflow เต็มบน n8n เชื่อมต่อ Google Gemini' } },
      { src: '/assets/foodtracker/line-chat.webp', caption: { en: 'Real LINE Output (Khao Man Gai & Dessert)', th: 'ผลลัพธ์จริงบน LINE วิเคราะห์ข้าวมันไก่และของหวาน' } },
    ],
  },
  {
    slug: 'second-home',
    title: 'SecondHome',
    category: 'web',
    featured: true,
    year: '2026',
    sortYear: 2026,
    role: { en: 'Frontend Developer', th: 'ผู้พัฒนา Frontend' },
    tagline: {
      en: 'Thai secondhand marketplace prototype with 30+ listings, 8 categories, and checkout flow.',
      th: 'แพลตฟอร์มซื้อขายสินค้ามือสองภาษาไทย ครบทั้งระบบกรอง 8 หมวดหมู่ ตะกร้า และหน้าชำระเงิน',
    },
    description: {
      en: 'A full Thai-language secondhand e-commerce prototype ("ส่งต่อของรัก ในบ้านหลังที่สอง") focused on smooth shopping UX. Features 30+ curated listings across 8 categories (mobiles, computers, fashion, home decor, cameras, books, sports, automotive), sidebar condition/price/location filters, seller ratings, a slide-out cart drawer, and multi-method checkout simulation.',
      th: 'โปรโตไทป์แพลตฟอร์มซื้อขายสินค้ามือสองภาษาไทย ("ส่งต่อของรัก ในบ้านหลังที่สอง") ที่เน้นประสบการณ์การเลือกซื้อที่ลื่นไหล ประกอบด้วยสินค้ากว่า 30 รายการใน 8 หมวดหมู่ ระบบกรองตามสภาพสินค้า ช่วงราคา และพื้นที่ หน้ารายละเอียดผู้ขายและรีวิว ตะกร้าสินค้าแบบ Side Drawer และระบบจำลองการชำระเงินหลายช่องทาง',
    },
    highlights: {
      en: [
        '30+ mock products across 8 categories with instant search and multi-facet sidebar filters.',
        'Product detail view with seller info, condition tags, reviews, and slide-over cart drawer.',
        'Simulated multi-option checkout modal built for smooth Thai e-commerce UX.',
      ],
      th: [
        'รวมสินค้ามากกว่า 30 รายการใน 8 หมวดหมู่ พร้อมค้นหาและตัวกรองด้านข้างแบบเรียลไทม์',
        'หน้ารายละเอียดสินค้าแสดงข้อมูลผู้ขาย คะแนนรีวิว และตะกร้าสินค้าแบบ Side Drawer',
        'จำลองขั้นตอนการสั่งซื้อและชำระเงินครบจบในเว็บเดียว',
      ],
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'E-Commerce UX', 'Vercel'],
    cover: '/assets/sites/second-home.webp',
    liveUrl: 'https://second-home-olive.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Second-home',
    gallery: [
      { src: '/assets/sites/second-home.webp', caption: { en: 'SecondHome — Thai Secondhand Marketplace', th: 'หน้าแรกแพลตฟอร์มซื้อขายสินค้ามือสอง SecondHome' } },
    ],
  },
  {
    slug: 'realtime-wealth',
    title: 'RealTimeWealth',
    category: 'web',
    featured: true,
    year: '2026',
    sortYear: 2026,
    role: { en: 'Solo Developer', th: 'ผู้พัฒนาหลัก' },
    tagline: {
      en: 'Zero-framework live net worth dashboard tracking 111 public figures ($2.6T total).',
      th: 'แดชบอร์ดติดตามมูลค่าทรัพย์สินแบบเรียลไทม์ของบุคคลดัง 111 คน (รวม $2.6T) สร้างด้วย Vanilla JS',
    },
    description: {
      en: 'A lightweight single-file web application presenting the estimated net worth of 111 well-known public figures ($2.6T combined) based on Forbes & Bloomberg 2024–2025 data. Built with zero frameworks and no build step — featuring a live ticker clock, instant search, and 6 category filters (Entrepreneurs, Artists, Football, Celebrities, Athletes, Actors).',
      th: 'เว็บแอปขนาดเบาแบบ Single-file (ไม่ใช้ Framework) ที่นำเสนอมูลค่าทรัพย์สินโดยประมาณของบุคคลมีชื่อเสียง 111 คน (รวมกว่า $2.6 ล้านล้านดอลลาร์) อ้างอิงข้อมูล Forbes & Bloomberg ปี 2024–2025 พร้อมตัวเลขวิ่งแบบเรียลไทม์ ช่องค้นหา และตัวกรอง 6 หมวดหมู่ (ผู้ประกอบการ ศิลปิน นักฟุตบอล เซเลบริตี้ นักกีฬา และนักแสดง)',
    },
    highlights: {
      en: [
        'Built purely in vanilla HTML, CSS, and JavaScript with zero external dependencies.',
        '111 curated profiles across 6 categories with real-time search and detail cards.',
      ],
      th: [
        'พัฒนาด้วย HTML, CSS และ JavaScript ล้วน ไม่พึ่งพา Framework โหลดเร็วมาก',
        'รวบรวมโปรไฟล์ 111 บุคคลดังใน 6 หมวดหมู่ พร้อมค้นหาและกดดูรายละเอียดได้ทันที',
      ],
    },
    tech: ['Vanilla HTML/CSS/JS', 'Data Curation', 'Real-Time UI', 'Vercel'],
    cover: '/assets/sites/realtime-wealth.webp',
    liveUrl: 'https://real-time-wealth.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/RealTimeWealth',
    gallery: [
      { src: '/assets/sites/realtime-wealth.webp', caption: { en: 'RealTimeWealth — Live Billionaire & Public Figure Tracker', th: 'หน้าแดชบอร์ด RealTimeWealth ติดตามมูลค่าทรัพย์สิน 111 บุคคลดัง' } },
    ],
  },
  {
    slug: 'law-graduate-stats',
    title: 'Law Graduate Employment Stats',
    category: 'data',
    featured: true,
    year: '2025',
    sortYear: 2025,
    role: { en: 'Data Visualization Developer', th: 'ผู้พัฒนา Data Visualization' },
    tagline: {
      en: 'Interactive chart comparing 1-year law graduate employment vs. Bar Exam paths across 6 Thai universities.',
      th: 'งานวิเคราะห์ข้อมูลเชิงโต้ตอบ เปรียบเทียบอัตราการได้งานภายใน 1 ปีและเรียนต่อเนติบัณฑิตของ 6 มหาวิทยาลัยไทย',
    },
    description: {
      en: 'An interactive Thai data visualization web app ("สถิติโอกาสการจ้างงานบัณฑิตนิติศาสตร์") comparing 1-year post-graduation employment rates against Bar Exam / further study paths across six major Thai universities (CU, TU, KU, CMU, RU, PSU). Includes stacked horizontal bar charts, university spotlight tabs, and career path breakdowns between judiciary roles and private law firms.',
      th: 'เว็บแอป Data Visualization ภาษาไทย ("สถิติโอกาสการจ้างงานบัณฑิตนิติศาสตร์") เปรียบเทียบสัดส่วนการได้งานภายใน 1 ปี เทียบกับการศึกษาต่อและสอบเนติบัณฑิตของ 6 มหาวิทยาลัยชั้นนำในไทย (จุฬาฯ, ธรรมศาสตร์, เกษตรฯ, มช., รามคำแหง, ม.อ.) พร้อมแท็บเจาะลึกจุดเด่นแต่ละสถาบันและเส้นทางสายตุลาการเทียบกับ Law Firm เอกชน',
    },
    highlights: {
      en: [
        'Compares 6 major Thai universities via clean stacked horizontal bar charts.',
        'Switchable Overview vs. University Spotlight tabs with judiciary and law firm career breakdowns.',
      ],
      th: [
        'เปรียบเทียบสถิติ 6 มหาวิทยาลัยหลักของไทยด้วยกราฟแท่งแนวนอนที่อ่านเข้าใจง่าย',
        'สลับดูได้ทั้งมุมมองภาพรวมและจุดเด่นรายสถาบัน พร้อมข้อมูลเส้นทางอาชีพสายกฎหมาย',
      ],
    },
    tech: ['React', 'Vite', 'Data Visualization', 'Thai UX', 'Vercel'],
    cover: '/assets/sites/law-stats.webp',
    liveUrl: 'https://employment-statistics-of-law-gradua.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Employment-Statistics-of-Law-Graduates',
    gallery: [
      { src: '/assets/sites/law-stats.webp', caption: { en: 'Law Career Stats — 6 Thai Universities Comparison', th: 'กราฟเปรียบเทียบสถิติการจ้างงานบัณฑิตนิติศาสตร์ 6 มหาวิทยาลัยไทย' } },
    ],
  },
  {
    slug: 'travella',
    title: 'Travella',
    category: 'ai',
    featured: true,
    year: '2025',
    sortYear: 2025,
    role: { en: 'UI/UX Designer & Developer', th: 'ออกแบบ UI/UX และพัฒนาเว็บ' },
    tagline: {
      en: 'AI-crafted tourism and personalized travel itinerary mobile web app concept.',
      th: 'แอปพลิเคชันท่องเที่ยวอัจฉริยะที่ช่วยจัดแผนการเดินทางด้วย AI รองรับภาษาไทยและอังกฤษ',
    },
    description: {
      en: 'A mobile-framed AI tourism web app ("Discover Travella Like Never Before") designed in Figma and implemented in React. Showcases an animated launch splash screen, bilingual EN/TH language switch, AI-personalized itinerary positioning, and clean multi-provider sign-in flows (Google, Apple, Email).',
      th: 'แอปพลิเคชันแนวคิดการท่องเที่ยวด้วย AI ที่ออกแบบบน Figma และพัฒนาต่อเป็นเว็บแอปด้วย React มาพร้อมหน้าจอ Splash Screen แอนิเมชัน ปุ่มสลับภาษา EN/TH การนำเสนอแผนเที่ยวที่ออกแบบเฉพาะบุคคลด้วย AI และหน้าล็อกอินที่เรียบง่ายรองรับ Google, Apple และ Email',
    },
    highlights: {
      en: [
        'Translated directly from custom Figma mobile design system into a responsive React + Vite app.',
        'Features bilingual EN/TH support and smooth mobile onboarding flow.',
      ],
      th: [
        'แปลงงานออกแบบมือถือจาก Figma สู่เว็บแอป React + Vite ที่โต้ตอบได้จริง',
        'รองรับภาษาไทย-อังกฤษ และออกแบบโฟลว์การเข้าใช้งานสไตล์แอปมือถือ',
      ],
    },
    tech: ['Figma', 'React', 'Vite', 'Motion UI', 'Vercel'],
    cover: '/assets/sites/travella.webp',
    liveUrl: 'https://travella-khaki.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Travella',
    gallery: [
      { src: '/assets/sites/travella.webp', caption: { en: 'Travella — AI-Crafted Travel App UI', th: 'หน้าจอแอปท่องเที่ยวอัจฉริยะ Travella' } },
    ],
  },
  {
    slug: 'go-to-japan',
    title: 'Go to Japan Update',
    category: 'web',
    featured: false,
    year: '2026',
    sortYear: 2026,
    role: { en: 'Solo Developer (ICDI Fintech)', th: 'ผู้พัฒนาหลัก (ICDI Fintech)' },
    tagline: {
      en: 'Live THB/JPY currency tracker and converter powered by Coinbase public exchange API.',
      th: 'เว็บเช็กเรทและแปลงค่าเงินบาท-เยนแบบเรียลไทม์ เชื่อมข้อมูลสดจาก Coinbase API',
    },
    description: {
      en: 'A clean, single-page THB/JPY currency converter built for an ICDI Fintech portfolio project. Fetches live market rates directly from Coinbase’s public exchange API, supports instant two-way swap between Thai Baht and Japanese Yen, and displays real-time update timestamps in a mobile-friendly card.',
      th: 'เว็บแอปแปลงค่าเงินบาท (THB) และเยนญี่ปุ่น (JPY) สำหรับพอร์ตสาย Fintech ที่ ICDI ดึงอัตราแลกเปลี่ยนตลาดจริงแบบเรียลไทม์จาก Coinbase Public API รองรับการสลับสกุลเงินไป-กลับทันทีพร้อมเวลาอัปเดตล่าสุด ออกแบบให้ใช้งานง่ายบนมือถือสำหรับคนวางแผนเที่ยวญี่ปุ่น',
    },
    highlights: {
      en: [
        'Live exchange rate fetching from Coinbase public API with bidirectional THB/JPY swap.',
        'Minimalist high-contrast fintech UI built for fast travel budgeting.',
      ],
      th: [
        'ดึงอัตราแลกเปลี่ยนสดจาก Coinbase API พร้อมปุ่มสลับสกุลเงิน THB/JPY ทันที',
        'หน้าตาแนว Fintech เรียบคม ใช้งานเร็วสำหรับการคำนวณงบเที่ยวญี่ปุ่น',
      ],
    },
    tech: ['HTML/CSS/JS', 'Coinbase Exchange API', 'Fintech UI', 'Vercel'],
    cover: '/assets/sites/go-to-japan.webp',
    liveUrl: 'https://go-to-japan-update.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/Go-to-Japan-update',
    gallery: [
      { src: '/assets/sites/go-to-japan.webp', caption: { en: 'Go to Japan Update — Live THB to JPY Market Rate', th: 'หน้าจอแปลงค่าเงินบาทเป็นเยนแบบเรียลไทม์ Go to Japan Update' } },
    ],
  },
  {
    slug: 'wordle-by-claude',
    title: 'WordleByClaude',
    category: 'data',
    featured: false,
    year: '2025',
    sortYear: 2025,
    role: { en: 'Creator', th: 'ผู้พัฒนา' },
    tagline: {
      en: 'Dark-themed Wordle puzzle game with full streak tracking and on-screen QWERTY keyboard.',
      th: 'เกมทายคำศัพท์ Wordle ธีมมืด พร้อมระบบสถิติ Win Streak และคีย์บอร์ด QWERTY บนหน้าจอ',
    },
    description: {
      en: 'A polished dark-mode Wordle clone built in the browser. Includes a 5×6 interactive letter grid, color-coded tile feedback, an on-screen QWERTY keyboard synced with physical keyboard input, how-to-play instructions, new game reset, and persistent player stats (Played, Win %, Current Streak, Max Streak).',
      th: 'เกมทายคำศัพท์ 5 ตัวอักษรสไตล์ Wordle ในธีมสีเข้ม เล่นได้ทันทีบนเบราว์เซอร์ มาพร้อมตาราง 5×6 การไฮไลต์สีสถานะตัวอักษร คีย์บอร์ด QWERTY บนหน้าจอที่รองรับทั้งการคลิกและพิมพ์จากคีย์บอร์ดจริง คู่มือการเล่น และระบบเก็บสถิติผู้เล่น (จำนวนเกม, Win %, Streak)',
    },
    highlights: {
      en: [
        'Full 5×6 Wordle game logic with physical + on-screen QWERTY keyboard sync.',
        'Built-in player statistics dashboard tracking games played, win rate, and streaks.',
      ],
      th: [
        'รองรับการเล่นครบทั้งการพิมพ์คีย์บอร์ดจริงและกดคีย์บอร์ดบนหน้าจอ',
        'มีระบบบันทึกสถิติการเล่น เปอร์เซ็นต์ชนะ และสถิติชนะต่อเนื่อง (Streak)',
      ],
    },
    tech: ['JavaScript', 'HTML/CSS', 'Game State Logic', 'Vercel'],
    cover: '/assets/sites/wordle.webp',
    liveUrl: 'https://wordle-by-claude.vercel.app',
    githubUrl: 'https://github.com/Sirawich1101/WordleByClaude',
    gallery: [
      { src: '/assets/sites/wordle.webp', caption: { en: 'WordleByClaude — Dark-Mode Word Puzzle', th: 'หน้าจอเกมทายคำ WordleByClaude' } },
    ],
  },
]

export const INSTITUTIONS = [
  {
    id: 'scb',
    name: { en: 'SCB (Siam Commercial Bank)', th: 'ธนาคารไทยพาณิชย์ (SCB)' },
    role: { en: 'SCB Internship · Software QA Mgmt', th: 'SCB Internship · Software QA' },
    logo: '/assets/logos/scb.svg',
    logoClass: 'h-8 sm:h-9',
  },
  {
    id: 'icdi',
    name: { en: 'ICDI · Chiang Mai University', th: 'ICDI · มหาวิทยาลัยเชียงใหม่' },
    role: { en: 'B.Sc. Digital Innovation (Dec 2026)', th: 'ป.ตรี นวัตกรรมดิจิทัล (จบ ธ.ค. 2026)' },
    logo: '/assets/logos/icdi-cmu.webp',
    logoClass: 'h-9 sm:h-10',
  },
  {
    id: 'step',
    name: { en: 'CMU STeP', th: 'อุทยานวิทยาศาสตร์ฯ มช. (CMU STeP)' },
    role: { en: 'Digital Transformation Intern', th: 'ฝึกงานด้าน Digital Transformation' },
    logo: '/assets/logos/cmu-step.webp',
    logoClass: 'h-9 sm:h-10',
  },
  {
    id: 'sbc16',
    name: { en: 'Singha Biz Course 16', th: 'Singha Biz Course 16' },
    role: { en: 'Selected 1 of 63 Nationwide', th: 'คัดเลือก 1 ใน 63 ทั่วประเทศ' },
    logo: '/assets/logos/singha-sbc16.webp',
    logoClass: 'h-9 sm:h-10 rounded-[4px]',
  },
  {
    id: 'psuwit',
    name: { en: 'PSU Wittayanusorn Surat Thani', th: 'รร. มอ.วิทยานุสรณ์ สุราษฎร์ธานี' },
    role: { en: 'High School · Sci-Math (GPA 3.83)', th: 'มัธยมปลาย วิทย์-คณิต (GPA 3.83)' },
    logo: '/assets/logos/psu-wittayanusorn.webp',
    logoClass: 'h-10 sm:h-11',
  },
]

export const LINKEDIN_POSTS = [
  {
    id: 'cmu-executive-seminar',
    url: 'https://www.linkedin.com/posts/sirawich-ingkawatcharakul-a131562b9_ive-been-assigned-to-plan-the-program-flow-ugcPost-7464588185021370368-2h3k/',
    date: { en: 'May 25, 2026', th: '25 พฤษภาคม 2026' },
    title: {
      en: 'Chiang Mai University Executive Seminar 2026 — Program Flow & Coordination',
      th: 'วางแผนลำดับพิธีการและประสานงานภาพรวม งานสัมมนาผู้บริหาร มช. 2026',
    },
    paragraphs: {
      en: [
        'Assigned to plan the program flow and oversee the overall coordination of the Chiang Mai University Executive Seminar 2026.',
        'Opening Report by Professor Pongruk Sribanditmongkol, M.D., Ph.D., President of Chiang Mai University.',
        'Opening Keynote Address "Global Geopolitical Shifts and Their Impact on Universities" by Professor Dr. Surakiart Sathirathai, Chairman of the Chiang Mai University Council.',
        'Special Keynote Address "Policies of the Ministry of Higher Education, Science, Research and Innovation" by Professor Dr. Yodchanan Wongsawat, Deputy Prime Minister and Minister of MHESI, and Special Lecture "Foresight: The Future of Economy and Education" by Dr. Santitarn Sathirathai.',
      ],
      th: [
        'ได้รับมอบหมายให้วางแผนลำดับกำหนดการ (Program Flow) และดูแลการประสานงานภาพรวมของงาน Chiang Mai University Executive Seminar 2026',
        'ภายในงานประกอบด้วยการกล่าวรายงานเปิดงานโดย ศ.ดร.นพ.พงษ์รักษ์ ศรีบัณฑิตมงคล อธิการบดีมหาวิทยาลัยเชียงใหม่ และปาฐกถาพิเศษจาก ศ.ดร.สุรเกียรติ์ เสถียรไทย นายกสภามหาวิทยาลัยเชียงใหม่',
        'พร้อมการบรรยายพิเศษด้านนโยบายกระทรวง อว. โดย ศ.ดร.ยศชนัน วงศ์สวัสดิ์ รองนายกรัฐมนตรีและรัฐมนตรีว่าการกระทรวง อว. และการบรรยาย "Foresight: The Future of Economy and Education" โดย ดร.สันติธาร เสถียรไทย',
      ],
    },
    photos: [
      { src: '/assets/posts/cmu-executive-seminar-1.webp', caption: { en: 'CMU Executive Seminar 2026 — Main Hall', th: 'บรรยากาศงาน CMU Executive Seminar 2026' } },
      { src: '/assets/posts/cmu-executive-seminar-2.webp', caption: { en: 'Opening Keynote & University Leadership', th: 'ช่วงปาฐกถาเปิดงานและคณะผู้บริหาร' } },
      { src: '/assets/posts/cmu-executive-seminar-3.webp', caption: { en: 'Special Keynote Session', th: 'การบรรยายพิเศษด้านนโยบายและการศึกษา' } },
      { src: '/assets/posts/cmu-executive-seminar-4.webp', caption: { en: 'Foresight: The Future of Economy and Education', th: 'การบรรยาย Foresight: อนาคตเศรษฐกิจและการศึกษา' } },
      { src: '/assets/posts/cmu-executive-seminar-5.webp', caption: { en: 'Event Coordination & Stage Flow', th: 'การประสานงานและควบคุมลำดับงาน' } },
      { src: '/assets/posts/cmu-executive-seminar-6.webp', caption: { en: 'CMU Executive Seminar 2026 Highlights', th: 'ภาพบรรยากาศผู้เข้าร่วมสัมมนา' } },
    ],
  },
  {
    id: 'ai-marketing-training',
    url: 'https://www.linkedin.com/posts/sirawich-ingkawatcharakul-a131562b9_just-wrapped-up-3-days-of-intensive-training-ugcPost-7454763207468027904-JbMC/',
    date: { en: 'April 28, 2026', th: '28 เมษายน 2026' },
    title: {
      en: '3-Day Intensive Training on AI for Marketing & Data (AI-Inter Program)',
      th: 'อบรมเข้มข้น 3 วัน หัวข้อ AI for Marketing & Data (โครงการ AI-Inter Program)',
    },
    paragraphs: {
      en: [
        'Completed 3 days of intensive training on AI for Marketing & Data, organized by AI Skills Training under the AI-Inter Program.',
        'Explored how AI is reshaping marketing strategy and execution, worked hands-on with real tools for content, automation, and customer insights, and exchanged perspectives with entrepreneurs and marketers from different industries.',
      ],
      th: [
        'เข้าร่วมการอบรมเข้มข้น 3 วันในหัวข้อ AI for Marketing & Data จัดโดย AI Skills Training ภายใต้โครงการ AI-Inter Program',
        'ได้เรียนรู้และลงมือปฏิบัติจริงในการนำ AI มาปรับใช้กับกลยุทธ์การตลาด การสร้างคอนเทนต์ ระบบ Automation และการวิเคราะห์ Customer Insights พร้อมแลกเปลี่ยนมุมมองกับผู้ประกอบการและนักการตลาดจากหลากหลายอุตสาหกรรม',
      ],
    },
    photos: [
      { src: '/assets/posts/ai-marketing-training-1.webp', caption: { en: 'AI for Marketing & Data — Intensive Training', th: 'บรรยากาศการอบรม AI for Marketing & Data' } },
      { src: '/assets/posts/ai-marketing-training-2.webp', caption: { en: 'Hands-on AI Tools & Automation Session', th: 'ช่วงเวิร์กชอปลงมือใช้เครื่องมือ AI และ Automation' } },
      { src: '/assets/posts/ai-marketing-training-3.webp', caption: { en: 'Exchanging Perspectives with Entrepreneurs & Marketers', th: 'แลกเปลี่ยนมุมมองกับผู้ประกอบการและนักการตลาด' } },
    ],
  },
]

export const EDUCATION = [
  {
    id: 'cmu-icdi',
    institution: {
      en: 'Chiang Mai University — International College of Digital Innovation (ICDI)',
      th: 'มหาวิทยาลัยเชียงใหม่ — วิทยาลัยนานาชาตินวัตกรรมดิจิทัล (ICDI)',
    },
    degree: {
      en: 'B.Sc. in Digital Innovation',
      th: 'วิทยาศาสตรบัณฑิต สาขานวัตกรรมดิจิทัล (B.Sc. Digital Innovation)',
    },
    period: '2023 – 2026',
    logo: '/assets/logos/icdi-cmu.webp',
    details: {
      en: 'Academic Excellence Award (GPA 3.54, Academic Year 2025). Relevant Courses: Statistical Methods for Data Science, Big Data for Business, Data Structures, Digital Economy.',
      th: 'ได้รับรางวัลเรียนดี (Certificate of Academic Excellence, GPA 3.54 ปีการศึกษา 2025) · รายวิชาที่เกี่ยวข้อง: Statistical Methods for Data Science, Big Data for Business, Data Structures, Digital Economy',
    },
  },
  {
    id: 'psu-wittayanusorn',
    institution: {
      en: 'PSU Wittayanusorn Surat Thani School',
      th: 'โรงเรียน มอ.วิทยานุสรณ์ สุราษฎร์ธานี',
    },
    degree: {
      en: 'High School Diploma — Science and Mathematics Program (GPA 3.83)',
      th: 'มัธยมศึกษาตอนปลาย — แผนการเรียนวิทยาศาสตร์-คณิตศาสตร์ (GPA 3.83)',
    },
    period: '2017 – 2023',
    logo: '/assets/logos/psu-wittayanusorn.webp',
    details: {
      en: 'Foundation in mathematics, scientific analysis, HackVCIS hackathon, and Thailand Social Case Competition.',
      th: 'พื้นฐานคณิตศาสตร์และวิทยาศาสตร์ พร้อมประสบการณ์แข่งขัน HackVCIS และ Thailand Social Case Competition',
    },
  },
]

export const EXPERIENCES = [
  {
    id: 'scb',
    organization: 'Siam Commercial Bank (SCB) — SCB Internship Program',
    organizationTh: 'ธนาคารไทยพาณิชย์ (SCB) — โครงการ SCB Internship Program',
    role: {
      en: 'Incoming Intern · Software QA Management Division (Business Support Solution & QA Function)',
      th: 'นักศึกษาฝึกงาน · ฝ่าย Software QA Management Division (สายงาน Business Support Solution & QA Function)',
    },
    period: {
      en: 'January – April 2027',
      th: 'มกราคม – เมษายน 2027',
    },
    logo: '/assets/logos/scb.svg',
    bullets: {
      en: [
        'SCB Internship Program, assigned to the Software QA Management Division under the Business Support Solution & QA Function.',
        'Focusing on software quality assurance, enterprise testing workflows, and supporting reliable business systems at scale.',
      ],
      th: [
        'โครงการ SCB Internship Program ปฏิบัติงานในฝ่าย Software QA Management Division ภายใต้สายงาน Business Support Solution & QA Function',
        'มุ่งเน้นด้านการประกันคุณภาพซอฟต์แวร์ (Software QA) กระบวนการทดสอบระบบระดับองค์กร และการสนับสนุนระบบงานธุรกิจให้มีประสิทธิภาพและเสถียรภาพ',
      ],
    },
    photos: [],
  },
  {
    id: 'step',
    organization: 'Science and Technology Park (CMU STeP)',
    organizationTh: 'อุทยานวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยเชียงใหม่ (CMU STeP)',
    role: {
      en: 'Digital Transformation & Operations Intern (3 Months)',
      th: 'นักศึกษาฝึกงานด้าน Digital Transformation & Operations (3 เดือน)',
    },
    period: {
      en: 'April – June 2026',
      th: 'เมษายน – มิถุนายน 2026',
    },
    logo: '/assets/logos/cmu-step.webp',
    bullets: {
      en: [
        'Developed SmartMeter Web App (HTML/CSS/JS, Python, OpenAI API, Supabase) to automate water meter readings & Excel exports.',
        'Engineered the Building Document Request System using LINE OA, LIFF, n8n, and an AI Agent.',
        'Monitored campus Solar Cell systems and learned facility operations (Chiller Systems, renovation workflows, procurement).',
        'Supported CMU Executive Seminar 2026 and practiced 3D printing, Arduino, and CNC at THE BRICK FABLAB.',
      ],
      th: [
        'พัฒนา SmartMeter Web App (HTML/CSS/JS, Python, OpenAI API, Supabase) อ่านและบันทึกค่ามิเตอร์น้ำอัตโนมัติ',
        'พัฒนาระบบขอเอกสารแบบแปลนแก้ไขอาคารผ่าน LINE OA, LIFF, n8n และ AI Agent',
        'ตรวจเช็กและติดตามระบบ Solar Cell พร้อมเรียนรู้ระบบ Chiller งานปรับปรุงอาคาร และงานจัดซื้อจัดจ้าง',
        'สนับสนุนงาน CMU Executive Seminar 2026 และใช้งาน 3D Printing, Arduino และ CNC ที่ THE BRICK FABLAB',
      ],
    },
    photos: [
      { src: '/assets/step/solar-rooftop.webp', caption: { en: 'Solar Cell Rooftop Monitoring at CMU STeP', th: 'ตรวจเช็กระบบ Solar Cell บนดาดฟ้า CMU STeP' } },
      { src: '/assets/step/chiller-inspection.webp', caption: { en: 'Chiller & Facility Systems Inspection', th: 'ลงพื้นที่เรียนรู้ระบบ Chiller และอาคาร' } },
      { src: '/assets/step/n8n-workflow-overview.webp', caption: { en: 'n8n AI Automation Workflows', th: 'พัฒนา Workflow อัตโนมัติบน n8n' } },
      { src: '/assets/step/campus-map.webp', caption: { en: 'STeP Facility Mapping', th: 'สำรวจพื้นที่และอาคาร CMU STeP' } },
    ],
  },
  {
    id: 'sbc16',
    organization: 'Singha Biz Course 16 (SBC16) — Singha Corporation',
    organizationTh: 'Singha Biz Course 16 (SBC16) — บริษัท สิงห์ คอร์เปอเรชั่น',
    role: {
      en: 'Bootcamp Participant · Central #2 (1 of 63 Nationwide)',
      th: 'ผู้เข้าร่วม Bootcamp · ภาคกลาง #2 (คัดเลือก 1 ใน 63 ทั่วประเทศ)',
    },
    period: {
      en: 'February 2026',
      th: 'กุมภาพันธ์ 2026',
    },
    logo: '/assets/logos/singha-sbc16.webp',
    bullets: {
      en: [
        'Selected as 1 of 63 university students nationwide for Singha Corporation’s competitive business bootcamp.',
        'Developed and pitched business ideas with cross-university teams under the theme "Beyond Boundaries".',
      ],
      th: [
        'ได้รับคัดเลือกเป็น 1 ใน 63 นักศึกษาจากมหาวิทยาลัยทั่วประเทศ เข้าร่วม Bootcamp โดยบริษัท สิงห์ คอร์เปอเรชั่น',
        'ทำงานร่วมกับทีมต่างมหาวิทยาลัยเพื่อพัฒนาและนำเสนอแนวคิดธุรกิจภายใต้แนวคิด "Beyond Boundaries"',
      ],
    },
    photos: [
      { src: '/assets/sbc16/photo1.webp', caption: { en: 'Singha Biz Course 16 · Bootcamp Central #2', th: 'ภาพรวม Singha Biz Course 16 · Central #2' } },
      { src: '/assets/sbc16/photo2.webp', caption: { en: 'Team Pitching — Beyond Boundaries', th: 'นำเสนอไอเดียธุรกิจบนเวที Beyond Boundaries' } },
      { src: '/assets/sbc16/photo3.webp', caption: { en: 'Cross-University Workshop', th: 'เวิร์กชอปวางแผนธุรกิจร่วมกับทีม' } },
      { src: '/assets/sbc16/photo4.webp', caption: { en: 'Group 7 Team Collaboration', th: 'บรรยากาศทีม Group 7' } },
    ],
  },
  {
    id: 'musicclub',
    organization: 'ICDI Faculty Music Club — Chiang Mai University',
    organizationTh: 'ชมรมดนตรี วิทยาลัยนานาชาตินวัตกรรมดิจิทัล (ICDI)',
    role: {
      en: 'Club President',
      th: 'ประธานชมรมดนตรีคณะ',
    },
    period: {
      en: 'June 2024 – March 2026',
      th: 'มิถุนายน 2024 – มีนาคม 2026',
    },
    logo: '/assets/logos/icdi-cmu.webp',
    bullets: {
      en: [
        'Led and organized 10+ live music events and festivals including ICDI I-WOW.',
        'Managed rehearsal schedules, stage coordination, and club operations across two academic years.',
      ],
      th: [
        'เป็นผู้นำจัดกิจกรรมดนตรีและงานเทศกาลคณะไม่น้อยกว่า 10 กิจกรรม รวมถึงงาน ICDI I-WOW',
        'บริหารสมาชิก ตารางซ้อม และการประสานงานหน้าเวทีตลอด 2 ปีการศึกษา',
      ],
    },
    photos: [
      { src: '/assets/musicclub/photo1.webp', caption: { en: 'Live Performance at ICDI I-WOW', th: 'แสดงสดบนเวทีงาน ICDI I-WOW' } },
      { src: '/assets/musicclub/photo2.webp', caption: { en: 'Stage Coordination & Hosting', th: 'กิจกรรมและการประสานงานบนเวที' } },
      { src: '/assets/musicclub/photo3.webp', caption: { en: 'Campus Outdoor Music Night', th: 'งานดนตรีกลางแจ้งของคณะ' } },
      { src: '/assets/musicclub/photo4.webp', caption: { en: 'Audience & Community Moments', th: 'บรรยากาศผู้ร่วมงาน' } },
    ],
  },
]

export const SKILLS = [
  {
    category: { en: 'AI & Workflow Automation', th: 'AI และระบบอัตโนมัติ' },
    items: ['n8n', 'OpenAI API', 'Google Gemini API', 'Claude', 'AI Agents', 'LINE OA & LIFF', 'Webhooks'],
  },
  {
    category: { en: 'App & Web Development', th: 'พัฒนาแอปพลิเคชันและเว็บไซต์' },
    items: ['React Native', 'Expo', 'React & Vite', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Express.js', 'Supabase', 'Git/GitHub'],
  },
  {
    category: { en: 'Data & Business Analysis', th: 'ข้อมูลและการวิเคราะห์ธุรกิจ' },
    items: ['Python', 'SQL', 'R Programming', 'Excel', 'Google Sheets', 'Data Visualization', 'Financial Forecasting'],
  },
  {
    category: { en: 'Design, Prototyping & Languages', th: 'ออกแบบ, Prototyping และภาษา' },
    items: ['Figma', 'Canva', 'Affinity', '3D Printing / Arduino / CNC', 'Thai (Native)', 'English (Upper-Intermediate)'],
  },
]

export const CERTIFICATES = [
  {
    id: 'cmu-academic-excellence',
    title: {
      en: 'Certificate of Academic Excellence (GPA 3.54)',
      th: 'เกียรติบัตรเรียนดี (Certificate of Academic Excellence, GPA 3.54)',
    },
    issuer: {
      en: 'Chiang Mai University · ICDI',
      th: 'มหาวิทยาลัยเชียงใหม่ · วิทยาลัยนานาชาตินวัตกรรมดิจิทัล (ICDI)',
    },
    date: { en: 'Mar 2026', th: 'มี.ค. 2026' },
    image: '/assets/certificates/cert-academic-excellence.webp',
  },
  {
    id: 'first-step-2026',
    title: {
      en: 'First STeP 2026 Internship Certificate',
      th: 'เกียรติบัตรโครงการฝึกงาน First STeP 2026',
    },
    issuer: {
      en: 'Science and Technology Park (CMU STeP)',
      th: 'อุทยานวิทยาศาสตร์และเทคโนโลยี มช. (CMU STeP)',
    },
    date: { en: 'Jun 2026', th: 'มิ.ย. 2026' },
    image: '/assets/certificates/cert-first-step-2026.webp',
  },
  {
    id: 'sbc16-cert',
    title: {
      en: 'Singha Biz Course 16 Bootcamp',
      th: 'ประกาศนียบัตร Singha Biz Course 16 Bootcamp',
    },
    issuer: {
      en: 'Singha Corporation',
      th: 'บริษัท สิงห์ คอร์เปอเรชั่น',
    },
    date: { en: 'Feb 2026', th: 'ก.พ. 2026' },
    image: '/assets/certificates/cert1.webp',
  },
  {
    id: 'datarockie-cert',
    title: {
      en: 'Data Science Bootcamp 12',
      th: 'ประกาศนียบัตร Data Science Bootcamp 12',
    },
    issuer: {
      en: 'DataRockie School',
      th: 'DataRockie School',
    },
    date: { en: 'Feb 2026', th: 'ก.พ. 2026' },
    image: '/assets/certificates/cert2.webp',
  },
  {
    id: 'gemini-student',
    title: {
      en: 'Gemini Certified Student (University)',
      th: 'ใบรับรอง Gemini Certified Student (ระดับมหาวิทยาลัย)',
    },
    issuer: {
      en: 'Google for Education',
      th: 'Google for Education',
    },
    date: { en: 'Nov 2025 – Nov 2028', th: 'พ.ย. 2025 – พ.ย. 2028' },
    image: '/assets/certificates/cert3.webp',
  },
  {
    id: 'gemini-educator',
    title: {
      en: 'Gemini Certified Educator',
      th: 'ใบรับรอง Gemini Certified Educator',
    },
    issuer: {
      en: 'Google for Education',
      th: 'Google for Education',
    },
    date: { en: 'Sep 2025 – Sep 2028', th: 'ก.ย. 2025 – ก.ย. 2028' },
    image: '/assets/certificates/cert4.webp',
  },
  {
    id: 'tscc-cert',
    title: {
      en: 'Thailand Social Case Competition',
      th: 'เกียรติบัตรการแข่งขัน Thailand Social Case Competition',
    },
    issuer: {
      en: 'AIESEC in Thailand',
      th: 'AIESEC ประเทศไทย',
    },
    date: { en: 'Jul 2022', th: 'ก.ค. 2022' },
    image: '/assets/certificates/cert5.webp',
  },
  {
    id: 'hackvcis-cert',
    title: {
      en: 'HackVCIS Global Online Hackathon',
      th: 'เกียรติบัตร HackVCIS Global Online Hackathon',
    },
    issuer: {
      en: 'Varee Chiang Mai International School',
      th: 'โรงเรียนวารีเชียงใหม่อินเตอร์เนชั่นแนล',
    },
    date: { en: 'Mar 2022', th: 'มี.ค. 2022' },
    image: '/assets/certificates/cert6.webp',
  },
]

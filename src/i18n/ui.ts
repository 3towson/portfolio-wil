/**
 * Every UI string on the site, in both languages.
 *
 * `th` is the reference dictionary. `en` must have exactly the same keys:
 * a missing key or an extra key is a type error in `astro check`.
 */

export const languages = {
  th: 'ภาษาไทย',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'th';

const th = {
  'skip.toContent': 'ข้ามไปที่เนื้อหา',
  'nav.label': 'เมนูหลัก',
  'nav.projects': 'ผลงาน',
  'nav.about': 'เกี่ยวกับ',

  'lang.short': 'ไทย',
  'theme.isLight': 'ธีมสว่าง (กดเพื่อสลับเป็นธีมมืด)',
  'theme.isDark': 'ธีมมืด (กดเพื่อสลับเป็นธีมสว่าง)',

  'footer.email': 'อีเมล',

  'home.description':
    'ภานุวัฒน์ ธรรมรักษา (Phanuwat Thammaruksa) นักศึกษา MMIT มหาวิทยาลัยเชียงใหม่ งานด้านระบบธุรกิจ ERP ข้อมูล และการพัฒนาแอปพลิเคชัน',
  'home.lead':
    'นักศึกษา MMIT มหาวิทยาลัยเชียงใหม่ สนใจงานที่เชื่อมความต้องการทางธุรกิจเข้ากับระบบที่ใช้งานได้จริง ทั้งการวิเคราะห์ระบบ ERP งานข้อมูล และการพัฒนาแอปพลิเคชัน',
  'home.facts.study': 'กำลังเรียน',
  'home.facts.lookingFor': 'กำลังหา',
  'home.facts.internship': 'ที่ฝึกงาน 10 เดือน',
  'home.facts.areas': 'สายงานที่สนใจ',
  'home.facts.areasValue': 'business / system analysis, ERP, data, software development',

  'projects.title': 'ผลงาน',
  'projects.description': 'รวมผลงานด้านระบบธุรกิจ ข้อมูล และแอปพลิเคชันของภานุวัฒน์ ธรรมรักษา',
  'projects.lead': 'งานด้านระบบธุรกิจ ข้อมูล และแอปพลิเคชัน จากรายวิชาที่เรียน',
  'projects.inProgress': 'กำลังพัฒนา',
  'projects.tech': 'เครื่องมือที่ใช้',
  'projects.link.demo': 'ทดลองใช้',
  'projects.link.store': 'Google Play',
  'projects.link.video': 'วิดีโอ',
  'projects.link.code': 'ซอร์สโค้ด',
  'projects.readMore': 'อ่านรายละเอียด',
  'projects.back': 'ผลงานทั้งหมด',
  'projects.updated': 'อัปเดตล่าสุด',
  'projects.links': 'ลิงก์',
  'projects.role': 'บทบาท',

  'about.title': 'เกี่ยวกับ',
  'about.description': 'การศึกษา ทักษะ การอบรม และภาษาของภานุวัฒน์ ธรรมรักษา',
  'about.lead':
    'เรียนด้านการจัดการและเทคโนโลยีสารสนเทศ สนใจงานที่ต้องเข้าใจทั้งกระบวนการทางธุรกิจและระบบที่รองรับ',
  'about.education': 'การศึกษา',

  'education.period': '2024 – คาดว่าจบ 2028',
  'education.gpax': 'GPAX',
  'education.majorGpa': 'เกรดเฉลี่ยวิชาเอก',

  'about.skills': 'ทักษะ',
  'about.languages': 'ภาษา',
  'about.languagesValue': 'ไทย (ภาษาแม่), อังกฤษ (ระดับกลาง)',

  'about.training': 'การอบรม',
  'resume.download': 'ดาวน์โหลด Resume (PDF ภาษาอังกฤษ)',
  'training.view': 'ดูเกียรติบัตร',
  'training.code': 'รหัสเกียรติบัตร',

  'notFound.title': 'ไม่พบหน้านี้',
  'notFound.body': 'ลิงก์อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว',
  'notFound.home': 'กลับหน้าแรก',
} as const;

export type UIKey = keyof typeof th;

const en: Record<UIKey, string> = {
  'skip.toContent': 'Skip to content',
  'nav.label': 'Main',
  'nav.projects': 'Projects',
  'nav.about': 'About',

  'lang.short': 'EN',
  'theme.isLight': 'Light theme (switch to dark)',
  'theme.isDark': 'Dark theme (switch to light)',

  'footer.email': 'Email',

  'home.description':
    'Phanuwat Thammaruksa, MMIT student at Chiang Mai University working on business systems, ERP, data and application development.',
  'home.lead':
    'MMIT student at Chiang Mai University, working where business requirements meet systems people actually use: systems analysis, ERP, data and application development.',
  'home.facts.study': 'Studying',
  'home.facts.lookingFor': 'Looking for',
  'home.facts.internship': '10-month internship',
  'home.facts.areas': 'Areas',
  'home.facts.areasValue': 'Business / system analysis, ERP, data, software development',

  'projects.title': 'Projects',
  'projects.description': 'Business systems, data and application projects by Phanuwat Thammaruksa.',
  'projects.lead': 'Business systems, data and application work from my coursework.',
  'projects.inProgress': 'In progress',
  'projects.tech': 'Built with',
  'projects.link.demo': 'Live demo',
  'projects.link.store': 'Google Play',
  'projects.link.video': 'Video',
  'projects.link.code': 'Source code',
  'projects.readMore': 'Read the details',
  'projects.back': 'All projects',
  'projects.updated': 'Last updated',
  'projects.links': 'Links',
  'projects.role': 'My role',

  'about.title': 'About',
  'about.description': 'Education, skills, training and languages of Phanuwat Thammaruksa.',
  'about.lead':
    'I study management and information technology, and I like work that needs an understanding of both the business process and the system behind it.',
  'about.education': 'Education',

  'education.period': '2024 – expected 2028',
  'education.gpax': 'GPAX',
  'education.majorGpa': 'Major GPA',

  'about.skills': 'Technical skills',
  'about.languages': 'Languages',
  'about.languagesValue': 'Thai (native), English (intermediate)',

  'about.training': 'Training',
  'resume.download': 'Download resume (PDF)',
  'training.view': 'View certificate',
  'training.code': 'Certificate code',

  'notFound.title': 'Page not found',
  'notFound.body': 'The link may be mistyped, or the page has moved.',
  'notFound.home': 'Back to the home page',
};

export const ui = { th, en } satisfies Record<Lang, Record<UIKey, string>>;

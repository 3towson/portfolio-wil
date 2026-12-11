import type { ImageMetadata } from 'astro';
import codWeb from '../assets/projects/cod-risk-shield-web.webp';
import handWeb from '../assets/projects/hand-mouse-fit-lidar-web.webp';
import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
type TextList = Record<Lang, string[]>;

export interface ProjectLink {
  kind: 'demo' | 'store' | 'video' | 'code';
  url: string;
}

/** A heading with paragraphs, a list, label/value rows, or any mix, in that order. */
export interface ProjectSection {
  heading: Text;
  paragraphs?: TextList;
  bullets?: TextList;
  rows?: { label: Text; value: Text }[];
}

/** A screenshot, saved as WebP about 1664 px wide in src/assets/projects/. */
export interface ProjectImage {
  src: ImageMetadata;
  /** What the screen shows, for people who cannot see it. */
  alt: Text;
  caption?: Text;
}

export interface Project {
  slug: string;
  title: Text;
  /** One or two sentences: what it is and the problem it solves. */
  summary: Text;
  /** Three to five short points for the Projects list. */
  highlights: TextList;
  /** Where it came from: coursework, team size, personal project. Optional. */
  context?: Text;
  /** For team work: which part was mine. One sentence. */
  role?: Text;
  year: number;
  status: 'done' | 'in-progress';
  /** For work in progress: when the write-up was last brought up to date, as YYYY-MM. */
  updated?: string;
  tech: string[];
  links: ProjectLink[];
  /** Screenshots for the project's own page, shown above the write-up. */
  images?: ProjectImage[];
  /** The long write-up on the project's own page. */
  body: ProjectSection[];
}

/** Shown on the Projects page in this order. */
export const projects: Project[] = [
  {
    slug: 'cod-risk-shield',
    title: { th: 'COD Risk Shield', en: 'COD Risk Shield' },
    summary: {
      th: 'แอปตรวจความเสี่ยงลูกค้าเก็บเงินปลายทางสำหรับร้านค้าออนไลน์ ตรวจเบอร์โทรลูกค้าเทียบกับรายงานจากร้านค้าที่ยืนยันตัวตนแล้วก่อนแพ็กสินค้า เพื่อลดพัสดุตีกลับและค่าส่งที่เสียเปล่า',
      en: 'A cash-on-delivery risk checker for online shops. Sellers check a customer’s phone number against reports from verified shops before packing an order, to cut returned parcels and wasted shipping.',
    },
    highlights: {
      th: [
        'ผลตรวจ 3 ระดับ (เขียว เหลือง แดง) พร้อมคำแนะนำการจัดส่ง',
        'วางข้อความออเดอร์จากแชททั้งก้อน แล้วดึงเบอร์โทรด้วย Google Gemini มี Regex สำรองเมื่อ AI ใช้ไม่ได้',
        'ไม่เก็บเบอร์จริงและชื่อลูกค้า มีช่องทางยื่นคัดค้าน ออกแบบให้สอดคล้อง PDPA',
        'เผยแพร่บน Google Play และเว็บ มีชุดทดสอบ 246 รายการฝั่งแอป และกว่า 160 รายการฝั่ง backend',
        'ประเมินต้นทุนและตั้งราคาแบบตรวจที่มาได้: งาน 69 ชั่วโมง ราคาพัฒนา 58,539.60 บาท และค่าดำเนินงาน 12 เดือน 15,145.64 บาท',
      ],
      en: [
        'Three risk levels (green, amber, red) with a shipping recommendation for each',
        'Paste a whole order message from chat; phone numbers are extracted with Google Gemini, with a regex fallback when the AI is unavailable',
        'Stores no raw phone numbers or customer names, offers a public dispute channel, and is designed around Thailand’s PDPA',
        'Released on Google Play and the web, with 246 app tests and 160+ backend tests',
        'A traceable cost estimate and quote: 69 hours of work, a 58,539.60 THB development price and 15,145.64 THB to run for 12 months',
      ],
    },
    context: { th: 'งานวิชา · ทำคนเดียว', en: 'Coursework · solo project' },
    images: [
      {
        src: codWeb,
        alt: {
          th: 'หน้าแรกของ COD Risk Shield บนเว็บ มีช่องวางข้อความออเดอร์ ปุ่มตรวจสอบความเสี่ยง และปุ่มรายงานลูกค้า',
          en: 'COD Risk Shield on the web: a box to paste an order message, a button to check the risk, and a button to report a customer',
        },
        caption: { th: 'เวอร์ชันเว็บ จากหน้าเดโม', en: 'The web version, from the live demo' },
      },
    ],
    year: 2026,
    status: 'done',
    tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Deno / TypeScript', 'Google Gemini'],
    links: [
      { kind: 'store', url: 'https://play.google.com/store/apps/details?id=com.codcheck.app' },
      { kind: 'demo', url: 'https://3towson.github.io/low-code/' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=jFHQhbDkFak' },
      { kind: 'code', url: 'https://github.com/3towson/low-code' },
    ],
    body: [
      {
        heading: { th: 'ปัญหา', en: 'The problem' },
        paragraphs: {
          th: [
            'ร้านค้าออนไลน์ที่ส่งแบบเก็บเงินปลายทาง (COD) มักเจอลูกค้าปฏิเสธรับพัสดุ ติดต่อไม่ได้ หรือให้ที่อยู่ปลอม ทุกครั้งที่เกิดขึ้น ร้านต้องจ่ายค่าส่งทั้งขาไปและขากลับ และสินค้าค้างอยู่ระหว่างทางหลายวัน ร้านเล็กไม่มีทางรู้ล่วงหน้าว่าลูกค้าคนไหนเคยทำแบบนี้กับร้านอื่นมาแล้ว',
          ],
          en: [
            'Shops that ship cash on delivery regularly meet customers who refuse the parcel, cannot be reached or give a fake address. Each time, the shop pays shipping both ways and the stock is stuck in transit for days. A small shop has no way to know in advance that a customer has done this to other shops.',
          ],
        },
      },
      {
        heading: { th: 'แอปทำอะไร', en: 'What the app does' },
        paragraphs: {
          th: [
            'ร้านค้ากรอกเบอร์โทรลูกค้า หรือวางข้อความออเดอร์จากแชททั้งก้อน แอปจะเทียบกับรายงานจากร้านค้าอื่นที่ผ่านการยืนยันตัวตนแล้ว และตอบเป็นระดับความเสี่ยงพร้อมคำแนะนำ',
          ],
          en: [
            'A seller types a customer’s phone number, or pastes a whole order message from chat. The app compares it with reports from other verified shops and answers with a risk level and a recommendation.',
          ],
        },
        rows: [
          {
            label: { th: 'เขียว', en: 'Green' },
            value: {
              th: 'ไม่มีรายงานที่มีผลภายใน 12 เดือน: ส่งได้ตามปกติ',
              en: 'No active report in the last 12 months: ship as usual',
            },
          },
          {
            label: { th: 'เหลือง', en: 'Amber' },
            value: {
              th: 'มีรายงานอย่างน้อย 1 ครั้ง: โทรหรือทักยืนยันออเดอร์ก่อนแพ็ก',
              en: 'At least one report: confirm the order with the customer before packing',
            },
          },
          {
            label: { th: 'แดง', en: 'Red' },
            value: {
              th: 'ภายใน 90 วันมีรายงานจากร้านต่างกันตั้งแต่ 2 ร้าน (บัญชีอายุอย่างน้อย 7 วัน): ให้ลูกค้าโอนเงินก่อน',
              en: 'Reports from two or more different shops (each account at least 7 days old) within 90 days: ask for payment up front',
            },
          },
        ],
        bullets: {
          th: [
            'ตรวจหลายออเดอร์ได้ในครั้งเดียว Gemini แยกออเดอร์และดึงเบอร์โทรจากข้อความ ถ้า AI ใช้ไม่ได้ ระบบสลับไปใช้ Regular Expression ทันที',
            'ทดลองใช้ได้โดยไม่ต้องสมัคร (Guest) โดยจำกัดจำนวนครั้งต่อวันตาม IP',
            'รายงานลูกค้าต้องแนบรูปหลักฐาน 1–3 รูป ร้านเดียวกันรายงานเบอร์เดิมซ้ำภายใน 7 วันไม่ได้ และรายงานใหม่ยังไม่มีผลจนกว่าแอดมินจะตรวจ',
            'รองรับภาษาไทยและอังกฤษ ธีมสว่างและมืด ใช้ได้ทั้งมือถือ แท็บเล็ต เดสก์ท็อป และเว็บ',
          ],
          en: [
            'Several orders can be checked at once: Gemini splits the message and extracts the numbers, and a regular-expression parser takes over immediately if the AI is unavailable',
            'Guests can try it without signing up, with a daily limit per IP address',
            'A report needs one to three photos of evidence, a shop cannot report the same number twice within 7 days, and new reports count only after an admin reviews them',
            'Thai and English, light and dark themes, on phone, tablet, desktop and the web',
          ],
        },
      },
      {
        heading: { th: 'กันการรายงานเท็จ', en: 'Keeping reports honest' },
        bullets: {
          th: [
            'ร้านค้าต้องผ่าน KYC ก่อนจึงจะรายงานได้: ลิงก์หน้าร้าน หมวดสินค้า เบอร์ติดต่อ และหลักฐานการขายจริงมากกว่า 50 ออเดอร์',
            'แอดมินอนุมัติหรือปฏิเสธรายงานและคำขอ KYC ได้จากแดชบอร์ด และระงับร้านที่รายงานเท็จพร้อมตัดเซสชันทันที',
            'เมื่อปลดระงับ ร้านกลับไปสถานะเดิมก่อนถูกระงับ จึงใช้การระงับเพื่อข้าม KYC ไม่ได้',
            'ทุกการกระทำของแอดมินถูกบันทึกลง audit log เพื่อตรวจสอบย้อนหลัง',
          ],
          en: [
            'A shop must pass KYC before it can report: shop link, product category, contact number and proof of more than 50 real orders',
            'Admins approve or reject reports and KYC requests from a dashboard, and can suspend a shop that files false reports, ending its sessions at once',
            'Lifting a suspension returns the shop to its previous status, so a suspension cannot be used to skip KYC',
            'Every admin action is written to an audit log',
          ],
        },
      },
      {
        heading: { th: 'ความเป็นส่วนตัว', en: 'Privacy by design' },
        bullets: {
          th: [
            'เบอร์โทรถูกแปลงเป็นค่า HMAC-SHA256 บนเซิร์ฟเวอร์ ฐานข้อมูลไม่มีเบอร์จริง และหน้าจอแสดงเบอร์แบบปิดบางส่วน',
            'ไม่เก็บชื่อลูกค้าเลย ตามหลักเก็บข้อมูลเท่าที่จำเป็น',
            'แอปอ่านเขียนตารางรายงานโดยตรงไม่ได้ (Row Level Security) ทุกคำขอต้องผ่าน Edge Function ที่ยืนยันตัวตนแล้ว และมี rate limit กันการไล่ดึงข้อมูล',
            'ลบรูปหลักฐานที่เก่ากว่า 12 เดือน และรายงานที่เก่ากว่า 24 เดือนโดยอัตโนมัติทุกวัน',
            'ผู้ถูกรายงานยื่นคัดค้านหรือขอลบข้อมูลได้ทางหน้าเว็บ โดยไม่ต้องติดตั้งแอป',
          ],
          en: [
            'Phone numbers are turned into HMAC-SHA256 values on the server; the database holds no real numbers, and the screen shows them partly masked',
            'Customer names are never stored (data minimisation)',
            'The app cannot read or write the reports table directly (row-level security); every request goes through an authenticated Edge Function, with rate limits against scraping',
            'Evidence photos older than 12 months and reports older than 24 months are deleted automatically every day',
            'Anyone who has been reported can dispute it or ask for deletion on a web page, without installing the app',
          ],
        },
      },
      {
        heading: { th: 'สถาปัตยกรรมและการทดสอบ', en: 'Architecture and testing' },
        paragraphs: {
          th: [
            'ตัวแอปเขียนด้วย Flutter ชุดเดียวสำหรับ Android, iOS, Windows และเว็บ ฝั่ง backend ใช้ Supabase: PostgreSQL คำนวณระดับความเสี่ยง, Edge Functions (Deno / TypeScript) รับคำขอตรวจและรายงาน, Storage แบบ private เก็บรูปหลักฐาน และ pg_cron รันงานลบข้อมูลตามอายุ',
            'พัฒนาแบบ Test-Driven Development ครอบคลุมฐานข้อมูล ความปลอดภัย ตัวคำนวณความเสี่ยง การดึงข้อมูลด้วย AI, Edge Functions, KYC และหน้าจอแอป ทดสอบผ่านทั้งหมด 246 รายการฝั่ง Flutter และกว่า 160 รายการฝั่ง backend รวมการทดสอบ end-to-end ตั้งแต่สมัครร้านค้าจนส่งรายงาน',
          ],
          en: [
            'One Flutter codebase serves Android, iOS, Windows and the web. The backend is Supabase: PostgreSQL computes the risk level, Edge Functions (Deno / TypeScript) handle checks and reports, a private Storage bucket keeps evidence, and pg_cron runs the retention clean-up.',
            'Built test-first across the database, security rules, risk engine, AI extraction, Edge Functions, KYC and the app screens: all 246 Flutter tests and 160+ backend tests pass, including end-to-end runs from shop sign-up to a filed report.',
          ],
        },
      },
      /* From the course's cost estimation worksheet, dated 4 October 2026. */
      {
        heading: { th: 'ประเมินต้นทุนและตั้งราคา', en: 'Cost estimate and pricing' },
        paragraphs: {
          th: [
            'งานในรายวิชาให้ประเมินราคาแอปของตัวเองเหมือนเสนอให้ลูกค้าจริง โดยทุกตัวเลขต้องตรวจที่มาได้ (ตุลาคม 2026) ขอบเขตคือฟังก์ชันหลัก 5 ข้อ: สมัครและเข้าสู่ระบบร้านค้า ตรวจลูกค้า ตรวจหลายออเดอร์พร้อมกัน รายงานลูกค้า และปกป้องข้อมูลส่วนตัว แต่ละข้อมีเกณฑ์ตรวจรับที่ทดสอบได้ เช่น ร้านเดิมรายงานเบอร์เดิมซ้ำภายใน 7 วันต้องถูกปฏิเสธ และการแยกเบอร์ต้องยังใช้ได้เมื่อ Gemini ล่ม',
            'ประมาณแบบล่างขึ้นบน (bottom-up) แตกงานเป็น 8 งานตามบทบาท ตั้งแต่วิเคราะห์ความต้องการ ฐานข้อมูล back-end หน้าจอ การทดสอบ จนถึงส่งมอบ รวม 69 ชั่วโมง คิดค่าแรง 600 บาทต่อชั่วโมงตามที่อาจารย์กำหนด ชั่วโมงส่วนใหญ่อ้างอิงจากประวัติ commit ใน Git ส่วนค่าบริการอ้างอิงหน้าราคาของ Supabase, Google Gemini และ Cloudflare ที่อัตรา 34 บาทต่อดอลลาร์',
          ],
          en: [
            'A course assignment: price my own app as if quoting a real client, with every figure traceable (October 2026). The scope was five core functions: shop sign-up and sign-in, checking a customer, checking many orders at once, reporting a customer, and protecting personal data. Each had a testable acceptance criterion, such as rejecting a repeat report of the same number by the same shop within 7 days, and number extraction still working when Gemini is down.',
            'The main estimate was bottom-up: 8 tasks by role, from requirements, database and back end to screens, testing and handover, 69 hours in all at the 600 THB an hour set by the course. Most hours come from the Git commit history; service prices come from the Supabase, Google Gemini and Cloudflare pricing pages at 34 THB to the US dollar.',
          ],
        },
        rows: [
          {
            label: { th: 'ค่าแรง', en: 'Labour' },
            value: { th: '69 ชม. × 600 บาท = 41,400.00 บาท', en: '69 hours × 600 THB = 41,400.00 THB' },
          },
          {
            label: { th: 'ค่าใช้จ่ายเริ่มต้นอื่น', en: 'Other start-up costs' },
            value: {
              th: 'Supabase Pro สำหรับ staging 1 เดือน และเครดิต Gemini สำหรับทดสอบ = 1,020.00 บาท',
              en: 'One month of Supabase Pro for staging and Gemini credit for testing = 1,020.00 THB',
            },
          },
          {
            label: { th: 'เงินสำรองความเสี่ยง 15%', en: 'Contingency, 15%' },
            value: {
              th: '6,363.00 บาท สูงกว่าตัวอย่างในวิชา (10%) เพราะแอปยังไม่เสร็จเต็มที่ พึ่งบริการภายนอกที่ปิดรุ่นได้ และค่าบริการคิดเป็นดอลลาร์',
              en: '6,363.00 THB, above the course example of 10%, because the app was not finished, depends on outside services that can retire models, and is billed in US dollars',
            },
          },
          {
            label: { th: 'กำไร 20% จากต้นทุน', en: 'Markup, 20% on cost' },
            value: { th: '9,756.60 บาท หรือ 16.67% ของราคาขาย', en: '9,756.60 THB, or 16.67% of the price' },
          },
          {
            label: { th: 'ราคาพัฒนาก่อนภาษี', en: 'Development price before tax' },
            value: {
              th: '58,539.60 บาท แบ่งจ่าย 3 งวด 30% / 40% / 30% ตามการส่งมอบ',
              en: '58,539.60 THB, paid in three stages of 30%, 40% and 30% as the work is delivered',
            },
          },
          {
            label: { th: 'ค่าดำเนินงาน 12 เดือน', en: 'Running costs, 12 months' },
            value: {
              th: '15,145.64 บาท ลูกค้าจ่ายตรง: Supabase Pro 10,200.00, Gemini ประมาณ 30,000 ครั้งต่อเดือน 4,590.00 และโดเมน 355.64',
              en: '15,145.64 THB, paid by the client directly: Supabase Pro 10,200.00, Gemini at about 30,000 calls a month 4,590.00, and a domain 355.64',
            },
          },
          {
            label: { th: 'งบรวมปีแรก', en: 'First-year budget' },
            value: { th: '73,685.24 บาท ก่อนภาษี', en: '73,685.24 THB before tax' },
          },
        ],
      },
      {
        heading: { th: 'ตรวจทานตัวเลข', en: 'Checking the estimate' },
        bullets: {
          th: [
            'ตรวจด้วยวิธีที่สองแบบพาราเมตริก นับหน้าจอและส่วนประกอบ 10 หน่วย กับการเชื่อม Gemini 1 จุด ได้ 30.25 ชม. หรือ 18,150 บาท เทียบกับงานหน้าจอและ AI ในวิธีแรก (29 ชม. หรือ 17,400 บาท) ต่างกัน 4.31%',
            'วิธีพาราเมตริกไม่นับงานฐานข้อมูล การ hash เบอร์ Edge Functions การทดสอบ และการส่งมอบอีก 40 ชม. จึงเสนอราคาจากวิธีล่างขึ้นบน',
            'ราคานี้ไม่รวมงานนอกขอบเขต เช่น การขึ้น Google Play ระบบคัดค้านรายงาน และหน้าแอดมิน ซึ่งภายหลังได้ทำเพิ่มในแอปแล้ว',
            'ถ้าลูกค้าขอเพิ่มงาน คิดชั่วโมง × 600 บาท บวกเงินสำรอง 15% และกำไร 20% แล้วแจ้งกำหนดส่งใหม่ก่อนเริ่มงาน',
          ],
          en: [
            'A second, parametric estimate counted 10 screen units and 1 Gemini integration: 30.25 hours, or 18,150 THB. Against the screen and AI tasks of the first estimate (29 hours, 17,400 THB) that is 4.31% apart.',
            'The parametric table leaves out the other 40 hours (database, number hashing, Edge Functions, testing and handover), so the quote uses the bottom-up figure.',
            'Out of scope: publishing on Google Play, the dispute system and the admin pages, all of which were added to the app later.',
            'Extra work is priced at hours × 600 THB plus 15% contingency and 20% markup, with a new delivery date agreed before it starts.',
          ],
        },
      },
    ],
  },
  {
    slug: 'odoo-erp-manufacturing',
    title: {
      th: 'วางระบบผลิตและจัดซื้อบน Odoo ERP',
      en: 'Manufacturing and purchasing setup in Odoo ERP',
    },
    summary: {
      th: 'ตั้งระบบ Odoo 18 ให้บริษัทจำลองที่ผลิตขวดเก็บความเย็นสแตนเลส ครบตั้งแต่ข้อมูลสินค้า การผลิต การจัดซื้อ จนถึงการควบคุมคุณภาพ สำหรับแผนผลิตวันละ 50 ใบตลอดเดือนตุลาคม',
      en: 'Configured Odoo 18 for a mock company making stainless steel tumblers, from product data through manufacturing, purchasing and quality control, for a plan of 50 units a day through October.',
    },
    highlights: {
      th: [
        'สินค้า 12 รายการและ BOM 3 ชั้น ต้นทุน 143 บาท ราคาขาย 200 บาท',
        'ตรวจกำลังการผลิต 5 สถานี พบคอขวดที่สถานีเชื่อม 320 จาก 480 นาทีต่อวัน',
        'ใบสั่งซื้อ 9 รายการ มูลค่า 165,165 บาท และใบสั่งผลิต 15 ใบรวม 1,100 ใบ',
        'จุดตรวจคุณภาพ 5 จุดครบทุกสถานี พร้อมขั้นตอนเมื่อไม่ผ่าน',
      ],
      en: [
        '12 products and a three-level BOM: unit cost 143 THB, sale price 200 THB',
        'Capacity check across 5 work centers found the welding bottleneck at 320 of 480 minutes a day',
        'A 9-line purchase order worth 165,165 THB and 15 manufacturing orders for 1,100 units',
        '5 quality control points covering every work center, each with a failure procedure',
      ],
    },
    context: { th: 'Term project · งานกลุ่ม 4 คน', en: 'Term project · team of 4' },
    role: {
      th: 'ทำงานในระบบ Odoo ทั้งหมดด้วยตัวเอง ส่วนการนำเสนอช่วยกันทั้งกลุ่ม',
      en: 'I did all of the Odoo setup myself; the whole team presented it together.',
    },
    year: 2026,
    status: 'done',
    tech: ['Odoo 18', 'Inventory', 'Manufacturing (MRP)', 'Purchase', 'Quality'],
    links: [{ kind: 'video', url: 'https://www.youtube.com/watch?v=NyZEGsHiJh0' }],
    body: [
      {
        heading: { th: 'โจทย์', en: 'The brief' },
        paragraphs: {
          th: [
            'สร้างข้อมูลสินค้าของกลุ่มในระบบ Odoo ให้ครบ 5 หัวข้อ ได้แก่ ข้อมูลสินค้า ข้อมูลการผลิต แผนการผลิต (50 ชิ้นต่อวัน ช่วง 1–31 ตุลาคม 2026) แผนจัดซื้อ และแผนควบคุมคุณภาพ แล้วนำเสนอเป็นวิดีโอ',
            'กลุ่มเลือกขวดเก็บความเย็นสแตนเลสแบบมีฝาเกลียว ฝาครอบจุก และหูหิ้ว ของบริษัทจำลองชื่อ Lumi Living เพราะถอดแยกชิ้นส่วนจริงได้ โครงสร้างแบ่งเป็นชิ้นส่วนย่อยชัดพอจะทำ BOM หลายชั้น และมีจุดตรวจคุณภาพที่อธิบายได้ชัด เช่น ทดสอบรั่วซึมและทดสอบการเก็บอุณหภูมิ',
          ],
          en: [
            'Set up the group’s product in Odoo across five areas: product information, manufacturing information, a production plan (50 units a day, 1–31 October 2026), a purchasing plan and a quality plan, then present it on video.',
            'The group chose a stainless steel tumbler with a screw lid, spout cap and handle, for a mock company called Lumi Living. It can be taken apart for real, splits cleanly into sub-assemblies for a multi-level BOM, and has quality checks that are easy to explain, such as leak and heat-retention tests.',
          ],
        },
      },
      {
        heading: { th: 'ข้อมูลสินค้าและ BOM', en: 'Products and bills of materials' },
        paragraphs: {
          th: [
            'สร้างสินค้า 12 รายการ: สินค้าสำเร็จรูป 1 รายการ ชิ้นส่วนประกอบย่อย 2 รายการ (ชุดตัวขวดและชุดฝา) และวัตถุดิบที่ซื้อเข้า 9 รายการ ทุกตัวเปิดนับสต็อก และใช้ BOM 3 ชุดต่อกันเป็นหลายชั้น',
          ],
          en: [
            'Twelve products: one finished good, two sub-assemblies (body set and lid set) and nine purchased materials, all stock-tracked, linked by three BOMs in a multi-level structure.',
          ],
        },
        rows: [
          {
            label: { th: 'ชุดตัวขวด', en: 'Body set' },
            value: {
              th: 'ถังสแตนเลสชั้นใน ชั้นนอก และสีเคลือบ: 104 บาท',
              en: 'Inner and outer steel walls plus coating: 104 THB',
            },
          },
          {
            label: { th: 'ชุดฝา', en: 'Lid set' },
            value: {
              th: 'ฝาเกลียว ฝาครอบจุก หูหิ้ว หมุด 2 ตัว และซีลยาง: 31 บาท',
              en: 'Screw lid, spout cap, handle, two rivets and a silicone seal: 31 THB',
            },
          },
          {
            label: { th: 'สินค้าสำเร็จรูป', en: 'Finished good' },
            value: {
              th: 'ชุดตัวขวด + ชุดฝา + ยางรองก้น: ต้นทุน 143 บาท ขาย 200 บาท กำไรขั้นต้น 57 บาท (ประมาณ 28.5%)',
              en: 'Body set + lid set + base pad: cost 143 THB, price 200 THB, gross margin 57 THB (about 28.5%)',
            },
          },
        ],
        bullets: {
          th: [
            'ทุก BOM ใช้แบบ Manufacture this product ไม่ใช้ Kit เพราะ Kit ไม่สร้างใบสั่งผลิตแยกและผูก Work Center ไม่ได้',
            'ต้นทุนของชิ้นส่วนย่อยและสินค้าสำเร็จรูปให้ระบบคำนวณจาก BOM (Compute Price from BoM)',
          ],
          en: [
            'Every BOM is “Manufacture this product”, not a kit, because a kit creates no separate manufacturing order and cannot use work centers',
            'Costs of the sub-assemblies and finished good are computed from the BOM by Odoo',
          ],
        },
      },
      {
        heading: { th: 'การผลิตและกำลังการผลิต', en: 'Manufacturing and capacity' },
        paragraphs: {
          th: [
            'ตั้ง Work Center 5 สถานี (เชื่อมและทำสุญญากาศ, พ่นสี, ประกอบฝา, ประกอบขั้นสุดท้าย, ตรวจคุณภาพและบรรจุ) ทำงานวันละ 8 ชั่วโมง พร้อม Operation 5 ขั้นตอนและเวลาต่อชิ้น แล้วตรวจว่าผลิตวันละ 50 ใบทันหรือไม่',
            'สถานีที่หนักที่สุดคือสถานีเชื่อม ใช้ 320 จาก 480 นาทีต่อวัน (50 × 6 นาที บวกเวลาเตรียมและเก็บงาน) ทุกสถานีจึงรองรับแผนได้',
          ],
          en: [
            'Five work centers (welding and vacuum sealing, coating, lid assembly, final assembly, QC and packing) on an 8-hour day, five operations with time per unit, and a check that 50 units a day fits.',
            'Welding is the heaviest station at 320 of 480 minutes a day (50 × 6 minutes plus setup and cleanup), so every station can meet the plan.',
          ],
        },
      },
      {
        heading: { th: 'แผนจัดซื้อและแผนผลิต', en: 'Purchasing and production plans' },
        bullets: {
          th: [
            'เดือนตุลาคม 2026 มี 22 วันทำงาน: 50 × 22 = 1,100 ใบ เผื่อของเสียจากการตรวจคุณภาพ 5% จึงสั่งวัตถุดิบ 1,155 ชุด (หมุด 2,310 ตัว)',
            'ออกใบขอใบเสนอราคา ยืนยันเป็นใบสั่งซื้อ 9 รายการ มูลค่า 165,165 บาท ให้ของถึงก่อนเริ่มผลิต แล้วรับของเข้าคลัง',
            'สร้างใบสั่งผลิตรายสัปดาห์ สัปดาห์ละ 3 ใบ (ชุดตัวขวด ชุดฝา สินค้าสำเร็จรูป) รวม 15 ใบ 1,100 ใบ ใบสั่งผลิตของชิ้นส่วนย่อยพร้อมผลิตทันที ส่วนสินค้าสำเร็จรูปรอชิ้นส่วนย่อยเสร็จก่อน',
            'ใช้คำสั่ง Split แยกใบสั่งผลิตของสัปดาห์ที่ 3 เป็นรายวันวันละ 50 ใบ ให้ระบบเห็นแผนรายวันจริง',
            'ทดสอบผลิตจริง 1 ชิ้นผ่านหน้า Shop Floor ครบทุกสถานะก่อนเริ่มแผน',
          ],
          en: [
            'October 2026 has 22 working days: 50 × 22 = 1,100 units; with a 5% scrap allowance, materials were ordered for 1,155 units (2,310 rivets)',
            'An RFQ confirmed into a 9-line purchase order worth 165,165 THB, timed to arrive before production starts, then received into stock',
            'Weekly manufacturing orders, three per week (body set, lid set, finished good): 15 orders for 1,100 units; sub-assembly orders were ready at once, while finished-good orders waited on them',
            'Week 3 split into daily orders of 50 so the system holds a real daily plan',
            'A one-unit test run through the Shop Floor screen, through every status, before the plan started',
          ],
        },
      },
      {
        heading: { th: 'การควบคุมคุณภาพ', en: 'Quality control' },
        bullets: {
          th: [
            'จุดตรวจคุณภาพ 5 จุด ครบทุกสถานี ใช้รูปแบบต่างกันตามงาน: ผ่าน/ไม่ผ่าน, ถ่ายรูป, คำแนะนำ และวัดค่า',
            'จุดสุดท้ายวัดอุณหภูมิน้ำหลัง 6 ชั่วโมง (เกณฑ์ 65–90 °C) สุ่มตรวจ 5 ใบต่อรอบ 50 ใบ ส่วนทดสอบรั่วซึมตรวจทุกใบ',
            'ทุกจุดมีข้อความเมื่อไม่ผ่าน ตอบ 3 คำถาม: ทำอะไรกับชิ้นงานเสีย ส่งกลับไปแก้ที่ไหน และใครต้องรับรู้',
            'เมื่อยืนยันใบสั่งผลิต ระบบสร้างใบตรวจคุณภาพให้อัตโนมัติ 25 รายการ',
          ],
          en: [
            'Five control points, one per work center, each using the check type that fits: pass/fail, photo, instructions or measurement',
            'The last point measures water temperature after 6 hours (accepted range 65–90 °C) on 5 samples per batch of 50; every unit gets a leak test',
            'Every point has a failure message answering three questions: what to do with the faulty unit, where it goes back for rework, and who must be told',
            'Confirming the manufacturing orders generated 25 quality checks automatically',
          ],
        },
      },
      {
        heading: { th: 'ปัญหาที่เจอระหว่างทำ', en: 'Problems along the way' },
        bullets: {
          th: [
            'ใบสั่งซื้อเดิมถูกลบไปโดยไม่ตั้งใจ แต่สต็อกยังค้างอยู่: ปรับยอดวัตถุดิบเป็น 0 ผ่าน Physical Inventory แล้วออกใบสั่งซื้อใหม่และรับของอีกครั้ง ให้เอกสารกับสต็อกตรงกัน',
            'คำสั่ง Split แบ่งแค่จำนวน วันที่ของทุกใบยังเป็นวันเดียวกับใบแม่ จึงต้องแก้วันที่ทีละใบเอง',
          ],
          en: [
            'The original purchase order was deleted by mistake while its stock remained: the materials were counted down to zero through Physical Inventory, then a new order was confirmed and received so documents and stock matched again',
            'Split only divides quantities and keeps the parent’s date on every child, so each daily order’s date had to be set by hand',
          ],
        },
      },
    ],
  },
  {
    slug: 'sales-order-system',
    /* Same name as on the resume. */
    title: { th: 'Retail Management & POS System', en: 'Retail Management & POS System' },
    summary: {
      th: 'เว็บแอประบบขายหน้าร้านสำหรับร้านเฟอร์นิเจอร์และของแต่งบ้าน พนักงานล็อกอินเข้าไปจัดการข้อมูลหลัก รับคำสั่งซื้อ ออกใบแจ้งหนี้ และดูแดชบอร์ดยอดขายได้ในระบบเดียว',
      en: 'A point-of-sale web app for a furniture and home decor shop. Staff sign in to manage master data, take orders, issue invoices and follow sales on a dashboard, all in one system.',
    },
    highlights: {
      th: [
        'ออกแบบฐานข้อมูลเชิงสัมพันธ์ 6 ตาราง แยกคำสั่งซื้อ รายการสินค้า และใบแจ้งหนี้ออกจากกัน เชื่อมด้วย foreign key ครบทุกความสัมพันธ์',
        'แดชบอร์ดแสดงยอดขายรวม กำไรสุทธิ และสินค้าขายดี คำนวณด้วย SQL aggregate functions, GROUP BY และ subquery',
        'เทียบยอดขายรายพนักงานด้วยกราฟแท่ง Chart.js',
        'ตะกร้าสินค้าที่ตรวจสต็อกก่อนบันทึก และออกใบแจ้งหนี้จากคำสั่งซื้อ',
      ],
      en: [
        'Designed a relational database of 6 tables that keeps orders, order items and invoices apart, with a foreign key for every relationship',
        'A dashboard of total sales, net profit and best-selling products, built with SQL aggregate functions, GROUP BY and subqueries',
        'Sales compared by employee in a Chart.js bar chart',
        'An order cart that checks stock before saving, and invoices issued from orders',
      ],
    },
    context: { th: 'งานวิชา', en: 'Coursework' },
    role: { th: 'พัฒนาระบบทั้งหมดด้วยตัวเอง', en: 'I built the whole system myself.' },
    year: 2026,
    status: 'done',
    tech: ['PHP', 'MySQL', 'Chart.js', 'HTML / CSS', 'Bootstrap (SB Admin 2)'],
    links: [{ kind: 'code', url: 'https://github.com/3towson/SD_Project' }],
    body: [
      {
        heading: { th: 'ภาพรวม', en: 'Overview' },
        paragraphs: {
          th: [
            'ระบบขายหน้าร้านสำหรับร้านเฟอร์นิเจอร์และของแต่งบ้าน ครอบคลุมตั้งแต่ข้อมูลหลัก การรับคำสั่งซื้อ จนถึงใบแจ้งหนี้ พนักงานต้องล็อกอินก่อนใช้งาน และระบบจำว่าใครเป็นคนบันทึกคำสั่งซื้อแต่ละใบ',
          ],
          en: [
            'A point-of-sale system for a furniture and home decor shop, from master data through taking orders to invoices. Staff sign in before use, and the system records who entered each order.',
          ],
        },
      },
      {
        heading: { th: 'ฟีเจอร์', en: 'Features' },
        bullets: {
          th: [
            'จัดการข้อมูลสินค้า (พร้อมรูปและจำนวนคงเหลือ) ลูกค้า และพนักงาน: เพิ่ม แก้ไข ลบ',
            'เลือกสินค้าลงตะกร้า ปรับจำนวน และดูสรุปคำสั่งซื้อพร้อมส่วนลดก่อนยืนยัน',
            'ตอนบันทึกคำสั่งซื้อ ระบบตรวจว่าสต็อกพอ ถ้าไม่พอจะไม่บันทึกและแจ้งว่าสินค้าตัวไหนขาด',
            'ออกใบแจ้งหนี้จากคำสั่งซื้อ ค้นหาใบแจ้งหนี้ และเปิดดูรายละเอียดย้อนหลัง',
            'ล็อกอินพนักงานด้วยอีเมลและรหัสผ่าน และเก็บบทบาทของผู้ใช้ไว้ในเซสชัน',
          ],
          en: [
            'Create, edit and delete products (with images and stock levels), customers and employees',
            'Add products to a cart, change quantities and review the order summary with a discount before confirming',
            'Saving an order checks stock first; if any item is short, the order is not saved and the item is named',
            'Issue an invoice from an order, search invoices and open past ones',
            'Staff sign in with email and password, and the user’s role is kept in the session',
          ],
        },
      },
      {
        heading: { th: 'แดชบอร์ด', en: 'Dashboard' },
        paragraphs: {
          th: ['หน้าแรกหลังล็อกอินสรุปภาพรวมการขาย ทุกตัวเลขดึงจากฐานข้อมูลด้วย SQL โดยตรง'],
          en: ['The first page after sign-in sums up sales. Every figure comes straight from the database with SQL.'],
        },
        rows: [
          {
            label: { th: 'ตัวเลขสรุป', en: 'Summary cards' },
            value: {
              th: 'ยอดขายรวม กำไรสุทธิ จำนวนคำสั่งซื้อ และจำนวนสินค้า',
              en: 'Total revenue, net profit, number of orders and number of products',
            },
          },
          {
            label: { th: 'กำไรสุทธิ', en: 'Net profit' },
            value: {
              th: 'ยอดขายสุทธิของทุกคำสั่งซื้อ ลบด้วยต้นทุนสินค้า (ราคาทุน × จำนวน) คำนวณด้วย subquery สองชุด',
              en: 'Net sales across all orders minus the cost of goods (cost price × quantity), worked out with two subqueries',
            },
          },
          {
            label: { th: 'พนักงานขายดี 5 อันดับ', en: 'Top 5 employees' },
            value: {
              th: 'รวมยอดใบแจ้งหนี้ตามพนักงานที่บันทึกคำสั่งซื้อ (JOIN 3 ตาราง และ GROUP BY) แล้วแสดงเป็นกราฟแท่งด้วย Chart.js',
              en: 'Invoice totals summed by the employee who entered each order (a three-table JOIN with GROUP BY), drawn as a Chart.js bar chart',
            },
          },
          {
            label: { th: 'สินค้าขายดี 5 อันดับ', en: 'Top 5 products' },
            value: {
              th: 'จำนวนชิ้นและรายได้ของแต่ละสินค้าจากรายการในคำสั่งซื้อ เรียงตามจำนวนที่ขายได้',
              en: 'Units sold and revenue for each product from the order items, ranked by units sold',
            },
          },
        ],
      },
      {
        heading: { th: 'ฐานข้อมูล', en: 'Database' },
        paragraphs: {
          th: [
            'MySQL 6 ตาราง: ลูกค้า พนักงาน สินค้า คำสั่งซื้อ รายการในคำสั่งซื้อ และใบแจ้งหนี้ แยกหัวคำสั่งซื้อ รายการสินค้า และใบแจ้งหนี้ออกจากกัน เพื่อให้คำสั่งซื้อหนึ่งใบมีสินค้าได้หลายรายการ',
            'ทุกความสัมพันธ์มี foreign key กำกับ 5 ตัว: คำสั่งซื้อผูกกับลูกค้าและพนักงาน รายการสินค้าผูกกับคำสั่งซื้อและสินค้า และใบแจ้งหนี้ผูกกับคำสั่งซื้อ',
          ],
          en: [
            'Six MySQL tables: customers, employees, products, sales orders, order items and invoices. Orders, their items and invoices are separate tables, so one order can hold many products.',
            'Every relationship has a foreign key, five in all: an order points to its customer and employee, an order item to its order and product, and an invoice to its order.',
          ],
        },
      },
    ],
  },
  {
    slug: 'hand-mouse-fit',
    title: { th: 'Hand × Mouse Fit', en: 'Hand × Mouse Fit' },
    summary: {
      th: 'แอปมือถือที่ให้คนซื้อเมาส์เกมเห็นก่อนซื้อว่ามือของตัวเองจับเมาส์รุ่นที่ยังไม่เคยถือแล้วเป็นอย่างไร ตอนนี้อยู่ในขั้นวัดขนาดมือด้วยกล้อง LiDAR ของ iPhone',
      en: 'A phone app that shows gaming mouse buyers how their own hand would sit on a mouse they have never held. The current stage measures the hand with the iPhone’s LiDAR camera.',
    },
    highlights: {
      th: [
        'วางแผนงานเป็น Product Backlog 44 รายการ (157 story points) แบ่งเป็น 4 release โดยใช้ AI agent ช่วยทำ',
        'ทำเครื่องมือวัดมือมาแล้ว 4 แบบ ตัวล่าสุดเป็นแอป iPhone (Swift, ARKit, LiDAR) ที่ประมวลผลในเครื่องทั้งหมด',
        'เส้นรอบนิ้วคลาดจากสายวัดเฉลี่ย 2 มม. และความกว้างนิ้ววัดซ้ำต่างกันไม่เกิน 0.3 มม.',
      ],
      en: [
        'Planned as a 44-item product backlog (157 story points) in four releases, drafted with AI agents',
        'Four hand-measuring tools so far; the latest is an iPhone app (Swift, ARKit, LiDAR) that keeps every image on the device',
        'Finger circumference within 2 mm of a tape measure on average; finger width repeats within 0.3 mm',
      ],
    },
    context: { th: 'งานวิชา', en: 'Coursework' },
    images: [
      {
        src: handWeb,
        alt: {
          th: 'หน้าเว็บวัดมือด้วย LiDAR ของ iPhone มีขั้นตอนอัดมือด้วยแอป Stray Scanner และปุ่มเลือกไฟล์ .zip เพื่อวัด',
          en: 'The web tool for measuring a hand with iPhone LiDAR: steps for recording with the Stray Scanner app, and a button to choose the .zip file to measure',
        },
        caption: {
          th: 'หนึ่งในเครื่องมือวัดมือ: หน้าเว็บที่วัดจากไฟล์ LiDAR ของ iPhone จากหน้าเดโม',
          en: 'One of the measuring tools: a web page that measures from iPhone LiDAR recordings, from the live demo',
        },
      },
    ],
    year: 2026,
    status: 'in-progress',
    updated: '2026-12',
    tech: ['Swift', 'ARKit', 'LiDAR', 'Vision', 'MediaPipe Hands', 'JavaScript', 'Python', 'GitHub Actions'],
    links: [
      { kind: 'demo', url: 'https://3towson.github.io/hand-measure/' },
      { kind: 'code', url: 'https://github.com/3towson/hand-measure' },
    ],
    body: [
      {
        heading: { th: 'ไอเดีย', en: 'The idea' },
        paragraphs: {
          th: [
            'คนซื้อเมาส์เกมออนไลน์ส่วนใหญ่ไม่มีโอกาสได้จับของจริงก่อนซื้อ ตารางไซซ์ของร้านบอกแค่ความยาวและความกว้างมือ แต่ไม่ได้บอกว่านิ้วไหนจะยื่นเลยปุ่ม หรือฝ่ามือจะแตะตรงไหน',
            'Hand × Mouse Fit จะวัดมือของผู้ใช้ แล้วแสดงโมเดลมือขนาดเท่าจริงจับโมเดลเมาส์ขนาดเท่าจริงในท่าจับ Palm, Claw และ Fingertip เป็นข้อมูลประกอบการตัดสินใจ ไม่ได้ฟันธงว่าควรซื้อหรือไม่ ข้อมูลมือประมวลผลในเครื่อง เก็บแค่ตัวเลข และผู้ใช้ลบได้',
            'ขอบเขตแรกคือมือขวา และเมาส์ 3 รุ่น: Logitech G Pro X Superlight, Razer Viper V3 Pro และ WLMOUSE Beast X V2 Medium',
          ],
          en: [
            'Most people buying a gaming mouse online never get to hold it first. A shop’s size chart gives hand length and width, but not which finger will overhang a button or where the palm will rest.',
            'Hand × Mouse Fit measures the user’s hand, then shows a life-size hand model holding a life-size mouse model in palm, claw and fingertip grips. It informs the decision rather than making it. Hand data is processed on the device, only numbers are kept, and the user can delete them.',
            'The first scope is the right hand and three mice: Logitech G Pro X Superlight, Razer Viper V3 Pro and WLMOUSE Beast X V2 Medium.',
          ],
        },
      },
      {
        heading: { th: 'วางแผนด้วย Product Backlog', en: 'Planning with a product backlog' },
        paragraphs: {
          th: [
            'แยกไฟล์ไอเดียเป็นโน้ตย่อยแบบ Obsidian vault แล้วตั้ง AI agent 4 ตัวให้ทำงานต่อกัน: ประเมินความเป็นไปได้ → Business Model Canvas → เทคโนโลยีและต้นทุน → Product Backlog จากนั้นตรวจผลงานเอง แก้แหล่งอ้างอิง ช่วงค่าแรง ประเภทงาน และลำดับความสำคัญ',
            'ฉบับล่าสุดมี 44 รายการ (157 story points) รวม Bug และ Epic แบ่งเป็น release:',
          ],
          en: [
            'The idea file was split into an Obsidian-style vault, and four AI agents ran in sequence: feasibility → business model canvas → technology and cost → product backlog. I then reviewed the output and corrected sources, labour-rate ranges, item types and priorities.',
            'The current backlog has 44 items (157 story points), including bugs and epics, in these releases:',
          ],
        },
        rows: [
          {
            label: { th: 'P1 (34 SP)', en: 'P1 (34 SP)' },
            value: {
              th: 'พิสูจน์ด้วยต้นแบบ: ตกลงเกณฑ์ผ่าน ทดสอบภาพจับเมาส์ และพิสูจน์ว่าสร้างโมเดลเมาส์ได้แม่นไม่เกิน 2 มม.',
              en: 'Prove it with prototypes: agree pass criteria, test grip images, and show mouse models can be built within 2 mm',
            },
          },
          {
            label: { th: 'P2 (36 SP)', en: 'P2 (36 SP)' },
            value: { th: 'โมเดลเมาส์ 3 รุ่นแรก', en: 'Models of the first three mice' },
          },
          {
            label: { th: 'P3 (46 SP)', en: 'P3 (46 SP)' },
            value: {
              th: 'วัดมือด้วย AR สแกนมือ 3 มิติ และนำขึ้นร้านแอป',
              en: 'AR hand measurement, 3D hand scan and app store release',
            },
          },
          {
            label: { th: 'P4 (18 SP)', en: 'P4 (18 SP)' },
            value: { th: 'เพิ่มรุ่นเมาส์และท่าจับผสม', en: 'More mice and mixed grips' },
          },
        ],
      },
      {
        heading: { th: 'ตัววัดมือ: ทำมาแล้ว 4 แบบ', en: 'Hand measurement: four tools so far' },
        paragraphs: {
          th: [
            'งานวัดมืออยู่ใน P3 แต่ทำก่อนกำหนดตามที่อาจารย์ขอ โจทย์คือวัดความยาวและความกว้างของมือ ความยาวและความกว้างของแต่ละนิ้ว และความหนาของแต่ละนิ้ว ด้วยกล้องแบบติดตามมือ',
          ],
          en: [
            'Hand measurement belongs to P3 but was brought forward at my lecturer’s request: measure hand length and width, each finger’s length and width, and each finger’s thickness, using camera hand tracking.',
          ],
        },
        rows: [
          {
            label: { th: '1. โปรแกรม Python', en: '1. Python script' },
            value: {
              th: 'อ่านวิดีโอจากแอป Stray Scanner ใช้ MediaPipe หาจุดบนมือ ใช้ LiDAR หาพื้นโต๊ะ และ GrabCut ตัดขอบมือ ทดสอบกับมือจำลองคลาดไม่เกิน 1.2 มม. แต่ต้องติดตั้ง Python บนคอม',
              en: 'Reads Stray Scanner recordings; MediaPipe finds hand landmarks, LiDAR finds the table and GrabCut traces the hand outline. Within 1.2 mm on a model hand, but needs Python on a computer',
            },
          },
          {
            label: { th: '2. เว็บวัดมือสด', en: '2. Live web page' },
            value: {
              th: 'วางมือบนกระดาษ A4 แล้วใช้กระดาษเทียบขนาด ใช้ได้ทุกเครื่อง แต่วัดความหนานิ้วได้ไม่ดีเพราะไม่มีข้อมูลความลึก',
              en: 'Hand on an A4 sheet used as the scale reference. Works on any phone, but finger thickness is poor without depth data',
            },
          },
          {
            label: { th: '3. เว็บวัดมือด้วย LiDAR', en: '3. LiDAR web page' },
            value: {
              th: 'อัปโหลดไฟล์จาก Stray Scanner แล้วคำนวณในเบราว์เซอร์ รองรับทั้งหงายและคว่ำมือ และหารอยพับข้อมืออัตโนมัติ แต่ต้องสลับสองแอป และบอกไม่ได้ว่าถ่ายครบทุกมุมหรือยัง',
              en: 'Upload a Stray Scanner file and compute in the browser, palm up or down, with automatic wrist-crease detection. Needs two apps, and cannot tell whether every angle was captured',
            },
          },
          {
            label: { th: '4. แอป iPhone', en: '4. iPhone app' },
            value: {
              th: 'แอปของเราเอง (Swift + ARKit + LiDAR + Vision) ติดตามมือสด บอกให้เอียงกล้องให้ครบ 5 มุม ข้ามภาพที่มือยกลอยจากโต๊ะ และคำนวณด้วยโค้ดชุดเดียวกับหน้าเว็บ ภาพไม่ออกจากเครื่อง',
              en: 'Our own app (Swift + ARKit + LiDAR + Vision): tracks the hand live, guides the camera through five angles, skips frames where the hand lifts off the table, and computes with the same code as the web page. Images never leave the phone',
            },
          },
        ],
        bullets: {
          th: [
            'GitHub Actions build ไฟล์ติดตั้งแอป iPhone ให้ทุกครั้งที่แก้โค้ด จึงพัฒนาได้โดยไม่ต้องมี Mac',
          ],
          en: ['GitHub Actions builds the iPhone app on every change, so it is developed without a Mac'],
        },
      },
      {
        heading: { th: 'ผลทดสอบกับมือจริง', en: 'Testing on a real hand' },
        paragraphs: {
          th: [
            'ทดสอบเทียบกับสายวัด แล้วแก้ปัญหาที่เจอ: บางภาพหาพื้นโต๊ะผิดไปเป็นแขนหรือพื้นห้อง จึงหาพื้นโต๊ะจากบริเวณรอบนิ้วเท่านั้น และความหนานิ้วที่วัดจากหลายมุมหนาเกินจริง 7–10 มม. จึงเปลี่ยนไปคำนวณเส้นรอบนิ้วจากความกว้างแทน',
          ],
          en: [
            'Tested against a tape measure, then fixed what broke: some frames took the arm or the floor as the table, so the table plane now comes only from the area around the fingers; and thickness from several angles came out 7–10 mm too thick, so circumference is now computed from width instead.',
          ],
        },
        rows: [
          {
            label: { th: 'เส้นรอบนิ้ว', en: 'Finger circumference' },
            value: {
              th: 'คลาดจากสายวัดเฉลี่ย 2 มม. (นิ้วชี้ กลาง นาง ก้อย)',
              en: 'Average 2 mm from the tape measure (index, middle, ring, little)',
            },
          },
          {
            label: { th: 'ความกว้างนิ้ว', en: 'Finger width' },
            value: {
              th: 'สแกนสองรอบต่างกันไม่เกิน 0.3 มม.',
              en: 'Two scans within 0.3 mm of each other',
            },
          },
          {
            label: { th: 'ความกว้างมือ', en: 'Hand width' },
            value: { th: 'สแกนสองรอบต่างกัน 0.4 มม.', en: 'Two scans 0.4 mm apart' },
          },
          {
            label: { th: 'ความยาวมือ', en: 'Hand length' },
            value: {
              th: 'ยังไม่นิ่ง: ภาพที่ข้อมือชิดขอบภาพทำให้จุดข้อมือขยับ ต่างกันได้ถึง 16 มม. ระหว่างภาพ',
              en: 'Not stable yet: when the wrist sits at the frame edge, the wrist point drifts by up to 16 mm between frames',
            },
          },
        ],
      },
      {
        heading: { th: 'ขั้นต่อไป', en: 'Next steps' },
        bullets: {
          th: [
            'แก้ความยาวมือ: ไม่ใช้ภาพที่ข้อมือชิดขอบ และให้แอปเตือนให้เลื่อนมือจนเห็นข้อมือ',
            'เพิ่มเส้นรอบนิ้วโป้ง และหาสาเหตุที่ความยาวนิ้วก้อยกับนิ้วโป้งยังไม่นิ่ง',
            'ตัวคูณที่ใช้คำนวณเส้นรอบนิ้วยังปรับจากมือคนเดียว: เก็บข้อมูลสายวัดเทียบกับแอปจากคน 3–5 คน แล้วขยายเป็น 20–30 คน โดยทำข้อตกลงขอความยินยอมก่อน',
            'เกณฑ์ผ่านที่ตั้งไว้: ความยาวมือคลาดจากสายวัดไม่เกิน 5 มม. หลังปรับเทียบ',
            'จากนั้นกลับไปทำ P1: พิสูจน์ความแม่นของโมเดลเมาส์ และทดสอบภาพมือจับเมาส์กับผู้ใช้ 15–20 คน',
          ],
          en: [
            'Fix hand length: drop frames with the wrist at the edge, and have the app ask the user to move until the wrist is in view',
            'Add thumb circumference, and find why little-finger and thumb lengths still vary',
            'The circumference factor is tuned on one hand: collect tape-measure and app readings from 3–5 people, then 20–30, with a consent agreement in place first',
            'Pass criterion: hand length within 5 mm of a tape measure after calibration',
            'Then back to P1: prove mouse-model accuracy and test grip images with 15–20 people',
          ],
        },
      },
    ],
  },
];

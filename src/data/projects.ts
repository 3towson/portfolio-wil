import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;

export interface ProjectLink {
  kind: 'demo' | 'store' | 'video' | 'code';
  url: string;
}

export interface Project {
  slug: string;
  title: Text;
  /** One or two sentences: what it is and the problem it solves. */
  summary: Text;
  /** What was built, as short points. */
  highlights: Record<Lang, string[]>;
  /** Where it came from: coursework, team size, personal project. Optional. */
  context?: Text;
  year: number;
  status: 'done' | 'in-progress';
  tech: string[];
  links: ProjectLink[];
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
        'KYC ร้านค้า รายงานพร้อมรูปหลักฐาน และแดชบอร์ดแอดมินที่บันทึก audit log ทุกการกระทำ',
        'ไม่เก็บเบอร์จริงและชื่อลูกค้า มีช่องทางยื่นคัดค้าน ออกแบบให้สอดคล้อง PDPA',
        'เผยแพร่บน Google Play และเว็บ มีชุดทดสอบ 246 รายการฝั่งแอป และกว่า 160 รายการฝั่ง backend',
      ],
      en: [
        'Three risk levels (green, amber, red) with a shipping recommendation for each',
        'Paste a whole order message from chat; phone numbers are extracted with Google Gemini, with a regex fallback when the AI is unavailable',
        'Seller KYC, reports with photo evidence, and an admin dashboard that writes every action to an audit log',
        'Stores no raw phone numbers or customer names, offers a public dispute channel, and is designed around Thailand’s PDPA',
        'Released on Google Play and the web, with 246 app tests and 160+ backend tests',
      ],
    },
    year: 2026,
    status: 'done',
    tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Deno / TypeScript', 'Google Gemini'],
    links: [
      { kind: 'store', url: 'https://play.google.com/store/apps/details?id=com.codcheck.app' },
      { kind: 'demo', url: 'https://3towson.github.io/low-code/' },
      { kind: 'video', url: 'https://www.youtube.com/watch?v=jFHQhbDkFak' },
      { kind: 'code', url: 'https://github.com/3towson/low-code' },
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
        'สินค้า 12 รายการและ BOM 3 ชั้น (ตัวขวด ชุดฝา สินค้าสำเร็จรูป) ต้นทุน 143 บาท ราคาขาย 200 บาท',
        '5 Work Centers และ 5 Operations ตรวจกำลังการผลิตแล้วพบว่าสถานีเชื่อมเป็นคอขวดที่ 320 จาก 480 นาทีต่อวัน',
        'คำนวณแผนจัดซื้อจาก 22 วันทำงาน เผื่อของเสีย 5% ออกใบสั่งซื้อ 9 รายการ มูลค่า 165,165 บาท และรับของเข้าคลัง',
        'ใบสั่งผลิต 15 ใบรวม 1,100 ใบ และใช้ Split แยกเป็นรายวันวันละ 50 ใบ',
        'จุดตรวจคุณภาพ 5 จุดครบทุกสถานี พร้อมขั้นตอนเมื่อไม่ผ่าน ระบบสร้างใบตรวจให้อัตโนมัติ 25 รายการ',
      ],
      en: [
        '12 products and a three-level BOM (body, lid set, finished good): unit cost 143 THB, sale price 200 THB',
        '5 work centers and 5 operations, with a capacity check that found welding to be the bottleneck at 320 of 480 minutes a day',
        'Purchasing plan from 22 working days plus a 5% scrap allowance: a 9-line purchase order worth 165,165 THB, received into stock',
        '15 manufacturing orders for 1,100 units, split into daily orders of 50',
        '5 quality control points covering every work center, each with a failure procedure; 25 quality checks generated automatically',
      ],
    },
    context: { th: 'Term project · งานกลุ่ม 3 คน', en: 'Term project · team of 3' },
    year: 2026,
    status: 'done',
    tech: ['Odoo 18', 'Inventory', 'Manufacturing (MRP)', 'Purchase', 'Quality'],
    links: [],
  },
  {
    slug: 'sales-order-system',
    title: { th: 'ระบบขายและออกใบแจ้งหนี้', en: 'Sales order and invoicing system' },
    summary: {
      th: 'เว็บแอประบบขายสำหรับร้านเฟอร์นิเจอร์และของแต่งบ้าน พนักงานล็อกอินเข้าไปจัดการข้อมูลหลัก สร้างคำสั่งซื้อ และออกใบแจ้งหนี้ได้ในระบบเดียว',
      en: 'A sales web app for a furniture and home decor shop. Staff sign in to manage master data, take orders and issue invoices in one system.',
    },
    highlights: {
      th: [
        'จัดการข้อมูลสินค้า ลูกค้า และพนักงาน (เพิ่ม แก้ไข ลบ)',
        'เลือกสินค้าลงรายการ ยืนยันคำสั่งซื้อ และสรุปยอด',
        'ออกใบแจ้งหนี้และเรียกดูย้อนหลัง',
        'ระบบล็อกอินพนักงาน และฐานข้อมูล MySQL',
      ],
      en: [
        'Create, edit and delete products, customers and employees',
        'Add products to an order, confirm it and see the order summary',
        'Issue invoices and look them up later',
        'Staff sign-in, backed by a MySQL database',
      ],
    },
    year: 2026,
    status: 'done',
    tech: ['PHP', 'MySQL', 'HTML / CSS', 'Bootstrap (SB Admin 2)'],
    links: [{ kind: 'code', url: 'https://github.com/3towson/SD_Project' }],
  },
  {
    slug: 'hand-measure',
    title: { th: 'วัดขนาดมือด้วย LiDAR', en: 'Hand measurement with iPhone LiDAR' },
    summary: {
      th: 'หน้าเว็บที่วัดขนาดมือเป็นมิลลิเมตรจากไฟล์ที่อัดด้วยกล้อง LiDAR ของ iPhone ติดตามมือทุกเฟรม แล้วใช้ข้อมูลความลึกหาพื้นโต๊ะและระยะจริง ประมวลผลในเครื่องทั้งหมด ไม่ส่งภาพออกไปไหน',
      en: 'A web page that measures a hand in millimetres from an iPhone LiDAR recording. It tracks the hand in every frame and uses depth data to find the table plane and real distances, all on the device with no upload.',
    },
    highlights: {
      th: [
        'อ่านไฟล์ .zip จากแอป Stray Scanner (ภาพสีและความลึก)',
        'ติดตามจุดบนมือด้วย MediaPipe Hands',
        'วัดความยาวและความกว้างของมือ ถ้าอัดแบบเอียงกล้องไปสองด้าน จะได้ความหนาและเส้นรอบนิ้วด้วย',
      ],
      en: [
        'Reads the .zip export of the Stray Scanner app (colour and depth frames)',
        'Tracks hand landmarks with MediaPipe Hands',
        'Measures hand length and width; a recording that tilts to both sides also gives thickness and finger circumference',
      ],
    },
    year: 2026,
    status: 'in-progress',
    tech: ['JavaScript', 'MediaPipe Hands', 'LiDAR depth data'],
    links: [
      { kind: 'demo', url: 'https://3towson.github.io/hand-measure/' },
      { kind: 'code', url: 'https://github.com/3towson/hand-measure' },
    ],
  },
];

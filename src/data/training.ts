import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import aiForAll from '../assets/certificates/ai-for-all-amazon-quick.webp';
import onde from '../assets/certificates/onde-ai-content-studio.webp';

type Text = Record<Lang, string>;

export interface Training {
  /** Day of the training, `YYYY-MM-DD`. */
  date: string;
  title: Text;
  programme: Text;
  organizer: Text;
  /** What the training was useful for, as on the WIL application form. */
  benefit: Text;
  /** Page 1 of the certificate PDF, rendered to an image. */
  certificate: ImageMetadata;
  /** Verification code printed beside the certificate's QR code, if it has one. */
  code?: string;
}

/** Same entries and order as "Training and Extracurricular Activities" on the application form. */
export const training: Training[] = [
  {
    date: '2026-08-23',
    title: {
      th: 'หลักสูตรการผลิตสื่อดิจิทัลและคอนเทนต์ด้วย AI ร่วมกับการวิเคราะห์ข้อมูลอย่างมืออาชีพ (AI-Powered Digital Media & Content Studio)',
      en: 'AI-Powered Digital Media & Content Studio',
    },
    programme: { th: 'โครงการ Learn to Earn', en: 'Learn to Earn programme' },
    organizer: {
      th: 'สำนักงานคณะกรรมการดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ (สดช.)',
      en: 'Office of the National Digital Economy and Society Commission (ONDE)',
    },
    benefit: {
      th: 'ใช้เครื่องมือ AI ผลิตสื่อดิจิทัลและคอนเทนต์ได้รวดเร็วและมีคุณภาพขึ้น และวิเคราะห์ข้อมูลมาวางแผนและปรับปรุงคอนเทนต์ได้อย่างเป็นระบบ',
      en: 'Using AI tools to produce digital media and content faster and to a higher standard, and using data analysis to plan and improve content systematically.',
    },
    certificate: onde,
    code: 'CERT-2026-84C3NZ',
  },
  {
    date: '2026-11-06',
    title: { th: 'การใช้งาน Amazon Quick', en: 'Using Amazon Quick' },
    programme: { th: 'โครงการ AI FOR ALL HACKATHON', en: 'AI FOR ALL HACKATHON programme' },
    organizer: {
      th: 'มหาวิทยาลัยธรรมศาสตร์, TU RAC, ThaksaAI และ True',
      en: 'Thammasat University, TU RAC, ThaksaAI and True',
    },
    benefit: {
      th: 'ใช้ Amazon Quick และเทคโนโลยี AI ช่วยวิเคราะห์ข้อมูลและทำงานได้มีประสิทธิภาพขึ้น และนำไปต่อยอดสร้างนวัตกรรมได้',
      en: 'Using Amazon Quick and other AI tools to analyse data and work more efficiently, as a base for building new ideas.',
    },
    certificate: aiForAll,
  },
];

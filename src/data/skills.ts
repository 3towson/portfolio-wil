import type { Lang } from '../i18n/ui';

export interface SkillGroup {
  label: Record<Lang, string>;
  /** Skill names stay in English in both languages, as on the resume. */
  items: string;
}

/** Same groups and wording as the resume's Technical Skills. */
export const skills: SkillGroup[] = [
  {
    label: { th: 'ธุรกิจและระบบ', en: 'Business & Systems' },
    items:
      'Business process analysis, requirements, ERP – Odoo (Inventory, Manufacturing, Purchase, Quality), ERP document flow (quotation, purchase order, invoice), basic accounting (debit/credit)',
  },
  {
    label: { th: 'ข้อมูล', en: 'Data' },
    items:
      'SQL (MySQL, PostgreSQL), database design (ERD, normalization), Power BI, Excel, Google Sheets',
  },
  {
    label: { th: 'การพัฒนาซอฟต์แวร์', en: 'Development' },
    items: 'PHP/Laravel, Flutter/Dart, React, TypeScript, HTML/CSS/JavaScript, Supabase',
  },
  {
    label: { th: 'เครื่องมือ', en: 'Tools' },
    items: 'Git/GitHub, Docker, VS Code, Obsidian',
  },
  {
    label: { th: 'ใช้ AI ช่วยพัฒนา', en: 'AI-assisted development' },
    items: 'Claude Code, Google Antigravity, Hermes Agent (open-source AI agent)',
  },
];

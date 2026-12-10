import type { Lang } from '../i18n/ui';

export interface Profile {
  /** Name as written in each language. */
  name: Record<Lang, string>;
  email: string;
  github: { user: string; url: string };
  education: {
    degree: string;
    school: Record<Lang, string>;
    start: number;
    expectedEnd: number;
    /** Kept as strings so they print exactly as on the transcript. */
    gpax: string;
    majorGpa: string;
  };
  /** Internship window for WIL, as YYYY-MM. */
  internship: { start: string; end: string };
}

export const profile = {
  name: {
    th: 'ภานุวัฒน์ ธรรมรักษา',
    en: 'Phanuwat Thammaruksa',
  },
  email: 'thammaruksa2548@gmail.com',
  github: { user: '3towson', url: 'https://github.com/3towson' },
  education: {
    degree: 'B.Sc. Modern Management and Information Technology (MMIT)',
    school: {
      th: 'วิทยาลัยศิลปะ สื่อ และเทคโนโลยี (CAMT) มหาวิทยาลัยเชียงใหม่',
      en: 'College of Arts, Media and Technology (CAMT), Chiang Mai University',
    },
    start: 2024,
    expectedEnd: 2028,
    gpax: '3.42',
    majorGpa: '3.55',
  },
  internship: { start: '2027-06', end: '2028-03' },
} satisfies Profile;

import type { L } from './profile';

/** Facts from the CV that have no section of their own on the site. The assistant uses them. */

export const partTime = {
  id: 'etqan',
  role: { en: 'Oracle APEX & PL/SQL Developer (part-time)', ar: 'مطوّر Oracle APEX و PL/SQL (دوام جزئي)' } as L,
  company: { en: 'Etqan Tech', ar: 'إتقان تِك' } as L,
  start: '08/2026',
  summary: {
    en: 'Develops and maintains enterprise banking applications with Oracle APEX, PL/SQL and Oracle Database, including the Kangaroo Soft cheque system for Wahda Bank.',
    ar: 'يطوّر تطبيقات بنكية مؤسسية باستخدام Oracle APEX و PL/SQL و Oracle Database، ومنها نظام الصكوك Kangaroo Soft لمصرف الوحدة.',
  } as L,
};

export const degree = {
  school: { en: 'Faculty of Computers and AI, Benha University', ar: 'كلية الحاسبات والذكاء الاصطناعي، جامعة بنها' } as L,
  years: '2016–2020',
  graduation: [
    { en: 'B.Sc. graduation project: Sign Language Translator (grade: Excellent)', ar: 'مشروع تخرج البكالوريوس: مترجم لغة الإشارة (تقدير امتياز)' },
    { en: 'ITI graduation project: Image Colorization with U-Net and GAN (grade: Excellent)', ar: 'مشروع تخرج ITI: تلوين الصور باستخدام U-Net و GAN (تقدير امتياز)' },
  ] as L[],
};

/** Tools named in the CV but not in the site's toolkit section. */
export const extraSkills = [
  'Oracle APEX', 'PL/SQL', 'Oracle Database', 'Oracle Cloud', 'MySQL', 'Power Automate', 'Excel', 'SSMS', 'Seaborn',
  'JavaScript', 'HTML', 'CSS', 'Linux', 'Windows',
];

export const softSkills: L = {
  en: 'Analytical thinking, stakeholder engagement, effective communication, team collaboration, problem solving and adaptability.',
  ar: 'التفكير التحليلي، والتعامل مع أصحاب المصلحة، والتواصل الفعّال، والعمل الجماعي، وحل المشكلات، والقدرة على التكيّف.',
};

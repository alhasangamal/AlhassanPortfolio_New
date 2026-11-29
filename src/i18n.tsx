import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L, Lang } from './data/profile';

const ui = {
  'nav.about': { en: 'About', ar: 'نبذة' },
  'nav.experience': { en: 'Experience', ar: 'الخبرة' },
  'nav.work': { en: 'Work', ar: 'الأعمال' },
  'nav.teaching': { en: 'Teaching', ar: 'التدريب' },
  'nav.toolkit': { en: 'Toolkit', ar: 'الأدوات' },
  'nav.notes': { en: 'Notes', ar: 'منشورات' },
  'nav.contact': { en: 'Contact', ar: 'تواصل' },
  'nav.menu': { en: 'Menu', ar: 'القائمة' },
  'nav.close': { en: 'Close', ar: 'إغلاق' },
  'nav.skip': { en: 'Skip to content', ar: 'انتقل إلى المحتوى' },
  'theme.toLight': { en: 'Switch to light theme', ar: 'التبديل إلى الوضع الفاتح' },
  'theme.toDark': { en: 'Switch to dark theme', ar: 'التبديل إلى الوضع الداكن' },
  'lang.switch': { en: 'العربية', ar: 'English' },

  'hero.now': { en: 'Currently', ar: 'حالياً' },
  'hero.cv': { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  'hero.work': { en: 'See selected work', ar: 'شاهد الأعمال المختارة' },
  'hero.ask': { en: 'Ask the assistant', ar: 'اسأل المساعد' },
  'hero.caption': { en: 'Muscat, Oman', ar: 'مسقط، عُمان' },
  'stat.years': { en: 'years in data', ar: 'سنوات في البيانات' },
  'stat.employers': { en: 'employers, 3 countries', ar: 'جهات عمل في 3 دول' },
  'stat.training': { en: 'training engagements', ar: 'برامج تدريبية' },
  'stat.projects': { en: 'projects documented here', ar: 'مشروعاً موثقاً هنا' },

  'about.kicker': { en: 'About', ar: 'نبذة' },
  'about.title': { en: 'Analyst first, engineer when needed, teacher by habit.', ar: 'محلّل أولاً، ومهندس عند الحاجة، ومدرّب بالعادة.' },
  'about.base': { en: 'Based in', ar: 'المقر' },
  'about.from': { en: 'Originally from', ar: 'الأصل' },
  'about.langs': { en: 'Languages', ar: 'اللغات' },
  'about.open': { en: 'Open to', ar: 'متاح لـ' },
  'about.sectors': { en: 'Sectors', ar: 'القطاعات' },
  'about.sectorsVal': { en: 'Oil & gas · Government statistics · Microfinance · Retail · Enterprise software', ar: 'النفط والغاز · الإحصاء الحكومي · التمويل الأصغر · التجزئة · البرمجيات المؤسسية' },
  'about.how': { en: 'How I work', ar: 'طريقة عملي' },
  'about.p1.t': { en: 'Start from the decision', ar: 'أبدأ من القرار' },
  'about.p1.d': { en: 'Before any chart or model, I find out who will use it and what they will do differently.', ar: 'قبل أي رسم أو نموذج، أعرف من سيستخدمه وما الذي سيتغير في قراره.' },
  'about.p2.t': { en: 'Make it refresh itself', ar: 'أجعله يتحدّث تلقائياً' },
  'about.p2.d': { en: 'Scrapers, ETL and n8n flows so a report is still right next month without anyone touching it.', ar: 'أدوات جمع وETL وسير عمل n8n حتى يبقى التقرير صحيحاً الشهر القادم دون أن يلمسه أحد.' },
  'about.p3.t': { en: 'Hand it over properly', ar: 'أسلّمه كما يجب' },
  'about.p3.d': { en: 'Documentation and training, so the team owns the work after I leave the room.', ar: 'توثيق وتدريب، ليمتلك الفريق العمل بعد أن أغادر القاعة.' },

  'exp.kicker': { en: 'Experience', ar: 'الخبرة' },
  'exp.title': { en: 'Where I’ve worked', ar: 'أين عملت' },
  'exp.present': { en: 'Present', ar: 'حتى الآن' },
  'exp.more': { en: 'Show details', ar: 'عرض التفاصيل' },
  'exp.less': { en: 'Hide details', ar: 'إخفاء التفاصيل' },

  'work.kicker': { en: 'Selected work', ar: 'أعمال مختارة' },
  'work.title': { en: 'Things I built, and what changed because of them', ar: 'ما بنيته، وما الذي تغيّر بسببه' },
  'work.case': { en: 'Read case study', ar: 'اقرأ دراسة الحالة' },
  'work.archive': { en: 'Archive', ar: 'الأرشيف' },
  'work.archiveTitle': { en: 'Everything else', ar: 'بقية المشاريع' },
  'work.all': { en: 'All', ar: 'الكل' },
  'work.problem': { en: 'The problem', ar: 'المشكلة' },
  'work.approach': { en: 'What I did', ar: 'ما قمت به' },
  'work.outcome': { en: 'Outcome', ar: 'النتيجة' },
  'work.stack': { en: 'Stack', ar: 'التقنيات' },
  'work.team': { en: 'Worked with', ar: 'فريق العمل' },
  'work.photos': { en: 'Photos', ar: 'صور' },
  'work.live': { en: 'Open live', ar: 'فتح العرض المباشر' },
  'work.code': { en: 'Source code', ar: 'الكود المصدري' },
  'work.download': { en: 'Download workflow', ar: 'تنزيل سير العمل' },
  'work.internal': { en: 'Internal system — not publicly available', ar: 'نظام داخلي — غير متاح للعامة' },
  'work.count': { en: 'projects', ar: 'مشروع' },
  'work.portfolio': { en: 'More dashboards on NovyPro', ar: 'المزيد من اللوحات على NovyPro' },

  'teach.kicker': { en: 'Teaching', ar: 'التدريب' },
  'teach.title': { en: 'I teach what I use at work', ar: 'أدرّب على ما أستخدمه في عملي' },
  'teach.lead': {
    en: 'Since 2022 I have trained journalists, airline teams, ministry staff, career-switchers and kids — mostly Power BI, Python and practical AI.',
    ar: 'منذ 2022 درّبت صحفيين وفرق طيران وموظفي وزارات وراغبين في تغيير مسارهم وأطفالاً — غالباً على Power BI وبايثون والذكاء الاصطناعي التطبيقي.',
  },
  'teach.photos': { en: 'photos from the room', ar: 'صورة من قاعات التدريب' },
  'teach.prev':{ en: 'Previous photo', ar: 'الصورة السابقة' },
  'teach.next': { en: 'Next photo', ar: 'الصورة التالية' },

  'tool.kicker': { en: 'Toolkit', ar: 'الأدوات' },
  'tool.title': { en: 'What I reach for', ar: 'الأدوات التي أعتمد عليها' },
  'tool.daily': { en: 'Daily drivers are marked', ar: 'الأدوات اليومية مميزة' },
  'tool.certs': { en: 'Certifications', ar: 'الشهادات' },
  'tool.edu': { en: 'Education', ar: 'التعليم' },

  'notes.kicker': { en: 'Notes', ar: 'منشورات' },
  'notes.title': { en: 'Writing on LinkedIn', ar: 'ما أكتبه على LinkedIn' },
  'notes.more': { en: 'Show all posts', ar: 'عرض كل المنشورات' },
  'notes.less': { en: 'Show fewer', ar: 'عرض أقل' },

  'contact.kicker': { en: 'Contact', ar: 'تواصل' },
  'contact.title': { en: 'Have a data problem? Let’s talk about it.', ar: 'لديك مشكلة في البيانات؟ لنتحدث عنها.' },
  'contact.lead': {
    en: 'Roles, projects, a one-to-one consultation or a training programme — send a note and I usually reply within two working days.',
    ar: 'وظيفة أو مشروع أو استشارة فردية أو برنامج تدريبي — أرسل رسالة وعادةً أرد خلال يومي عمل.',
  },
  'contact.name': { en: 'Your name', ar: 'اسمك' },
  'contact.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'contact.topic': { en: 'What is it about?', ar: 'ما الموضوع؟' },
  'contact.message': { en: 'Message', ar: 'الرسالة' },
  'contact.messagePh': { en: 'A few lines about the problem, timeline and team…', ar: 'سطور قليلة عن المشكلة والجدول الزمني والفريق…' },
  'contact.send': { en: 'Send message', ar: 'إرسال الرسالة' },
  'contact.sending': { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  'contact.sent': { en: 'Thanks — your message is on its way. I’ll get back to you soon.', ar: 'شكراً — وصلت رسالتك، وسأرد عليك قريباً.' },
  'contact.failed': { en: 'That didn’t go through. Please email me directly instead.', ar: 'لم تُرسل الرسالة. من فضلك راسلني مباشرة على البريد.' },
  'contact.invalid': { en: 'Please fill in your name, a valid email and a message.', ar: 'من فضلك أدخل اسمك وبريداً صحيحاً ورسالة.' },
  'contact.direct': { en: 'Direct', ar: 'مباشرة' },
  'contact.copy': { en: 'Copy', ar: 'نسخ' },
  'contact.copied': { en: 'Copied', ar: 'تم النسخ' },
  'topic.role': { en: 'A job opportunity', ar: 'فرصة عمل' },
  'topic.project': { en: 'A data / BI project', ar: 'مشروع بيانات / ذكاء أعمال' },
  'topic.consult': { en: 'A 1:1 consultation', ar: 'استشارة فردية' },
  'topic.training': { en: 'Training for a team', ar: 'تدريب لفريق' },
  'topic.other': { en: 'Something else', ar: 'موضوع آخر' },

  'footer.built': { en: 'Designed and built by Alhassan Gamal.', ar: 'تصميم وتطوير الحسن جمال.' },
  'footer.top': { en: 'Back to top', ar: 'العودة للأعلى' },

  'ai.open': { en: 'Ask about Alhassan', ar: 'اسأل عن الحسن' },
  'ai.title': { en: 'Portfolio assistant', ar: 'مساعد الملف المهني' },
  'ai.sub': { en: 'Answers from what’s on this site', ar: 'يجيب مما هو موجود في هذا الموقع' },
  'ai.hello': {
    en: 'Hi! I can answer questions about Alhassan’s experience, projects, skills, training and how to reach him. What would you like to know?',
    ar: 'أهلاً! أستطيع الإجابة عن أسئلتك حول خبرات الحسن ومشاريعه ومهاراته وتدريبه وطرق التواصل معه. ماذا تحب أن تعرف؟',
  },
  'ai.placeholder': { en: 'Ask a question…', ar: 'اكتب سؤالك…' },
  'ai.send': { en: 'Send', ar: 'إرسال' },
  'ai.close': { en: 'Close assistant', ar: 'إغلاق المساعد' },
  'ai.reset': { en: 'New conversation', ar: 'محادثة جديدة' },
  'ai.offline': { en: 'Quick-answer mode', ar: 'وضع الإجابات السريعة' },
  'ai.disclaimer': { en: 'AI can make mistakes — confirm important details with Alhassan.', ar: 'قد يخطئ الذكاء الاصطناعي — تأكد من التفاصيل المهمة مع الحسن.' },
  'ai.q1': { en: 'What is he doing now?', ar: 'ماذا يعمل حالياً؟' },
  'ai.q2': { en: 'Show me his Power BI work', ar: 'ما أبرز أعماله في Power BI؟' },
  'ai.q3': { en: 'Has he trained teams before?', ar: 'هل درّب فرقاً من قبل؟' },
  'ai.q4': { en: 'How can I contact him?', ar: 'كيف أتواصل معه؟' },
} satisfies Record<string, L>;

export type UIKey = keyof typeof ui;

type Ctx = {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  setLang: (l: Lang) => void;
  t: (k: UIKey) => string;
  pick: (v: L) => string;
};

const LangContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = lang === 'ar' ? 'الحسن جمال — عالم بيانات وقائد تحليلات' : 'Alhassan Gamal — Data Scientist & Analytics Lead';
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const t = useCallback((k: UIKey) => ui[k][lang], [lang]);
  const pick = useCallback((v: L) => v[lang], [lang]);

  const value = useMemo(() => ({ lang, dir, setLang, t, pick }) as Ctx, [lang, dir, setLang, t, pick]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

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
  'hero.work': { en: 'See the work', ar: 'شاهد الأعمال' },
  'hero.ask': { en: 'Ask my AI assistant', ar: 'اسأل مساعدي الذكي' },
  'hero.caption': { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
  'stat.years': { en: 'years in data', ar: 'سنوات في البيانات' },
  'stat.employers': { en: 'employers, 3 countries', ar: 'جهات عمل في 3 دول' },
  'stat.training': { en: 'training engagements', ar: 'برامج تدريبية' },
  'stat.projects': { en: 'projects documented here', ar: 'مشروعاً موثقاً هنا' },

  'about.kicker': { en: 'About', ar: 'نبذة' },
  'about.title': { en: 'Analyst by trade. Engineer when it counts. Teacher by nature.', ar: 'محلّل بالمهنة، ومهندس حين يلزم، ومدرّب بالفطرة.' },
  'about.base': { en: 'Based in', ar: 'المقر' },
  'about.from': { en: 'Originally from', ar: 'الأصل' },
  'about.langs': { en: 'Languages', ar: 'اللغات' },
  'about.open': { en: 'Open to', ar: 'متاح لـ' },
  'about.sectors': { en: 'Sectors', ar: 'القطاعات' },
  'about.sectorsVal': { en: 'Oil & gas · Government statistics · Microfinance · Retail · Enterprise software', ar: 'النفط والغاز · الإحصاء الحكومي · التمويل الأصغر · التجزئة · البرمجيات المؤسسية' },
  'about.how': { en: 'How I work', ar: 'طريقة عملي' },
  'about.p1.t': { en: 'Decision first, data second', ar: 'القرار أولاً، ثم البيانات' },
  'about.p1.d': { en: 'Before a single chart, I find out who will use it — and what they’ll do differently on Monday morning.', ar: 'قبل أول رسم بياني، أعرف من سيستخدمه، وما الذي سيفعله بشكل مختلف صباح الغد.' },
  'about.p2.t': { en: 'Built to run itself', ar: 'مبني ليعمل وحده' },
  'about.p2.d': { en: 'Scrapers, ETL and n8n flows keep the numbers right next month — without anyone touching a thing.', ar: 'أدوات جمع وETL وسير عمل n8n تُبقي الأرقام صحيحة الشهر القادم، دون أن يلمسها أحد.' },
  'about.p3.t': { en: 'Handed over, not handed off', ar: 'تسليم حقيقي، لا مجرد ملف' },
  'about.p3.d': { en: 'Clear docs and hands-on training, so the team owns it the moment I leave the room.', ar: 'توثيق واضح وتدريب عملي، ليمتلك الفريق العمل لحظة مغادرتي القاعة.' },

  'exp.kicker': { en: 'Experience', ar: 'الخبرة' },
  'exp.title': { en: 'From National Statistics to Oil Fields', ar: 'من الإحصاء الوطني إلى حقول النفط' },
  'exp.present': { en: 'Present', ar: 'حتى الآن' },
  'exp.more': { en: 'Show details', ar: 'عرض التفاصيل' },
  'exp.less': { en: 'Hide details', ar: 'إخفاء التفاصيل' },

  'work.kicker': { en: 'Selected work', ar: 'أعمال مختارة' },
  'work.title': { en: 'Built, shipped — and actually used', ar: 'بُنيت، وسُلّمت، وتُستخدم فعلاً' },
  'work.case': { en: 'See how it was built', ar: 'شاهد كيف بُني' },
  'work.archive': { en: 'Archive', ar: 'الأرشيف' },
  'work.archiveTitle': { en: 'More from the lab', ar: 'المزيد من المختبر' },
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
  'work.post': { en: 'Read the LinkedIn post', ar: 'اقرأ المنشور على LinkedIn' },
  'work.internal': { en: 'Internal system — not publicly available', ar: 'نظام داخلي — غير متاح للعامة' },
  'work.count': { en: 'projects', ar: 'مشروع' },
  'work.portfolio': { en: 'More dashboards on NovyPro', ar: 'المزيد من اللوحات على NovyPro' },

  'teach.kicker': { en: 'Teaching', ar: 'التدريب' },
  'teach.title': { en: 'I teach what I ship', ar: 'أدرّب على ما أبنيه فعلاً' },
  'teach.lead': {
    en: 'Since 2022: journalists, airline teams, ministry staff, career-switchers and kids — trained in Power BI, Python and practical AI, and leaving with something they built themselves.',
    ar: 'منذ 2022: صحفيون، وفرق طيران، وموظفو وزارات، وراغبون في تغيير مسارهم، وأطفال — تدرّبوا على Power BI وبايثون والذكاء الاصطناعي التطبيقي، وخرجوا بشيء بنوه بأيديهم.',
  },
  'teach.photos': { en: 'photos from the room', ar: 'صورة من قاعات التدريب' },
  'teach.prev':{ en: 'Previous photo', ar: 'الصورة السابقة' },
  'teach.next': { en: 'Next photo', ar: 'الصورة التالية' },

  'tool.kicker': { en: 'Toolkit', ar: 'الأدوات' },
  'tool.title': { en: 'The kit behind the work', ar: 'العُدّة خلف كل مشروع' },
  'tool.daily': { en: 'Daily drivers are marked', ar: 'الأدوات اليومية مميزة' },
  'tool.certs': { en: 'Certifications', ar: 'الشهادات' },
  'tool.edu': { en: 'Education', ar: 'التعليم' },

  'notes.kicker': { en: 'Notes', ar: 'منشورات' },
  'notes.title': { en: 'Thinking out loud on LinkedIn', ar: 'أفكار أشاركها على LinkedIn' },
  'notes.more': { en: 'Show all posts', ar: 'عرض كل المنشورات' },
  'notes.less': { en: 'Show fewer', ar: 'عرض أقل' },

  'contact.kicker': { en: 'Contact', ar: 'تواصل' },
  'contact.title': { en: 'Got data that isn’t talking? Let’s fix that.', ar: 'بياناتك صامتة؟ لنجعلها تتكلم.' },
  'contact.lead': {
    en: 'A role, a project, a 1:1 session or training for your team — drop a line. I usually reply within two working days.',
    ar: 'وظيفة، أو مشروع، أو جلسة استشارية، أو تدريب لفريقك — اكتب لي سطراً، وعادةً أرد خلال يومي عمل.',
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

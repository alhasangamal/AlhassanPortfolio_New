/**
 * Single source of truth for everything the site says about Alhassan.
 * The page, the offline assistant and the server-side AI assistant all read from here,
 * so an edit in this file updates every surface at once.
 */

export type Lang = 'en' | 'ar';
export type L = { en: string; ar: string };

export const person = {
  name: { en: 'Alhassan Gamal', ar: 'الحسن جمال' } as L,
  role: { en: 'Data Scientist & Analytics Lead', ar: 'عالم بيانات وقائد تحليلات' } as L,
  headline: {
    en: 'I turn raw data into decisions — dashboards teams open every morning, models they can trust, and automations that run while they sleep.',
    ar: 'أحوّل البيانات الخام إلى قرارات: لوحات يفتحها الفريق كل صباح، ونماذج يمكن الوثوق بها، وأتمتة تعمل بينما الجميع نائمون.',
  } as L,
  summary: {
    en: 'Computer Science graduate with an advanced diploma in AI & Machine Learning from the Information Technology Institute (ITI). I have worked across oil & gas, national statistics, microfinance, retail and enterprise software — and I teach data and AI to professionals and juniors on the side.',
    ar: 'خريج علوم الحاسوب وحاصل على دبلوم متقدم في الذكاء الاصطناعي وتعلم الآلة من معهد تكنولوجيا المعلومات (ITI). عملت في قطاعات النفط والغاز، والإحصاء الوطني، والتمويل الأصغر، والتجزئة، والبرمجيات المؤسسية، وأدرّب المهنيين والناشئين على البيانات والذكاء الاصطناعي.',
  } as L,
  approach: {
    en: 'Every project starts with a question someone is stuck on — and ends with something they open every morning: a Power BI report, a pipeline that refreshes itself, or a model that explains when to trust it.',
    ar: 'كل مشروع يبدأ بسؤال عالق لدى أحدهم، وينتهي بشيء يفتحه كل صباح: تقرير Power BI، أو خط بيانات يحدّث نفسه، أو نموذج يشرح متى يمكن الوثوق به.',
  } as L,
  location: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' } as L,
  origin: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' } as L,
  languages: { en: 'Arabic (native), English (professional)', ar: 'العربية (اللغة الأم)، الإنجليزية (مستوى مهني)' } as L,
  availability: {
    en: 'Open to data & AI roles, consulting engagements and corporate training.',
    ar: 'متاح لوظائف البيانات والذكاء الاصطناعي، والاستشارات، والتدريب المؤسسي.',
  } as L,
  careerStartYear: 2020,
};

export const contact = {
  /** Main address; the contact form delivers here. */
  email: 'alhasangamal19@gmail.com',
  email2: 'alhassangamal@icloud.com',
  phones: [
    { label: { en: 'Egypt', ar: 'مصر' } as L, display: '+20 103 325 7024', tel: '+201033257024' },
  ],
  whatsapp: 'https://wa.me/201033257024',
  linkedin: 'https://www.linkedin.com/in/alhasan-gamal-480473173/',
  github: 'https://github.com/alhasangamal',
  novypro: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud',
  cv: 'https://drive.google.com/uc?export=download&id=1AbiI9nVPUL48z1PP_Hwzg-ScGdtKi0YF',
};

export type Job = {
  id: string;
  role: L;
  company: L;
  /** Company logo for a white card, in public/. */
  logo?: string;
  /** Short name for the career timeline; defaults to the company name. */
  short?: L;
  location: L;
  start: string; // YYYY or MM/YYYY
  end: string | null; // null = present
  summary: L;
  highlights: L[];
  sector: L;
  /** Headline results, shown as figures on the ticket (taken from the highlights). */
  metrics?: Metric[];
};

export type Metric = { value: string; label: L };

export const experience: Job[] = [
  {
    id: 'saipem',
    role: { en: 'Senior Data Analyst', ar: 'محلل بيانات أول' },
    company: { en: 'Saipem', ar: 'سايبم (Saipem)' },
    logo: '/img/company/saipem.svg',
    location: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
    sector: { en: 'Oil & Gas', ar: 'النفط والغاز' },
    start: '2026',
    end: null,
    summary: {
      en: 'Analyzing high-value Oil & Gas operational datasets and designing integrated data flow pipelines to optimize system efficiency and business decision-making.',
      ar: 'تحليل مجموعات بيانات النفط والغاز عالية القيمة وتصميم قنوات تدفق البيانات المتكاملة لتحسين كفاءة النظام ودعم اتخاذ القرارات القائمة على البيانات.',
    },
    highlights: [
      {
        en: 'Analyze Oil and Gas data and interpret data (production, drilling, and reservoir data) to generate actionable insights and KPIs, build dashboards, and support data-driven decision-making using tools like SQL and Power BI.',
        ar: 'تحليل وتفسير بيانات النفط والغاز (بيانات الإنتاج والحفر والمكامن) لتوليد مؤشرات أداء رئيسية (KPIs) قابلة للتنفيذ، وبناء لوحات معلومات تفاعلية، ودعم اتخاذ القرارات القائمة على البيانات باستخدام أدوات مثل SQL و Power BI.',
      },
      {
        en: 'Design and manage system integrations between different platforms (APIs, databases, third-party systems) to ensure smooth data flow and improve overall system efficiency.',
        ar: 'تصميم وإدارة تكامل الأنظمة بين المنصات المختلفة (واجهات برمجة التطبيقات APIs، وقواعد البيانات، وأنظمة الطرف الثالث) لضمان تدفق سلس للبيانات وتحسين الكفاءة العامة للنظام.',
      },
    ],
  },
  {
    id: 'ncsi',
    role: { en: 'Data Scientist', ar: 'أخصائي علوم بيانات' },
    company: { en: 'National Centre for Statistics and Information (NCSI)', ar: 'المركز الوطني للإحصاء والمعلومات' },
    short: { en: 'National Centre for Statistics (NCSI)', ar: 'المركز الوطني للإحصاء' },
    metrics: [
      { value: '90%', label: { en: 'more reliable data', ar: 'تحسّن في موثوقية البيانات' } },
      { value: '100%', label: { en: 'cross-sector integrity', ar: 'تكامل البيانات بين القطاعات' } },
      { value: '5', label: { en: 'frameworks adopted', ar: 'أطر تحليلية معتمدة' } },
    ],
    location: { en: 'Muscat, Oman', ar: 'مسقط، عُمان' },
    sector: { en: 'Government statistics', ar: 'الإحصاء الحكومي' },
    start: '2024',
    end: '2026',
    summary: {
      en: 'Leading advanced data analytics initiatives by delivering high-impact strategic reports. I optimized multi-sector data processing workflows, significantly enhancing the national data infrastructure and decision-making capabilities.',
      ar: 'قيادة مبادرات التحليل الاستراتيجي على مستوى وطني من خلال بناء أطر ذكاء معلوماتي عالية الأثر. قمت بتحسين الأنظمة البيئية للبيانات متعددة القطاعات، مما أثر بشكل مباشر على رسم السياسات الحكومية وتعزيز البنية المعلوماتية للدولة.',
    },
    highlights: [
      {
        en: 'Participated in the harmonization of complex national datasets, ensuring 100% cross-sector integrity.',
        ar: 'المشاركة في مشروع مواءمة وحوكمة قواعد البيانات الوطنية المعقدة لضمان تكامل البيانات بنسبة 100%.',
      },
      {
        en: 'Engineered five foundational analytical frameworks adopted for high-level strategic directives.',
        ar: 'هندسة خمسة أطر عمل تحليلية تم اعتمادها في توجيه القرارات السيادية العليا.',
      },
      {
        en: 'Architected interactive public intelligence platforms, increasing data transparency and citizen engagement.',
        ar: 'تصميم منصات ذكاء معلوماتي تفاعلية للجمهور، مما أدى لتعزيز الشفافية والمشاركة المجتمعية.',
      },
      {
        en: 'Catalyzed a 90% improvement in data reliability through automated validation and governance protocols.',
        ar: 'تحقيق نقلة نوعية بنسبة 90% في موثوقية البيانات عبر المؤسسات من خلال بروتوكولات الأتمتة والحوكمة.',
      },
    ],
  },
  {
    id: 'systems-egypt',
    role: { en: 'Data Analyst', ar: 'محلل بيانات' },
    company: { en: 'Systems Egypt', ar: 'سيستمز إيجيبت' },
    location: { en: 'Smart Village, Egypt', ar: 'القرية الذكية، مصر' },
    sector: { en: 'Enterprise software', ar: 'البرمجيات المؤسسية' },
    start: '2024',
    end: '2024',
    summary: {
      en: 'Specialized in database optimization, BI pipeline architecture, and enterprise dashboard reporting, translating complex requirements into robust and secure data warehousing solutions.',
      ar: 'متخصص في تحسين قواعد البيانات، وهندسة قنوات ذكاء الأعمال (BI)، وتطوير لوحات المعلومات للمؤسسات، مع تحويل المتطلبات المعقدة إلى حلول مستودعات بيانات قوية وآمنة.',
    },
    highlights: [
      {
        en: 'Designed and optimized database architecture, developed complex SQL queries, stored procedures, and ensured performance tuning and security.',
        ar: 'تصميم وتحسين بنية قواعد البيانات، وتطوير استعلامات SQL معقدة وإجراءات مخزنة (Stored Procedures)، وضمان ضبط الأداء والحماية الأمنية.',
      },
      {
        en: 'Built multi-dimensional data models and transformed raw data into meaningful business insights aligned with BI requirements.',
        ar: 'بناء نماذج بيانات متعددة الأبعاد وتحويل البيانات الخام إلى رؤى أعمال قيمة تتماشى مع متطلبات ذكاء الأعمال (BI).',
      },
      {
        en: 'Developed interactive dashboards and reports using Power BI, including advanced DAX queries and performance analysis.',
        ar: 'تطوير لوحات معلومات وتقارير تفاعلية باستخدام Power BI، بما في ذلك استعلامات DAX المتقدمة وتحليل الأداء.',
      },
      {
        en: 'Worked with SSIS & SSRS, documented data processes, and translated business needs into scalable technical and BI solutions.',
        ar: 'العمل باستخدام تقنيات SSIS و SSRS، وتوثيق عمليات البيانات، وتحويل احتياجات العمل إلى حلول تقنية وحلول ذكاء أعمال قابلة للتطوير.',
      },
    ],
  },
  {
    id: 'tamkeen',
    role: { en: 'Data Analyst', ar: 'محلل بيانات' },
    company: { en: 'Al Ahly Tamkeen for Microfinance', ar: 'الأهلي تمكين للتمويل الأصغر' },
    metrics: [{ value: '30%', label: { en: 'better capital allocation', ar: 'كفاءة أعلى في توزيع رأس المال' } }],
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    sector: { en: 'Microfinance', ar: 'التمويل الأصغر' },
    start: '2022',
    end: '2024',
    summary: {
      en: 'Orchestrated enterprise-level data modeling and QA initiatives, delivering real-time BI ecosystems that provided leadership with granular operational foresight.',
      ar: 'إدارة وتوجيه مشاريع نمذجة البيانات وضمان الجودة على مستوى المؤسسة، مع بناء بيئات ذكاء أعمال (BI) قدمت للقيادة رؤية تشغيلية دقيقة وفورية.',
    },
    highlights: [
      {
        en: 'Designed scalable data architectures to handle microfinance transaction volumes with high performance.',
        ar: 'تصميم بنية تحتية للبيانات قابلة للتوسع للتعامل مع التدفقات الضخمة لعمليات التمويل الأصغر بكفاءة عالية.',
      },
      {
        en: 'Developed executive BI suites that drove a 30% increase in capital allocation efficiency.',
        ar: 'تطوير حزم ذكاء أعمال تنفيذية ساهمت في رفع كفاءة تخصيص رأس المال بنسبة 30%.',
      },
      {
        en: 'Implemented mission-critical ETL workflows, achieving near-perfect data accuracy across the organization.',
        ar: 'تنفيذ تدفقات (ETL) بالغة الأهمية، محققةً دقة بيانات شبه كاملة على مستوى كافة إدارات المؤسسة.',
      },
      {
        en: 'Identified key growth drivers and risk patterns through advanced predictive modeling of borrower lifecycles.',
        ar: 'تحديد المحركات الرئيسية للنمو وأنماط المخاطر عبر نماذج تنبؤية متقدمة لدورات حياة المقترضين.',
      },
      {
        en: 'Cultivated a data-driven culture by leading internal workshops on analytical best practices.',
        ar: 'تعزيز ثقافة اتخاذ القرار المبني على البيانات عبر قيادة ورش عمل داخلية لأفضل الممارسات التحليلية.',
      },
    ],
  },
  {
    id: 'fresh',
    role: { en: 'Data Analyst', ar: 'محلل بيانات' },
    company: { en: 'Fresh Electric for Home Appliances', ar: 'فريش إليكتريك للأجهزة المنزلية' },
    metrics: [{ value: '20+', label: { en: 'hours saved every week', ar: 'ساعة توفير أسبوعياً' } }, { value: '150+', label: { en: 'distribution points analysed', ar: 'نقطة توزيع تم تحليلها' } }],
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    sector: { en: 'Retail & manufacturing', ar: 'التصنيع والتجزئة' },
    start: '2020',
    end: '2021',
    summary: {
      en: 'Leveraged statistical modeling to optimize marketing ROI and visualize market penetration trends.',
      ar: 'استخدام النمذجة الإحصائية لتحسين العائد على الاستثمار التسويقي وتصوير اتجاهات اختراق السوق.',
    },
    highlights: [
      {
        en: 'Automated reporting pipelines, reclaiming 20+ hours of productivity per week.',
        ar: 'أتمتة خطوط إنتاج التقارير، مما أدى لاستعادة أكثر من 20 ساعة عمل أسبوعياً من الإنتاجية.',
      },
      {
        en: 'Built interactive Power BI dashboards to track real-time sales performance across diverse channels.',
        ar: 'بناء لوحات معلومات تفاعلية (Power BI) لتتبع أداء المبيعات اللحظي عبر القنوات المتنوعة.',
      },
      {
        en: 'Analyzed cross-channel marketing efficiency for 150+ regional distribution points.',
        ar: 'تحليل كفاءة الحملات التسويقية لأكثر من 150 نقطة توزيع إقليمية.',
      },
    ],
  },
];

export type Training = {
  id: string;
  role: L;
  org: L;
  location: L;
  period: string;
  summary: L;
  highlights: L[];
};

export const training: Training[] = [
  {
    id: 'sig',
    role: { en: 'AI & Power BI Trainer', ar: 'مدرب الذكاء الاصطناعي وPower BI' },
    org: { en: 'Smart Investment Gateway (SIG)', ar: 'بوابة الاستثمار الذكي (SIG)' },
    location: { en: 'Muscat, Oman', ar: 'مسقط، عُمان' },
    period: '01/2026 – 02/2026',
    summary: {
      en: 'Transforming Data into Impactful Visual Stories.',
      ar: 'تحويل البيانات إلى قصص بصرية مؤثرة.',
    },
    highlights: [
      {
        en: 'Power BI for Economic Media – turning numbers into clear, visual insights.',
        ar: 'Power BI للإعلام الاقتصادي - تحويل الأرقام إلى رؤى بصرية واضحة.',
      },
      {
        en: 'Artificial Intelligence in Journalism – from smart summarization to uncovering hidden trends.',
        ar: 'الذكاء الاصطناعي في الصحافة - من التلخيص الذكي إلى الكشف عن الاتجاهات الخفية.',
      },
      {
        en: 'Hands-on Workshop – analyzing Foreign Direct Investment (FDI) data in Oman.',
        ar: 'ورشة عمل تفاعلية - تحليل بيانات الاستثمار الأجنبي المباشر (FDI) في عُمان.',
      },
      {
        en: 'Guided participants in building an interactive dashboard from scratch.',
        ar: 'توجيه المشاركين في بناء لوحة معلومات تفاعلية بالكامل من الصفر.',
      },
    ],
  },
  {
    id: 'ncsi-training',
    role: { en: 'Dashboard Trainer', ar: 'مدرب لوحات المعلومات' },
    org: { en: 'Ministry of Social Development × NCSI', ar: 'وزارة التنمية الاجتماعية × المركز الوطني للإحصاء' },
    location: { en: 'Muscat, Oman', ar: 'مسقط، عُمان' },
    period: '02/2026',
    summary: {
      en: 'Trained ministry staff to use the "Women in the Sultanate of Oman" dashboards for evidence-based policy.',
      ar: 'تدريب موظفي الوزارة على استخدام لوحات "المرأة في سلطنة عُمان" لصنع سياسات مبنية على الأدلة.',
    },
    highlights: [
      { en: 'Walked through population, education and labour-market indicators.', ar: 'استعراض مؤشرات السكان والتعليم وسوق العمل.' },
      { en: 'Focused on reading the data correctly, not just clicking filters.', ar: 'التركيز على قراءة البيانات بشكل صحيح وليس مجرد استخدام الفلاتر.' },
    ],
  },
  {
    id: 'salamair',
    role: { en: 'Power BI Trainer', ar: 'مدرب Power BI' },
    org: { en: 'SalamAir (with Talent Arabia)', ar: 'طيران السلام (بالتعاون مع Talent Arabia)' },
    location: { en: 'Muscat, Oman', ar: 'مسقط، عُمان' },
    period: '01/2025 – 02/2025',
    summary: {
      en: 'Delivered a hands-on Power BI workshop in collaboration with Talent Arabia.',
      ar: 'تقديم ورشة عمل تفاعلية في Power BI بالتعاون مع Talent Arabia.',
    },
    highlights: [
      {
        en: 'Focused on data visualization and SalamAir\'s operational dashboard development.',
        ar: 'التركيز على تصور البيانات وتطوير لوحات المعلومات التشغيلية لطيران السلام.',
      },
      {
        en: 'Guided teams in building interactive, insight-driven reports to support smarter, data-driven decision-making.',
        ar: 'توجيه الفرق لبناء تقارير تفاعلية مبنية على الرؤى لدعم اتخاذ قرارات ذكية ومبنية على البيانات.',
      },
      {
        en: 'Strengthened stakeholders\' analytical capabilities by translating business needs into Power BI solutions.',
        ar: 'تعزيز القدرات التحليلية للمستفيدين من خلال ترجمة متطلبات الأعمال لحلول Power BI فعالة.',
      },
    ],
  },
  {
    id: 'samsung',
    role: { en: 'AI Instructor', ar: 'مدرب ذكاء اصطناعي' },
    org: { en: 'Samsung Innovation Campus', ar: 'Samsung Innovation Campus' },
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    period: '07/2023 – 11/2024',
    summary: {
      en: 'Delivered structured training in Artificial Intelligence concepts, Python programming, and data fundamentals.',
      ar: 'تقديم تدريب مهيكل في مفاهيم الذكاء الاصطناعي، وبرمجة بايثون، وأساسيات البيانات.',
    },
    highlights: [
      {
        en: 'Guided participants through hands-on machine learning and data analysis projects.',
        ar: 'توجيه المشاركين من خلال مشاريع عملية في التعلم الآلي وتحليل البيانات لتطبيق المعرفة النظرية.',
      },
      {
        en: 'Mentored learners in problem-solving, model development, and presenting data-driven solutions.',
        ar: 'إرشاد وتدريب المتعلمين في حل المشكلات، وتطوير النماذج، وتقديم الحلول القائمة على البيانات بفعالية.',
      },
      {
        en: 'Fostered a deep understanding of standard AI lifecycle practices and algorithms.',
        ar: 'تعزيز التفكير المنطقي والمهارات الرياضية والإحصائية لبناء نماذج ذكية قوية.',
      },
    ],
  },
  {
    id: 'machinfy',
    role: { en: 'Data Science Instructor', ar: 'مدرب علوم بيانات' },
    org: { en: 'Machinfy', ar: 'Machinfy' },
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    period: '03/2023 – 03/2024',
    summary: {
      en: 'Planned and delivered end-to-end data science training programs covering Python, statistics, and ML concepts.',
      ar: 'تخطيط وتقديم برامج تدريبية متكاملة لعلوم البيانات تغطي بايثون، الإحصاء، ومفاهيم التعلم الآلي.',
    },
    highlights: [
      {
        en: 'Translated complex data science theories into practical exercises, case studies, and real-world applications.',
        ar: 'ترجمة نظريات علوم البيانات المعقدة إلى تمارين عملية، ودراسات حالة، وتطبيقات واقعية.',
      },
      {
        en: 'Evaluated trainees\' performance and provided detailed technical guidance on project work.',
        ar: 'تقييم أداء المتدربين وتقديم التوجيه التقني المستمر لتطوير المشاريع.',
      },
      {
        en: 'Supported learners in building and deploying custom data-driven solutions.',
        ar: 'دعم الدارسين لبناء وتطوير حلول برمجية متقدمة مبنية على تحليل البيانات.',
      },
    ],
  },
  {
    id: 'array',
    role: { en: 'AI Instructor', ar: 'مدرب ذكاء اصطناعي' },
    org: { en: 'Array', ar: 'Array' },
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    period: '10/2022 – 11/2023',
    summary: {
      en: 'Contributed to the development and structuring of the AI Diploma curriculum and training materials.',
      ar: 'المساهمة في تطوير وهيكلة منهج دبلوم الذكاء الاصطناعي والمواد التدريبية.',
    },
    highlights: [
      {
        en: 'Delivered comprehensive AI sessions covering core concepts, tools, and practical applications.',
        ar: 'تقديم جلسات شاملة في الذكاء الاصطناعي تغطي المفاهيم الأساسية، الأدوات، والتطبيقات العملية.',
      },
      {
        en: 'Supported learners through hands-on exercises and real-world case studies.',
        ar: 'دعم المتعلمين من خلال التمارين التطبيقية ودراسات الحالة الواقعية لتعزيز الفهم التقني.',
      },
      {
        en: 'Strengthened trainees\' technical understanding of machine learning models.',
        ar: 'تقوية الاستيعاب البرمجي والرياضياتي للشبكات العصبية والخوارزميات الذكية.',
      },
    ],
  },
  {
    id: 'iti-juniors',
    role: { en: 'AI Instructor for Juniors', ar: 'مدرب ذكاء اصطناعي للناشئين' },
    org: { en: 'Information Technology Institute (ITI)', ar: 'معهد تكنولوجيا المعلومات (ITI)' },
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    period: '09/2022 – 03/2024',
    summary: {
      en: 'Delivered engaging AI sessions for junior students introducing core concepts in a simplified and interactive way.',
      ar: 'تقديم جلسات ذكاء اصطناعي شيقة وتفاعلية للطلاب الصغار في فرع ITI بالقرية الذكية.',
    },
    highlights: [
      {
        en: 'Developed and customized educational content using Scratch to make programming and AI accessible for kids.',
        ar: 'تطوير وتخصيص محتوى تعليمي تفاعلي باستخدام Scratch لتبسيط البرمجة وأساسيات الذكاء الاصطناعي للأطفال.',
      },
      {
        en: 'Fostered creativity and logical thinking through hands-on activities.',
        ar: 'تحفيز التفكير الإبداعي والمنطقي من خلال أنشطة عملية وأساليب التعلم القائم على المشاريع.',
      },
      {
        en: 'Nurtured project-based learning approaches to solve elementary engineering problems.',
        ar: 'بناء جيل واعٍ تقنياً من خلال التوجيه التربوي والتقني البسيط والملهم.',
      },
    ],
  },
];

export type Category = 'bi' | 'ml' | 'dl' | 'automation' | 'data-eng' | 'software';

export const categories: Record<Category, L> = {
  bi: { en: 'BI & dashboards', ar: 'ذكاء الأعمال واللوحات' },
  ml: { en: 'Machine learning', ar: 'تعلم الآلة' },
  dl: { en: 'Deep learning & vision', ar: 'التعلم العميق والرؤية' },
  automation: { en: 'AI automation', ar: 'الأتمتة بالذكاء الاصطناعي' },
  'data-eng': { en: 'Data engineering', ar: 'هندسة البيانات' },
  software: { en: 'Software', ar: 'برمجيات' },
};

export type Project = {
  id: string;
  title: L;
  summary: L;
  category: Category;
  stack: string[];
  context?: L; // where it was done
  image?: string;
  featured?: boolean;
  links: { code?: string; live?: string; download?: string; post?: string };
  metrics?: Metric[];
  caseStudy?: { problem: L; approach: L; outcome: L };
  /** Extra detail blocks shown in the project dialog (my role, components, challenges). */
  sections?: { title: L; items: L[] }[];
  /** Photos shown in the project dialog. */
  gallery?: { src: string; caption: L }[];
  /** People who worked on it with me. */
  team?: { name: L; role: L }[];
};

export const projects: Project[] = [
  {
    id: 'kangaroo-soft',
    metrics: [{ value: '8', label: { en: 'connected applications', ar: 'تطبيقات مترابطة' } }, { value: '100%', label: { en: 'print-scale accuracy', ar: 'دقة مقياس الطباعة' } }],
    featured: true,
    title: { en: 'Kangaroo Soft — Cheque Printing & Management', ar: 'Kangaroo Soft — نظام طباعة وإدارة الصكوك' },
    summary: {
      en: 'An enterprise system that runs the full life cycle of bank cheques for Wahda Bank in Libya — from the branch print request, through central printing and hand-over, to cashing and electronic verification.',
      ar: 'نظام مؤسسي متكامل يدير دورة حياة الصكوك البنكية لمصرف الوحدة في ليبيا بالكامل: من طلب الطباعة في الفرع، مروراً بالطباعة المركزية والتسليم للعميل، وصولاً إلى الصرف والتحقق الإلكتروني من صحة الصك.',
    },
    context: { en: 'Etqan Tech × Wahda Bank, Libya · 2026', ar: 'إتقان تِك × مصرف الوحدة، ليبيا · 2026' },
    category: 'software',
    stack: ['Oracle APEX', 'Oracle Database 19c', 'PL/SQL', 'ORDS', 'jsPDF', 'QR codes', 'Python'],
    image: '/img/work/kangaroo-award-team.webp',
    links: { post: 'https://lnkd.in/p/dbW8ZRBH' },
    caseStudy: {
      problem: {
        en: 'The bank needed one secure system for every step of a cheque’s life — requesting, printing, stock, hand-over, cashing and checking whether a cheque is genuine — shared by branches, print centres, warehouses and management, in Arabic and English.',
        ar: 'احتاج المصرف إلى نظام واحد آمن لكل مراحل حياة الصك: الطلب والطباعة والمخزون والتسليم والصرف والتحقق من صحته، يخدم الفروع ومراكز الطباعة والمخازن والإدارة العليا، بالعربية والإنجليزية.',
      },
      approach: {
        en: 'I designed and built the architecture: eight Oracle APEX applications on one Oracle 19c data model with a shared security and session layer, PL/SQL business logic, per-branch cheque numbering and QR-based anti-forgery verification.',
        ar: 'صمّمت وبنيت البنية المعمارية: ثمانية تطبيقات Oracle APEX على نموذج بيانات واحد في Oracle 19c، مع طبقة أمان وجلسات موحّدة، ومنطق أعمال بـ PL/SQL، وترقيم صكوك مستقل لكل فرع، وتحقق مقاوم للتزوير عبر رمز QR.',
      },
      outcome: {
        en: 'Delivered on-premise to Wahda Bank. Recognised by Etqan Tech with a Certificate of Appreciation and an award plaque (November 2026).',
        ar: 'سُلّم لمصرف الوحدة على خوادمه الداخلية. وحصلت عنه على شهادة تقدير ودرع تكريم من إتقان تِك (نوفمبر 2026).',
      },
    },
    sections: [
      {
        title: { en: 'My role', ar: 'دوري' },
        items: [
          { en: 'Designed the multi-application architecture and the roles-and-permissions model.', ar: 'تصميم البنية المعمارية للنظام متعدد التطبيقات وتحديد نموذج الأدوار والصلاحيات.' },
          { en: 'Built the application pages in Oracle APEX and the database logic in PL/SQL (functions, procedures and triggers).', ar: 'بناء واجهات وصفحات التطبيقات في Oracle APEX وكتابة منطق قواعد البيانات بـ PL/SQL (دوال، إجراءات، ومشغّلات triggers).' },
          { en: 'Designed cheque numbering per branch and book, and QR-based anti-forgery verification.', ar: 'تصميم آليات ترقيم الشيكات لكل فرع ودفتر، ونظام التحقق المقاوم للتزوير عبر رمز QR.' },
          { en: 'Solved precise cheque print alignment in production.', ar: 'حل مشكلات الطباعة الدقيقة (محاذاة الشيك) على مستوى الإنتاج.' },
          { en: 'Built one security and session system across all applications, with Arabic/English support.', ar: 'بناء نظام أمان وجلسات موحّد عبر كل التطبيقات، ودعم تعدد اللغات.' },
          { en: 'Merged applications and roles into a single-employee app, and connected stock management with re-order alerts.', ar: 'دمج التطبيقات وتوحيد الأدوار (تطبيق "الموظف الواحد")، وتكامل إدارة المخازن مع تنبيهات إعادة الطلب.' },
        ],
      },
      {
        title: { en: 'The eight applications', ar: 'التطبيقات الثمانية' },
        items: [
          { en: 'Print Centre — central cheque printing, paper stock, stock-takes and destruction.', ar: 'Print Centre — الطباعة المركزية للشيكات، وإدارة مخزون الأوراق، والجرد، والإتلاف.' },
          { en: 'Branch Portal — print requests, hand-over to customers, cashing and blocking lost books.', ar: 'Branch Portal — طلب الطباعة من الفروع، والتسليم للعملاء، والصرف، وحجب الدفاتر المفقودة.' },
          { en: 'Cheque Studio — designing cheque print templates (dimensions, fields, fonts).', ar: 'Cheque Studio — تصميم وإدارة قوالب طباعة الشيكات (الأبعاد، الحقول، الخطوط).' },
          { en: 'Static Editor — branches, printers, request permissions and numbering control.', ar: 'Static Editor — إدارة البيانات الثابتة: الفروع، الطابعات، صلاحيات الطلب، والتحكم في ترقيم الشيكات.' },
          { en: 'Cheque Validator — checks a cheque as valid, lost or forged by cheque number, sheet number and QR.', ar: 'Cheque Validator — التحقق من صحة الشيك (صحيح / مفقود / مزوّر) عبر رقم الشيك ورقم الورقة والـ QR.' },
          { en: 'Stock Manager — warehouses, stock monitoring and supply requests with instant alerts.', ar: 'Stock Manager — إدارة المخازن، ومراقبة المخزون، وطلبات التوريد مع تنبيهات فورية.' },
          { en: 'Admin Console — users, roles, security and session settings.', ar: 'Admin Console — إدارة المستخدمين والأدوار وإعدادات الأمان والجلسات.' },
          { en: 'Single-Employee App — request, print and hand-over in one role for small branches.', ar: 'Single-Employee App — تطبيق موحّد يدمج الطلب والطباعة والتسليم في دور واحد للفروع الصغيرة.' },
        ],
      },
      {
        title: { en: 'Technical challenges solved', ar: 'أبرز التحديات التقنية والحلول' },
        items: [
          { en: 'Cheque numbering: an independent counter per branch and book, 7- or 9-digit numbers depending on the route, with roll-over and restart per book while keeping the sequence intact.', ar: 'ترقيم الشيكات: عدّاد مستقل لكل فرع ودفتر، مع أرقام من 7 و 9 خانات حسب المسار، ومنطق تدوير العدّاد وإعادة البدء لكل دفتر مع ضمان التسلسل.' },
          { en: 'Anti-forgery: a strong random value inside each cheque’s QR code, and a separate validator that returns valid, lost or forged without exposing sensitive data.', ar: 'التحقق ومقاومة التزوير: قيمة عشوائية قوية داخل رمز QR لكل شيك، مع تطبيق تحقق منفصل يُرجِع نتيجة (صحيح / مفقود / مزوّر) دون كشف بيانات حساسة.' },
          { en: 'Print alignment: Chrome rescaled the PDF and broke alignment; a local silent printer (Python + SumatraPDF) now prints at exactly 100% with no dialogs.', ar: 'محاذاة الطباعة: كان متصفّح Chrome يُعيد قياس ملف الـ PDF ويُفسد محاذاة الشيك؛ والحل كان طابعاً صامتاً محلياً (Python + SumatraPDF) يطبع بدقة 100% بلا إعادة قياس ولا نوافذ حوار.' },
          { en: 'Security and sessions: single-device sign-in that ends the old session, plus a configurable idle timeout, applied to every application.', ar: 'الأمان والجلسات: نظام موحّد (تسجيل دخول بجهاز واحد مع إنهاء الجلسة القديمة، ومهلة خمول قابلة للضبط) طُبّق على كل التطبيقات.' },
          { en: 'Stock integration: automatic paper re-orders from the print centre to the warehouse, with exactly one alert per shortage via a scheduled check.', ar: 'تكامل المخازن: إعادة طلب أوراق تلقائية من مركز الطباعة إلى إدارة المخازن، مع تنبيه فوري واحد لكل حالة نقص (بلا تكرار) عبر فحص دوري مجدول.' },
        ],
      },
    ],
    team: [
      { name: { en: 'Eng. Haitham Foda', ar: 'م. هيثم فودة' }, role: { en: 'CEO & Founder, Etqan Tech', ar: 'الرئيس التنفيذي والمؤسس، إتقان تِك' } },
      { name: { en: 'Dr. Khaled Foda', ar: 'د. خالد فودة' }, role: { en: 'Project Manager', ar: 'مدير المشروع' } },
      { name: { en: 'Eng. Amira Foda', ar: 'م. أميرة فودة' }, role: { en: 'Technical & Business Consultant', ar: 'استشارية تقنية وأعمال' } },
      { name: { en: 'Eng. Youssef Galal', ar: 'م. يوسف جلال' }, role: { en: 'Business Consultant', ar: 'استشاري أعمال' } },
    ],
    gallery: [
      { src: '/img/work/kangaroo-award-team.webp', caption: { en: 'Award ceremony at Etqan Tech with the project team', ar: 'حفل التكريم في إتقان تِك مع فريق المشروع' } },
      { src: '/img/work/kangaroo-wahda-bank-team.webp', caption: { en: 'With the Wahda Bank team in Libya', ar: 'مع فريق مصرف الوحدة في ليبيا' } },
      { src: '/img/work/kangaroo-award-plaque-handover.webp', caption: { en: 'Receiving the appreciation plaque', ar: 'استلام درع التكريم' } },
      { src: '/img/work/kangaroo-plaque.webp', caption: { en: 'Plaque for the Kangaroo-Soft Chequebook Management System', ar: 'درع تكريم نظام Kangaroo-Soft لإدارة دفاتر الشيكات' } },
      { src: '/img/work/kangaroo-certificate.webp', caption: { en: 'Certificate of Appreciation, Etqan Tech — November 2026', ar: 'شهادة تقدير من إتقان تِك — نوفمبر 2026' } },
    ],
  },
  {
    id: 'lahza-gold',
    metrics: [
      { value: '1,440', label: { en: 'price readings a day', ar: 'قراءة سعر يومياً' } },
      { value: '2,555', label: { en: 'days of price history', ar: 'يوماً من الأسعار التاريخية' } },
      { value: '24/7', label: { en: 'runs unattended', ar: 'يعمل تلقائياً' } },
    ],
    featured: true,
    title: { en: 'Lahza — AI Gold Price Tracker', ar: 'لحظة بلحظة — متابعة الذهب بالذكاء الاصطناعي' },
    summary: {
      en: 'An end-to-end AI system that tracks gold prices in Egypt every minute, forecasts tomorrow’s price and explains whether the market leans towards buying or selling — through an interactive website and a public Telegram bot.',
      ar: 'منظومة ذكاء اصطناعي متكاملة تتابع أسعار الذهب في مصر كل دقيقة، وتتوقع سعر الغد، وتشرح هل يميل السوق إلى الشراء أم البيع، عبر موقع تفاعلي وبوت تليجرام عام.',
    },
    context: { en: 'Personal project · 2026', ar: 'مشروع شخصي · 2026' },
    category: 'ml',
    stack: ['Python', 'LightGBM', 'FastAPI', 'scikit-learn', 'pandas', 'SQLite', 'APScheduler', 'WebGL', 'Telegram Bot API', 'Render'],
    image: '/img/work/lahza-home.webp',
    links: { live: 'https://lahza-gold.onrender.com/', code: 'https://github.com/alhasangamal/Gold-Price' },
    caseStudy: {
      problem: {
        en: '“Should I buy gold now, or wait?” Prices in Egypt move every minute, the information is scattered across sites and groups, and technical analysis is written in jargon most people can’t read.',
        ar: '«أشتري ذهباً الآن أم أنتظر؟» الأسعار في مصر تتحرك كل دقيقة، والمعلومات متفرقة بين المواقع والمجموعات، والتحليل الفني مكتوب بمصطلحات لا يفهمها أغلب الناس.',
      },
      approach: {
        en: 'I built the whole pipeline: a scraper that runs every 60 seconds, a SQLite history going back to 2020, a LightGBM + ExtraTrees + Ridge ensemble tested walk-forward, and a −100 to +100 buy/sell score that gives its reasons in plain language.',
        ar: 'بنيت المنظومة كاملة: أداة تسحب الأسعار كل 60 ثانية، وقاعدة بيانات SQLite تعود إلى 2020، ونماذج LightGBM وExtraTrees وRidge مجتمعة ومختبرة بطريقة Walk-forward، ومؤشر شراء/بيع من −100 إلى +100 يشرح أسبابه بلغة بسيطة.',
      },
      outcome: {
        en: 'Live on the web and Telegram, with its accuracy shown openly: next-day direction right on about 56% of days, and the real price inside the forecast range on about 80%.',
        ar: 'يعمل الآن على الويب وتليجرام، ويعرض دقته بوضوح: اتجاه الغد صحيح في حوالي 56% من الأيام، والسعر الفعلي داخل النطاق المتوقع في حوالي 80% منها.',
      },
    },
    sections: [
      {
        title: { en: 'What it does', ar: 'ماذا يقدّم' },
        items: [
          { en: 'Live prices for 24k, 21k, 18k and 14k gold, the gold pound, the ounce and the dollar rate, refreshed every minute.', ar: 'أسعار مباشرة لعيارات 24 و21 و18 و14 والجنيه الذهب والأونصة والدولار، تتحدّث كل دقيقة.' },
          { en: 'Market Scale: two LightGBM models plus technical factors, each with its weight and a one-sentence explanation.', ar: 'ميزان السوق: نموذجا LightGBM مع عوامل فنية، ولكل عامل وزنه وجملة بسيطة تشرحه.' },
          { en: 'Next-day forecast shown as a range, not just a single number.', ar: 'توقع سعر الغد في صورة نطاق، لا رقم واحد فقط.' },
          { en: 'Telegram bot (@gold_23_21_18_bot): hourly reports with charts, and replies to /now, /predict and /signal.', ar: 'بوت تليجرام (@gold_23_21_18_bot): تقارير كل ساعة برسوم بيانية، وردود على /now و/predict و/signal.' },
          { en: 'Arabic website with a hand-drawn character that reacts to the market, interactive charts, a gold calculator, and light and dark modes.', ar: 'موقع عربي بشخصية مرسومة تتفاعل مع السوق، ورسوم تفاعلية، وحاسبة ذهب، ووضعين نهاري وليلي.' },
          { en: 'An analytical tool, not investment advice.', ar: 'أداة تحليلية، وليست نصيحة استثمارية.' },
        ],
      },
      {
        title: { en: 'Technical challenges solved', ar: 'أبرز التحديات التقنية والحلول' },
        items: [
          { en: 'The first model (5 days ahead) had no edge over guessing in back-tests, so I dropped it and focused on the next day.', ar: 'أول نموذج (توقع 5 أيام) لم يتفوق على التخمين في الاختبارات، فاستبعدته وركّزت على اليوم التالي.' },
          { en: 'Self-checking: it retrains every night, compares its forecasts with real prices and lowers its own confidence when accuracy drops.', ar: 'مراجعة ذاتية: يعيد التدريب كل ليلة، ويقارن توقعاته بالأسعار الفعلية، ويخفض ثقته بنفسه إذا تراجعت الدقة.' },
          { en: 'The free server wipes its disk on restart, so data is backed up to GitHub every 10 minutes and restored automatically; an empty copy can never overwrite real data.', ar: 'الخادم المجاني يمسح القرص مع كل إعادة تشغيل، لذلك تُحفظ البيانات على GitHub كل 10 دقائق وتُستعاد تلقائياً، ولا يمكن لنسخة فارغة أن تستبدل البيانات الحقيقية.' },
          { en: 'A newer library on the server broke the saved models; versions are now pinned and the model retrains itself if its file won’t load.', ar: 'نسخة أحدث من مكتبة على الخادم عطّلت النماذج المحفوظة، فثبّتُّ الإصدارات وأصبح النموذج يعيد تدريب نفسه إذا تعذّر فتح ملفه.' },
          { en: '45 automated tests cover the bot, the reports and the backups.', ar: '45 اختباراً آلياً تغطي البوت والتقارير والنسخ الاحتياطي.' },
        ],
      },
    ],
    gallery: [
      { src: '/img/work/lahza-scale.webp', caption: { en: 'Market Scale: buy or sell, and why', ar: 'ميزان السوق: شراء أم بيع، ولماذا' } },
      { src: '/img/work/lahza-forecast.webp', caption: { en: 'Tomorrow’s price with its likely range', ar: 'سعر الغد مع النطاق المرجّح' } },
      { src: '/img/work/lahza-chart.webp', caption: { en: 'Interactive price chart', ar: 'الرسم التفاعلي لحركة السعر' } },
      { src: '/img/work/lahza-telegram.webp', caption: { en: 'Hourly chart sent by the Telegram bot', ar: 'الرسم الذي يرسله بوت تليجرام كل ساعة' } },
      { src: '/img/work/lahza-dark.webp', caption: { en: 'The site in dark mode', ar: 'الموقع في الوضع الليلي' } },
    ],
  },
  {
    id: 'women-oman',
    featured: true,
    title: { en: 'Women in the Sultanate of Oman', ar: 'المرأة في سلطنة عُمان' },
    summary: {
      en: 'Bilingual Power BI reports on the key indicators for women in Oman — population, health, education, labour market, social protection and participation.',
      ar: 'تقارير Power BI ثنائية اللغة لأهم مؤشرات المرأة في عُمان: السكان، والصحة، والتعليم، وسوق العمل، والحماية الاجتماعية، والمشاركة.',
    },
    context: { en: 'NCSI, Oman', ar: 'المركز الوطني للإحصاء، عُمان' },
    category: 'bi',
    stack: ['Power BI', 'DAX', 'Data modelling', 'Arabic/English UI'],
    image: '/img/work/women-oman-dashboard.webp',
    links: {
      live: 'https://app.powerbi.com/view?r=eyJrIjoiMDM0MzJmYWItMjEwZS00YmVhLTk3MGMtMTUzZWM1MmQ2ODczIiwidCI6ImUxNjhmYTA0LTVkNGUtNDI4MS1iZGM0LTBjYzM0NjQ0NDVlYSIsImMiOjl9',
    },
    caseStudy: {
      problem: {
        en: 'Indicators about women were spread across sectors and publications, which made it hard for researchers and policymakers to see the full picture.',
        ar: 'كانت المؤشرات الخاصة بالمرأة موزعة على قطاعات ومنشورات مختلفة، مما صعّب على الباحثين وصناع القرار رؤية الصورة كاملة.',
      },
      approach: {
        en: 'I was part of the team that built the first edition and then extended it the following year: one bilingual model, consistent definitions, and the underlying data available to download.',
        ar: 'كنت ضمن الفريق الذي بنى الإصدار الأول ثم طوّره في العام التالي: نموذج واحد ثنائي اللغة، وتعريفات موحدة، وإتاحة البيانات للتنزيل.',
      },
      outcome: {
        en: 'Published publicly, and later used to train Ministry of Social Development staff on evidence-based policy.',
        ar: 'نُشرت للعامة، واستُخدمت لاحقاً في تدريب موظفي وزارة التنمية الاجتماعية على صنع السياسات المبنية على الأدلة.',
      },
    },
  },
  {
    id: 'population-clock',
    metrics: [{ value: '2,100+', label: { en: 'daily records collected', ar: 'سجل يومي تم جمعه' } }, { value: '~90%', label: { en: 'less manual effort', ar: 'أقل في الجهد اليدوي' } }],
    featured: true,
    title: { en: 'Omani Population Clock', ar: 'الساعة السكانية العُمانية' },
    summary: {
      en: 'A daily scraping pipeline that turns the NCSI population counter into a time series, stored in SQL Server and analysed in Power BI.',
      ar: 'خط جمع بيانات يومي يحوّل عدّاد السكان في موقع المركز الوطني إلى سلسلة زمنية تُخزن في SQL Server وتُحلَّل في Power BI.',
    },
    category: 'data-eng',
    stack: ['Python', 'Selenium', 'SQL Server', 'Power BI'],
    image: '/img/work/population-clock.webp',
    links: {
      live: 'https://app.powerbi.com/view?r=eyJrIjoiMWNmMGFlMTktN2Q3OS00NjJiLWFkMmUtYTI0NzljOTJmODUwIiwidCI6IjY3MDRjMDE3LTk4ZGEtNDJjOC04YmU4LTQ0ZDIyYjljM2Q0NSIsImMiOjh9',
    },
    caseStudy: {
      problem: {
        en: 'Population figures were only shown as a live snapshot, so there was no way to look at growth over time.',
        ar: 'كانت الأرقام السكانية تُعرض كلقطة لحظية فقط، فلا يمكن تتبع النمو عبر الزمن.',
      },
      approach: {
        en: 'Headless Chrome with Selenium, retry logic and duplicate protection; parameterised inserts into SQL Server; a Power BI layer for trends.',
        ar: 'متصفح Chrome بدون واجهة عبر Selenium مع إعادة المحاولة ومنع التكرار، وإدخال آمن بالاستعلامات المعلمية في SQL Server، وطبقة Power BI لتحليل الاتجاهات.',
      },
      outcome: {
        en: '2,100+ daily records collected, enabling longitudinal analysis; manual collection effort cut by about 90%.',
        ar: 'جمع أكثر من 2,100 سجل يومي أتاح التحليل الطولي، وخفّض جهد الجمع اليدوي بنحو 90%.',
      },
    },
  },
  {
    id: 'opinion-survey',
    featured: true,
    title: { en: 'Public Opinion Survey Reporting System', ar: 'نظام تقارير قياس الرأي العام' },
    summary: {
      en: 'A secure desktop app for analysts to filter, report and export results from three national surveys.',
      ar: 'تطبيق مكتبي آمن يتيح للمحللين تصفية نتائج ثلاثة استطلاعات وطنية وإعداد تقاريرها وتصديرها.',
    },
    context: { en: 'NCSI, Oman', ar: 'المركز الوطني للإحصاء، عُمان' },
    category: 'software',
    stack: ['Python', 'Tkinter', 'SQL Server', 'bcrypt'],
    image: '/img/work/opinion-survey.webp',
    links: {},
    caseStudy: {
      problem: {
        en: 'Survey data sat in several places with no single, access-controlled way to produce reports.',
        ar: 'كانت بيانات الاستطلاعات موزعة في أماكن متعددة دون طريقة موحدة ومحمية لإعداد التقارير.',
      },
      approach: {
        en: 'bcrypt authentication with roles, parameterised SQL, session timeouts, audit logging, and a single-window interface with Excel/CSV export and three themes.',
        ar: 'مصادقة bcrypt مع صلاحيات حسب الدور، واستعلامات SQL معلمية، وانتهاء الجلسة تلقائياً، وسجل تدقيق، وواجهة بنافذة واحدة مع تصدير Excel/CSV وثلاثة ثيمات.',
      },
      outcome: {
        en: 'One place to report on the Governor Services, Government Services and Consumer Confidence surveys, with a full audit trail.',
        ar: 'مكان واحد لتقارير استطلاعات خدمات مكاتب المحافظين، والخدمات الحكومية، وثقة المستهلك، مع سجل تدقيق كامل.',
      },
    },
  },
  {
    id: 'ai-hunter',
    featured: true,
    title: { en: 'AI Hunter — job search agent', ar: 'AI Hunter — وكيل البحث عن الوظائف' },
    summary: {
      en: 'An n8n agent that searches for new data & AI roles, uses Gemini to filter them, and posts the shortlist to Telegram.',
      ar: 'وكيل مبني على n8n يبحث عن وظائف البيانات والذكاء الاصطناعي الجديدة، ويصفّيها بـ Gemini، ويرسل القائمة المختصرة إلى تليجرام.',
    },
    category: 'automation',
    stack: ['n8n', 'Gemini', 'Telegram API'],
    image: '/img/work/ai-hunter.webp',
    links: { download: 'https://drive.google.com/uc?export=download&id=16zcOJWpbOQv0wXmVOadhyNLjvXrpuFlC' },
    caseStudy: {
      problem: {
        en: 'Checking several job boards every day is repetitive and easy to miss.',
        ar: 'متابعة عدة مواقع وظائف يومياً عمل متكرر ومن السهل أن يفوتك فيه شيء.',
      },
      approach: {
        en: 'A scheduled n8n workflow collects postings, an LLM step scores relevance, and the results arrive as a Telegram message.',
        ar: 'سير عمل مجدول في n8n يجمع الإعلانات، وخطوة بنموذج لغوي تقيّم مدى الملاءمة، وتصل النتائج كرسالة على تليجرام.',
      },
      outcome: {
        en: 'A daily, filtered list with zero manual searching. The workflow file is available to download.',
        ar: 'قائمة يومية مصفّاة دون أي بحث يدوي، وملف سير العمل متاح للتنزيل.',
      },
    },
  },
  {
    id: 'tadabbur',
    title: { en: 'Tadabbur Quran Platform', ar: 'منصة تدبّر القرآن' },
    summary: {
      en: 'A web platform for reflecting on the Quran, with study and navigation tools.',
      ar: 'منصة ويب للتدبر في القرآن الكريم مع أدوات للتصفح والدراسة.',
    },
    category: 'software',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
    image: '/img/work/tadabbur.webp',
    links: { live: 'https://tadabbur-platform.vercel.app/' },
  },
  {
    id: 'asl',
    title: { en: 'ASL Recognition System', ar: 'نظام التعرف على لغة الإشارة' },
    summary: {
      en: 'A CNN with OpenCV that recognises American Sign Language gestures in real time (94% accuracy in testing).',
      ar: 'شبكة CNN مع OpenCV تتعرف على إشارات لغة الإشارة الأمريكية لحظياً (دقة 94% في الاختبار).',
    },
    category: 'dl',
    stack: ['Python', 'TensorFlow', 'OpenCV'],
    image: '/img/work/asl.webp',
    links: { code: 'https://github.com/alhasangamal/Graduation-Project-ASL-and-some-worde' },
  },
  {
    id: 'colorization',
    title: { en: 'Image Colorization with U-Net and GAN', ar: 'تلوين الصور باستخدام U-Net وGAN' },
    summary: {
      en: 'Image-to-image translation that colourises greyscale photos; ITI AI programme graduation project.',
      ar: 'ترجمة صورة إلى صورة لتلوين الصور الرمادية؛ مشروع التخرج من برنامج الذكاء الاصطناعي في ITI.',
    },
    category: 'dl',
    stack: ['Python', 'TensorFlow', 'Keras', 'U-Net', 'GAN'],
    image: '/img/work/colorization.webp',
    links: { code: 'https://github.com/alhasangamal/Image_Colorization_with_U_Net_and_GAN' },
  },
  {
    id: 'distracted-driver',
    title: { en: 'Distracted Driver Detection', ar: 'كشف تشتت السائق' },
    summary: {
      en: 'CNN image classifier for distracted-driving behaviours (State Farm dataset), with a real-time prototype.',
      ar: 'مصنف صور CNN لسلوكيات تشتت السائق (بيانات State Farm) مع نموذج أولي لحظي.',
    },
    category: 'dl',
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV'],
    image: '/img/work/distracted-driver.webp',
    links: { code: 'https://github.com/alhasangamal/State-Farm-Distracted-Driver-Detection' },
  },
  {
    id: 'head-pose',
    title: { en: 'Head Pose Estimation', ar: 'تقدير وضعية الرأس' },
    summary: {
      en: 'Regression model that estimates head pose angles from facial landmarks.',
      ar: 'نموذج انحدار يقدّر زوايا وضعية الرأس من معالم الوجه.',
    },
    category: 'dl',
    stack: ['Python', 'MediaPipe', 'TensorFlow'],
    image: '/img/work/head-pose.webp',
    links: { code: 'https://github.com/alhasangamal/Head-Pose-Estimation-Regrssion' },
  },
  {
    id: 'energy',
    title: { en: 'Appliance Energy Prediction', ar: 'التنبؤ باستهلاك طاقة الأجهزة' },
    summary: {
      en: 'Gradient-boosting regression forecasting household appliance energy use (R² ≈ 0.85).',
      ar: 'نموذج Gradient Boosting للتنبؤ باستهلاك الأجهزة المنزلية للطاقة (R² ≈ 0.85).',
    },
    category: 'ml',
    stack: ['Python', 'pandas', 'scikit-learn', 'seaborn'],
    image: '/img/work/energy.webp',
    links: { code: 'https://github.com/alhasangamal/ApplianceEnergyPrediction' },
  },
  {
    id: 'segmentation',
    title: { en: 'Customer Segmentation', ar: 'تقسيم العملاء' },
    summary: {
      en: 'K-Means and PCA to group customers by purchasing behaviour.',
      ar: 'استخدام K-Means وPCA لتجميع العملاء حسب سلوك الشراء.',
    },
    category: 'ml',
    stack: ['Python', 'scikit-learn', 'Matplotlib'],
    image: '/img/work/segmentation.gif',
    links: { code: 'https://github.com/alhasangamal/Customer-Segmentation' },
  },
  {
    id: 'wuzzuf',
    title: { en: 'Wuzzuf Job Market Scraper', ar: 'جمع بيانات وظائف Wuzzuf' },
    summary: {
      en: 'Scrapes and analyses job listings from Wuzzuf.com into PostgreSQL.',
      ar: 'جمع وتحليل إعلانات الوظائف من Wuzzuf.com وتخزينها في PostgreSQL.',
    },
    category: 'data-eng',
    stack: ['Python', 'BeautifulSoup', 'pandas', 'PostgreSQL'],
    image: '/img/work/wuzzuf.webp',
    links: { code: 'https://github.com/alhasangamal/Wuzzuf_WebScraping' },
  },
  {
    id: 'forbes',
    title: { en: 'Forbes Billionaires 2022', ar: 'مليارديرات فوربس 2022' },
    summary: {
      en: 'Interactive Dash/Plotly app for exploring the 2022 billionaires list.',
      ar: 'تطبيق تفاعلي بـ Dash وPlotly لاستكشاف قائمة مليارديرات 2022.',
    },
    category: 'bi',
    stack: ['Python', 'Dash', 'Plotly', 'pandas'],
    image: '/img/work/forbes.webp',
    links: { code: 'https://github.com/alhasangamal/Forbes-World-s-Billionaires-List-2022-Dashboard' },
  },
  {
    id: 'bmw',
    title: { en: 'BMW Sales', ar: 'مبيعات BMW' },
    summary: {
      en: 'Revenue trends, top models and channel performance by country.',
      ar: 'اتجاهات الإيرادات وأكثر الموديلات مبيعاً وأداء القنوات حسب الدولة.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/bmw-sales.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738612266438x964976572178589200' },
  },
  {
    id: 'car-rental',
    title: { en: 'Car Rental Operations', ar: 'عمليات تأجير السيارات' },
    summary: {
      en: 'Multi-page report on revenue, rentals and fleet utilisation, with drill-throughs.',
      ar: 'تقرير متعدد الصفحات للإيرادات والإيجارات واستغلال الأسطول مع إمكانية التعمق.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/car-rental.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1747588166626x471930264802895360' },
  },
  {
    id: 'travel',
    title: { en: 'Travel Agency Performance', ar: 'أداء وكالة السفر' },
    summary: {
      en: 'Bookings, revenue and conversion by package, destination and agent.',
      ar: 'الحجوزات والإيرادات ومعدلات التحويل حسب الباقة والوجهة والوكيل.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/travel.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738673047688x688733519402589400' },
  },
  {
    id: 'hospital-er',
    title: { en: 'Hospital Emergency Room', ar: 'قسم الطوارئ بالمستشفى' },
    summary: {
      en: 'Patient volume, wait times and satisfaction, with peak-hour and referral analysis.',
      ar: 'أعداد المرضى وأوقات الانتظار والرضا، مع تحليل ساعات الذروة والإحالات.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/hospital-er.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738859144954x370608142424879500' },
  },
  {
    id: 'it-service',
    title: { en: 'IT Service Quality', ar: 'جودة خدمات تقنية المعلومات' },
    summary: {
      en: 'SLA compliance and ticket-resolution efficiency by priority.',
      ar: 'الالتزام باتفاقيات مستوى الخدمة وكفاءة حل التذاكر حسب الأولوية.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/it-service.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1735322914815x209004651297971300' },
  },
  {
    id: 'lamborghini',
    title: { en: 'Lamborghini Performance', ar: 'أداء لامبورغيني' },
    summary: {
      en: 'A design-led Power BI report inspired by supercar aesthetics.',
      ar: 'تقرير Power BI يركّز على التصميم ومستوحى من طابع السيارات الرياضية.',
    },
    category: 'bi',
    stack: ['Power BI', 'DAX'],
    image: '/img/work/lamborghini.webp',
    links: { live: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1748170522260x954977498105262100' },
  },
  {
    id: 'weather-bot',
    title: { en: 'Weather Notification Bot', ar: 'بوت تنبيهات الطقس' },
    summary: {
      en: 'Scheduled n8n workflow that sends weather updates to Telegram.',
      ar: 'سير عمل مجدول في n8n يرسل تحديثات الطقس إلى تليجرام.',
    },
    category: 'automation',
    stack: ['n8n', 'Weather API', 'Telegram API'],
    image: '/img/work/weather-bot.webp',
    links: { download: 'https://drive.google.com/uc?export=download&id=12s4XvCJAF5OhGlBW6b64Zd-K7TV_ogvG' },
  },
  {
    id: 'lunch-agent',
    title: { en: 'Lunch Suggestion Agent', ar: 'وكيل اقتراح الوجبات' },
    summary: {
      en: 'An n8n + Gemini agent that suggests daily meals from your preferences.',
      ar: 'وكيل n8n مع Gemini يقترح وجبات يومية حسب تفضيلاتك.',
    },
    category: 'automation',
    stack: ['n8n', 'Gemini', 'JavaScript'],
    image: '/img/work/lunch-agent.webp',
    links: { download: 'https://drive.google.com/uc?export=download&id=1AkJNPRCx7oDnsmieXVyHnRckC1B2NtNy' },
  },
  {
    id: 'flight',
    title: { en: 'Flight Reservation System', ar: 'نظام حجز الطيران' },
    summary: {
      en: 'Object-oriented C++ console app covering the booking lifecycle with file persistence.',
      ar: 'تطبيق C++ كائني التوجه يغطي دورة الحجز كاملة مع حفظ البيانات في ملفات.',
    },
    category: 'software',
    stack: ['C++', 'OOP'],
    image: '/img/work/flight.webp',
    links: { code: 'https://github.com/alhasangamal/Flight-Reservation-system' },
  },
  {
    id: 'bank',
    title: { en: 'Bank Management System', ar: 'نظام إدارة بنكي' },
    summary: {
      en: 'C console app for accounts, deposits, withdrawals and transfers with file storage.',
      ar: 'تطبيق C لإدارة الحسابات والإيداع والسحب والتحويل مع التخزين في ملفات.',
    },
    category: 'software',
    stack: ['C', 'File I/O'],
    image: '/img/work/bank.webp',
    links: { code: 'https://github.com/alhasangamal/Bank-System-Project' },
  },
  {
    id: 'matlab',
    title: { en: 'Image Processing in MATLAB', ar: 'معالجة الصور في MATLAB' },
    summary: {
      en: 'Frequency-domain filtering and image transformations.',
      ar: 'ترشيح في نطاق التردد وتحويلات على الصور.',
    },
    category: 'software',
    stack: ['MATLAB'],
    image: '/img/work/matlab.webp',
    links: { code: 'https://github.com/alhasangamal/image_processing' },
  },
];

export const skills: { group: L; items: string[]; core?: string[] }[] = [
  { group: { en: 'Languages', ar: 'لغات البرمجة' }, items: ['Python', 'SQL', 'R', 'C++', 'Java'], core: ['Python', 'SQL'] },
  { group: { en: 'BI & visualisation', ar: 'ذكاء الأعمال والتصور' }, items: ['Power BI', 'DAX', 'Tableau', 'Plotly / Dash', 'Matplotlib', 'D3.js'], core: ['Power BI', 'DAX'] },
  { group: { en: 'Machine learning', ar: 'تعلم الآلة' }, items: ['scikit-learn', 'TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'MediaPipe'], core: ['scikit-learn', 'TensorFlow'] },
  { group: { en: 'Data platforms', ar: 'منصات البيانات' }, items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'BigQuery', 'SSIS', 'SSRS', 'Apache Spark', 'Airflow'], core: ['SQL Server', 'SSIS'] },
  { group: { en: 'Automation & AI agents', ar: 'الأتمتة ووكلاء الذكاء الاصطناعي' }, items: ['n8n', 'Gemini API', 'Telegram API', 'Selenium', 'BeautifulSoup'], core: ['n8n', 'Selenium'] },
  { group: { en: 'Engineering', ar: 'الهندسة والأدوات' }, items: ['Git', 'Docker', 'AWS', 'Flask', 'Jupyter', 'Tkinter'], core: ['Git', 'AWS'] },
];

export const certifications: { name: L; issuer: L; year: string }[] = [
  { name: { en: 'AWS Certified Machine Learning – Specialty', ar: 'AWS Certified Machine Learning – Specialty' }, issuer: { en: 'Amazon Web Services', ar: 'Amazon Web Services' }, year: '2022' },
  { name: { en: 'Data Science Foundations Specialization', ar: 'تخصص أساسيات علوم البيانات' }, issuer: { en: 'IBM', ar: 'IBM' }, year: '2022' },
  { name: { en: 'Deep Learning Specialization', ar: 'تخصص التعلم العميق' }, issuer: { en: 'Coursera', ar: 'Coursera' }, year: '2022' },
  { name: { en: 'Machine Learning Engineer Nanodegree', ar: 'نانو ديجري مهندس تعلم الآلة' }, issuer: { en: 'Udacity', ar: 'Udacity' }, year: '2019' },
];

export const education: { title: L; school: L; year: string }[] = [
  { title: { en: 'Advanced Diploma in AI & Machine Learning', ar: 'دبلوم متقدم في الذكاء الاصطناعي وتعلم الآلة' }, school: { en: 'Information Technology Institute (ITI), Egypt', ar: 'معهد تكنولوجيا المعلومات (ITI)، مصر' }, year: '2022' },
  { title: { en: 'B.Sc. Computer Science', ar: 'بكالوريوس علوم الحاسوب' }, school: { en: 'Egypt', ar: 'مصر' }, year: '' },
];

export type GalleryItem = { src: string; caption: L; group: 'sig' | 'ncsi' | 'salamair' | 'iti' };

export const gallery: GalleryItem[] = [
  { src: '/img/teaching/sig-01.webp', group: 'sig', caption: { en: 'Opening session — Power BI & AI in economic media, SIG, Crowne Plaza Muscat', ar: 'الجلسة الافتتاحية — Power BI والذكاء الاصطناعي في الإعلام الاقتصادي، SIG، كراون بلازا مسقط' } },
  { src: '/img/teaching/sig-02.webp', group: 'sig', caption: { en: 'Walking through Oman’s FDI data', ar: 'استعراض بيانات الاستثمار الأجنبي المباشر في عُمان' } },
  { src: '/img/teaching/sig-03.webp', group: 'sig', caption: { en: 'AI tools for journalists: summarisation and extraction', ar: 'أدوات الذكاء الاصطناعي للصحفيين: التلخيص والاستخراج' } },
  { src: '/img/teaching/sig-04.webp', group: 'sig', caption: { en: 'From raw figures to a working dashboard', ar: 'من الأرقام الخام إلى لوحة معلومات تعمل' } },
  { src: '/img/teaching/sig-05.webp', group: 'sig', caption: { en: 'Hands-on exercises with SIG participants', ar: 'تمارين عملية مع المشاركين في SIG' } },
  { src: '/img/teaching/sig-06.webp', group: 'sig', caption: { en: 'Briefing on national economic indicators', ar: 'إيجاز حول المؤشرات الاقتصادية الوطنية' } },
  { src: '/img/teaching/sig-07.webp', group: 'sig', caption: { en: 'Closing the executive programme', ar: 'ختام البرنامج التنفيذي' } },
  { src: '/img/teaching/ncsi-01.webp', group: 'ncsi', caption: { en: 'Women in Oman dashboard training, Ministry of Social Development', ar: 'تدريب لوحة المرأة في عُمان، وزارة التنمية الاجتماعية' } },
  { src: '/img/teaching/ncsi-02.webp', group: 'ncsi', caption: { en: 'Reading indicators for evidence-based policy', ar: 'قراءة المؤشرات لصنع سياسات مبنية على الأدلة' } },
  { src: '/img/teaching/ncsi-03.webp', group: 'ncsi', caption: { en: 'Demographics, education and labour-market indicators', ar: 'مؤشرات السكان والتعليم وسوق العمل' } },
  { src: '/img/teaching/ncsi-04.webp', group: 'ncsi', caption: { en: 'With the ministry team', ar: 'مع فريق الوزارة' } },
  { src: '/img/teaching/salamair-01.webp', group: 'salamair', caption: { en: 'Power BI workshop at SalamAir', ar: 'ورشة Power BI في طيران السلام' } },
  { src: '/img/teaching/salamair-02.webp', group: 'salamair', caption: { en: 'Building operational dashboards with the SalamAir team', ar: 'بناء لوحات تشغيلية مع فريق طيران السلام' } },
  { src: '/img/teaching/salamair-03.webp', group: 'salamair', caption: { en: 'SalamAir × Talent Arabia', ar: 'طيران السلام × Talent Arabia' } },
  { src: '/img/teaching/iti-juniors.webp', group: 'iti', caption: { en: 'AI for juniors at ITI', ar: 'الذكاء الاصطناعي للناشئين في ITI' } },
];

export type Note = { date: string; title: L; excerpt: L; url: string };

const li = (slug: string) => `https://www.linkedin.com/posts/alhasan-gamal-480473173_${slug}`;

export const notes: Note[] = [
  { date: '2026-11-29', url: 'https://lnkd.in/p/dbW8ZRBH', title: { en: 'Kangaroo Soft: cheque printing for Wahda Bank', ar: 'Kangaroo Soft: نظام طباعة الصكوك لمصرف الوحدة' }, excerpt: { en: 'Eight Oracle APEX apps that run the full cheque life cycle, from the branch request to QR verification, recognised by Etqan Tech.', ar: 'ثمانية تطبيقات Oracle APEX تدير دورة حياة الصك كاملة، من طلب الفرع حتى التحقق عبر QR، مع تكريم من إتقان تِك.' } },
  { date: '2026-04-28', url: li('%D9%85%D9%86%D8%B5%D8%A9-%D8%AA%D8%AF%D8%A8%D8%B1-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D9%86-share-7454462454794764288-hB8a'), title: { en: 'Launching the Tadabbur Quran platform', ar: 'إطلاق منصة تدبّر القرآن' }, excerpt: { en: 'A web platform for reflecting on the Quran, built with React and deployed on Vercel.', ar: 'منصة ويب للتدبر في القرآن الكريم، مبنية بـ React ومنشورة على Vercel.' } },
  { date: '2026-02-05', url: li('powerbi-artificialintelligence-dataanalytics-ugcPost-7426278370717450240-X7rH'), title: { en: 'Power BI & AI in economic media', ar: 'Power BI والذكاء الاصطناعي في الإعلام الاقتصادي' }, excerpt: { en: 'Notes from training the executive programme at Crowne Plaza Muscat, 25–26 January 2026.', ar: 'خلاصة تجربتي في تدريب البرنامج التنفيذي بكراون بلازا مسقط، 25–26 يناير 2026.' } },
  { date: '2026-02-05', url: li('powerbi-womenempowerment-analytics-activity-7426141373529231360-yrSY'), title: { en: 'Training the ministry on the Women in Oman dashboard', ar: 'تدريب الوزارة على لوحة المرأة في عُمان' }, excerpt: { en: 'An intensive session for Ministry of Social Development staff on using the dashboard for policy.', ar: 'جلسة مكثفة لموظفي وزارة التنمية الاجتماعية حول استخدام اللوحة في صنع السياسات.' } },
  { date: '2025-12-31', url: li('ai-automation-n8n-activity-7409997059992424448-WpXS'), title: { en: 'AI Hunter: an n8n job-search agent', ar: 'AI Hunter: وكيل بحث عن وظائف بـ n8n' }, excerpt: { en: 'How I automated the daily job search with n8n, Gemini and Telegram.', ar: 'كيف أتمتُّ البحث اليومي عن الوظائف باستخدام n8n وGemini وتليجرام.' } },
  { date: '2025-10-18', url: li('oman-womenempowerment-dataanalytics-activity-7384914671616557056-EECD'), title: { en: 'Empowering women with data', ar: 'تمكين المرأة بالبيانات' }, excerpt: { en: 'On helping build — and then extend — the Women in Oman reports.', ar: 'عن المشاركة في بناء تقارير المرأة في عُمان ثم تطويرها.' } },
  { date: '2025-06-28', url: li('powerbi-dataanalytics-dashboarddesign-activity-7329924148619563008-vSoQ'), title: { en: 'Car rental intelligence in Power BI', ar: 'تحليلات تأجير السيارات في Power BI' }, excerpt: { en: 'Design decisions behind a multi-page rental operations report.', ar: 'قرارات التصميم خلف تقرير عمليات تأجير متعدد الصفحات.' } },
  { date: '2025-03-28', url: li('powerbi-healthcareanalytics-emergencyroom-activity-7294106187686404097-lJrb'), title: { en: 'Emergency room efficiency', ar: 'كفاءة أقسام الطوارئ' }, excerpt: { en: 'Healthcare analytics on patient flow and wait times.', ar: 'تحليلات صحية لتدفق المرضى وأوقات الانتظار.' } },
  { date: '2024-01-06', url: li('machinelearning-datascience-dataanalysis-activity-7141798377058480128-ELvE'), title: { en: 'Customer segmentation with K-Means and PCA', ar: 'تقسيم العملاء بـ K-Means وPCA' }, excerpt: { en: 'A notebook walkthrough of finding customer groups.', ar: 'شرح عملي لاكتشاف مجموعات العملاء.' } },
  { date: '2024-01-04', url: li('in-this-project-i-created-a-translator-program-activity-7109280386500767744-L-wh'), title: { en: 'AGF Translator', ar: 'مترجم AGF' }, excerpt: { en: 'A desktop translation app built with Python and Tkinter.', ar: 'تطبيق ترجمة مكتبي مبني ببايثون وTkinter.' } },
  { date: '2022-09-09', url: li('aws-certified-machine-learning-specialty-activity-6971781100851351552-RaYt'), title: { en: 'AWS Machine Learning – Specialty', ar: 'شهادة AWS للتعلم الآلي – تخصص' }, excerpt: { en: 'Passing the AWS ML Specialty certification.', ar: 'اجتياز شهادة AWS المتخصصة في تعلم الآلة.' } },
  { date: '2022-08-15', url: li('ai-iti-team-activity-6965688460170993667-SNgP'), title: { en: 'Film colorization — ITI graduation project', ar: 'تلوين الأفلام — مشروع التخرج في ITI' }, excerpt: { en: 'Deep learning project to graduate from the ITI AI programme.', ar: 'مشروع تعلم عميق للتخرج من برنامج الذكاء الاصطناعي في ITI.' } },
  { date: '2022-06-15', url: li('machinelearning-python-ai-activity-6930642285785141248-46bE'), title: { en: 'What is a classifier?', ar: 'ما هو المصنِّف؟' }, excerpt: { en: 'A short explainer on how ML models tell things apart.', ar: 'شرح مختصر لكيف تميّز نماذج تعلم الآلة بين الأشياء.' } },
  { date: '2022-05-15', url: li('iti-datavisualization-plotly-activity-6926686898522333184-Ixv2'), title: { en: 'Forbes billionaires dashboard', ar: 'لوحة مليارديرات فوربس' }, excerpt: { en: 'Visualising the billionaires list with Dash and Plotly.', ar: 'تصور قائمة المليارديرات باستخدام Dash وPlotly.' } },
];

/** Derived numbers, so nothing on the page is hand-typed and drifting. */
export const stats = {
  years: new Date().getFullYear() - person.careerStartYear,
  employers: experience.length,
  trainingOrgs: training.length,
  projects: projects.length,
  countries: 3, // Egypt, Oman, UAE
};

/** Cases shown on the laptop screen in the hero "dive". Order matters; ids refer to `projects`. */
export const diveCases: { id: string; title: L; key: L; line: L }[] = [
  {
    id: 'kangaroo-soft',
    title: { en: 'Kangaroo Soft', ar: 'Kangaroo Soft' },
    key: { en: '// cheque printing', ar: '// طباعة الصكوك' },
    line: { en: '— eight Oracle APEX apps running the full cheque life cycle for Wahda Bank, Libya.', ar: '— ثمانية تطبيقات Oracle APEX تدير دورة حياة الصكوك كاملة لمصرف الوحدة في ليبيا.' },
  },
  {
    id: 'lahza-gold',
    title: { en: 'Lahza Gold', ar: 'لحظة بلحظة' },
    key: { en: '// ai gold tracker', ar: '// متابعة الذهب' },
    line: { en: '— tracks gold in Egypt every minute, forecasts tomorrow and explains why.', ar: '— يتابع الذهب في مصر كل دقيقة، ويتوقع سعر الغد، ويشرح السبب.' },
  },
  {
    id: 'women-oman',
    title: { en: 'Women in Oman', ar: 'المرأة في عُمان' },
    key: { en: '// women in oman', ar: '// المرأة في عُمان' },
    line: { en: '— bilingual Power BI reports on the key indicators for women in Oman.', ar: '— تقارير Power BI ثنائية اللغة لأهم مؤشرات المرأة في سلطنة عُمان.' },
  },
  {
    id: 'population-clock',
    title: { en: 'Population Clock', ar: 'الساعة السكانية' },
    key: { en: '// population clock', ar: '// الساعة السكانية' },
    line: { en: '— a daily scraping pipeline that turns a live counter into a time series.', ar: '— خط جمع يومي يحوّل عدّاداً لحظياً إلى سلسلة زمنية قابلة للتحليل.' },
  },
  {
    id: 'opinion-survey',
    title: { en: 'Opinion Surveys', ar: 'قياس الرأي العام' },
    key: { en: '// opinion surveys', ar: '// قياس الرأي العام' },
    line: { en: '— a secure desktop app for reporting on three national surveys.', ar: '— تطبيق مكتبي آمن لإعداد تقارير ثلاثة استطلاعات وطنية.' },
  },
  {
    id: 'ai-hunter',
    title: { en: 'AI Hunter', ar: 'AI Hunter' },
    key: { en: '// ai hunter', ar: '// صائد الوظائف' },
    line: { en: '— an n8n agent that finds new data & AI roles and sends a shortlist to Telegram.', ar: '— وكيل n8n يجد وظائف البيانات والذكاء الاصطناعي الجديدة ويرسل قائمة مختصرة على تليجرام.' },
  },
  {
    id: 'tadabbur',
    title: { en: 'Tadabbur', ar: 'تدبّر' },
    key: { en: '// tadabbur', ar: '// تدبّر' },
    line: { en: '— a web platform for reflecting on the Quran.', ar: '— منصة ويب للتدبر في القرآن الكريم.' },
  },
];



export interface SiteInfo {
    personal: {
        name: { en: string; ar: string };
        title: { en: string; ar: string };
        location: { en: string; ar: string };
        email: string;
        phones: string[];
        bio: { en: string; ar: string };
        experienceYears: string;
    };
    about: {
        summary: { en: string; ar: string };
        trainingHistory: { en: string; ar: string }[];
        specializations: { en: string; ar: string }[];
    };
    skills: {
        [key: string]: { name: string; level: number }[];
    };
    projects: {
        title: { en: string; ar: string };
        description: { en: string; ar: string };
        technologies: string[];
        category: string;
    }[];
    experience: {
        title: { en: string; ar: string };
        company: { en: string; ar: string };
        period: string;
        achievements: { en: string; ar: string }[];
    }[];
    booking: {
        type: { en: string; ar: string };
        description: { en: string; ar: string };
    };
    insights: {
        title: { en: string; ar: string };
        summary: { en: string; ar: string };
    }[];
    education: {
        degree: { en: string; ar: string };
        institution: { en: string; ar: string };
        period: string;
        description: { en: string; ar: string };
    }[];
    cvUrl: string;
}

export const siteInfo: SiteInfo = {
    personal: {
        name: { en: "Alhasan Gamal", ar: "الحسن جمال" },
        title: { en: "Data Scientist & AI Specialist", ar: "أخصائي علوم البيانات والذكاء الاصطناعي" },
        location: { en: "Muscat, Oman - Cairo, Egypt", ar: "مسقط، عُمان - القاهرة، مصر" },
        email: "alhassangamal19@gmail.com",
        phones: ["+968 98054031", "+20 1033257024"],
        bio: {
            en: "I am a passionate Data Scientist with over 5 years of experience in turning complex data into actionable insights.",
            ar: "أنا عالم بيانات شغوف بخبرة تزيد عن 5 سنوات في تحويل البيانات المعقدة إلى رؤى قابلة للتنفيذ."
        },
        experienceYears: "5+"
    },
    about: {
        summary: {
            en: "Computer Science graduate with an advanced diploma in AI & ML from ITI. Specialized in strategic data value extraction.",
            ar: "خريج علوم الحاسوب وحاصل على دبلوم متقدم في الذكاء الاصطناعي من معهد ITI. متخصص في استخراج القيمة الاستراتيجية من البيانات."
        },
        trainingHistory: [
            { en: "AI & Power BI Trainer – Smart Investment Portal, Oman", ar: "مدرب الذكاء الاصطناعي وPower BI – البوابة الذكية للاستثمار، عُمان" },
            { en: "Power BI Trainer – Salam Air, Oman", ar: "مدرب Power BI – طيران السلام، عُمان" },
            { en: "AI & Data Science Instructor – Samsung Innovation Campus", ar: "مدرب الذكاء الاصطناعي وعلوم البيانات – سامسونج إنوفيشن كامبس" },
            { en: "Advanced Data Science – Machiefy & Array", ar: "علوم البيانات المتقدمة – Machiefy & Array" },
            { en: "AI for Juniors – ITI Egypt", ar: "الذكاء الاصطناعي للناشئين – معهد تكنولوجيا المعلومات ITI، مصر" }
        ],
        specializations: [
            { en: "Strategic Data Engineering", ar: "هندسة البيانات الاستراتيجية" },
            { en: "MLOps (Machine Learning Lifecycle)", ar: "دورة حياة تعلم الآلة (MLOps)" },
            { en: "Advanced Analytics & BI", ar: "التحليلات المتقدمة وذكاء الأعمال" },
            { en: "Intelligent Process Automation (n8n)", ar: "أتمتة العمليات الذكية (n8n)" }
        ]
    },
    skills: {
        programming: [
            { name: "Python", level: 95 },
            { name: "SQL", level: 92 },
            { name: "C++", level: 70 },
            { name: "Java", level: 70 },
            { name: "R", level: 70 }
        ],
        machineLearning: [
            { name: "Scikit-learn", level: 80 },
            { name: "TensorFlow", level: 70 },
            { name: "PyTorch", level: 50 },
            { name: "Keras", level: 70 }
        ],
        visualization: [
            { name: "Tableau", level: 60 },
            { name: "Power BI", level: 90 },
            { name: "Plotly", level: 80 },
            { name: "D3.js", level: 70 },
            { name: "Matplotlib", level: 90 }
        ],
        databases: [
            { name: "PostgreSQL", level: 80 },
            { name: "MongoDB", level: 60 },
            { name: "MSQL Server", level: 90 },
            { name: "BigQuery", level: 60 }
        ],
        tools: [
            { name: "Jupyter", level: 95 },
            { name: "Git", level: 80 },
            { name: "Apache Spark", level: 70 },
            { name: "Airflow", level: 82 },
            { name: "Flask", level: 88 }
        ]
    },
    projects: [
        {
            title: { en: "Flight Reservation System", ar: "نظام حجز الطيران" },
            description: { en: "Enterprise booking system in C++ with OOP.", ar: "نظام حجز مؤسسي بـ C++ مع مبادئ البرمجة الكائنية." },
            technologies: ["C++", "OOP", "File I/O"],
            category: "desktop"
        },
        {
            title: { en: "ASL Recognition System", ar: "نظام التعرف على لغة الإشارة" },
            description: { en: "Real-time ASL recognition using Computer Vision.", ar: "تعرف فوري على لغة الإشارة بالرؤية الحاسوبية." },
            technologies: ["Python", "TensorFlow", "OpenCV", "CNN"],
            category: "deep-learning"
        },
        {
            title: { en: "Women in Sultant Oman", ar: "تمكين المرأة في عُمان" },
            description: { en: "Digital indicators for Omani women empowerment (NCSI).", ar: "مؤشرات رقمية لتمكين المرأة العمانية (المركز الوطني للإحصاء)." },
            technologies: ["Power BI", "Data Analysis", "GIS"],
            category: "BI & Analytics"
        },
        {
            title: { en: "AI Hunter Job Agent", ar: "صائد الوظائف بالذكاء الاصطناعي" },
            description: { en: "Automated job hunting agent using n8n.", ar: "عميل أتمتة صيد الوظائف باستخدام n8n." },
            technologies: ["n8n", "AI Agents", "Automation"],
            category: "AI & Automation"
        }
    ],
    experience: [
        {
            title: { en: "Data Analyst", ar: "محلل بيانات" },
            company: { en: "Saipem", ar: "Saipem" },
            period: "01/2026 – Present",
            achievements: [
                { en: "Analyze Oil and Gas operational datasets to generate actionable KPIs using SQL and Power BI", ar: "تحليل وتفسير بيانات النفط والغاز وحفر الآبار والمكامن لتوليد مؤشرات أداء رئيسية باستخدام SQL و Power BI" },
                { en: "Design and manage system integrations between different platforms to ensure smooth data flows", ar: "تصميم وإدارة تكامل قواعد البيانات والأنظمة والمنصات لضمان تدفق سلس للبيانات" }
            ]
        },
        {
            title: { en: "Data Scientist", ar: "أخصائي علوم البيانات" },
            company: { en: "National Centre for Statistics and Information", ar: "المركز الوطني للإحصاء والمعلومات" },
            period: "2024 - 2026",
            achievements: [
                { en: "Led government-level analytical reports", ar: "قاد تقارير تحليلية على مستوى حكومي" },
                { en: "Developed 5 critical analytical ecosystems", ar: "طور 5 أنظمة تحليلية استراتيجية" }
            ]
        }
    ],
    booking: {
        type: { en: "1:1 Strategy Consultation", ar: "جلسة استشارية استراتيجية 1:1" },
        description: { en: "Book a virtual session to discuss your data needs or AI strategy.", ar: "احجز جلسة افتراضية لمناقشة احتياجات بياناتك أو استراتيجية الذكاء الاصطناعي." }
    },
    insights: [
        { title: { en: "AI Hunter", ar: "صائد الوظائف الذكي" }, summary: { en: "Automation agent for job discovery.", ar: "عميل أتمتة لاكتشاف الفرص الوظيفية." } },
        { title: { en: "Oman Women Data", ar: "بيانات المرأة العمانية" }, summary: { en: "Empowering policy with visualizations.", ar: "تمكين السياسات من خلال التصوير البياني." } }
    ],
    education: [
        {
            degree: { en: "Diploma of AI and Machine Learning", ar: "دبلوم في الذكاء الاصطناعي وتعلم الآلة" },
            institution: { en: "Information Technology Institute (ITI)", ar: "معهد تكنولوجيا المعلومات (ITI)" },
            period: "2021 - 2022",
            description: { en: "Machine Learning & Big Data Specialization", ar: "تم التخصص في تعلم الآلة والبيانات الضخمة" }
        }
    ],
    cvUrl: "https://drive.google.com/uc?export=download&id=1AbiI9nVPUL48z1PP_Hwzg-ScGdtKi0YF"
};

// --- Synonyms Mapping ---
export const synonyms: { [key: string]: string[] } = {
    experience: ['work', 'job', 'history', 'career', 'positions', 'experience', 'خبرة', 'عمل', 'وظيفة', 'سيرة', 'مشوار', 'توظيف', 'سيرة'],
    skills: ['technologies', 'tools', 'stack', 'know', 'expert', 'abilities', 'skills', 'skill', 'مهارات', 'تقنيات', 'برمجة', 'أدوات', 'إتقان', 'خبير', 'لغات'],
    projects: ['portfolio', 'works', 'projects', 'project', 'apps', 'assignments', 'مشاريع', 'أعمال', 'برامج', 'تطبيقات', 'مشروع'],
    contact: ['email', 'phone', 'reach', 'talk', 'call', 'message', 'contact', 'تواصل', 'ايميل', 'هاتف', 'رقم', 'بريد', 'واتس'],
    cv: ['resume', 'download', 'pdf', 'cv', 'تحميل', 'سيرة', 'ملف', 'ذاتية'],
    booking: ['book', 'meeting', 'consult', 'calendar', 'time', 'date', 'appointment', 'حجز', 'موعد', 'اجتماع', 'استشارة', 'مقابلة'],
    about: ['who', 'iti', 'samsung', 'training', 'about', 'background', 'من هو', 'تدريب', 'كورس', 'معهد', 'جامعة', 'دراسة'],
    insights: ['notes', 'blog', 'discoveries', 'research', 'ai hunter', 'insights', 'رؤى', 'اكتشافات', 'أبحاث', 'مقالات', 'تدويل']
};

export type BotContext = 'general' | 'skills' | 'projects' | 'experience' | 'contact' | 'cv' | 'booking' | 'about' | 'insights';

export const detectIntent = (message: string): { topic: BotContext; confidence: number } => {
    const msg = message.toLowerCase().trim();
    let scores: { [key in BotContext]: number } = {
        general: 0,
        skills: 0,
        projects: 0,
        experience: 0,
        contact: 0,
        cv: 0,
        booking: 0,
        about: 0,
        insights: 0
    };

    for (const [topic, words] of Object.entries(synonyms)) {
        words.forEach(word => {
            if (msg.includes(word)) {
                // Exact match gets higher score
                if (msg === word) scores[topic as BotContext] += 5;
                else scores[topic as BotContext] += 2;
            }
        });
    }

    let bestTopic: BotContext = 'general';
    let maxScore = 0;

    for (const [topic, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            bestTopic = topic as BotContext;
        }
    }

    return { topic: bestTopic, confidence: maxScore };
};

export const generateSmartResponse = (message: string, context: BotContext, language: 'en' | 'ar') => {
    const msg = message.toLowerCase().trim();
    const isArabic = language === 'ar';
    const { topic, confidence } = detectIntent(msg);

    // Smarter Context Handling: If user asks for "more" or "details" without a new topic, use current context
    const followUpKeywords = isArabic
        ? ['أكثر', 'تفاصيل', 'كمان', 'وضح', 'كمل']
        : ['more', 'details', 'tell me', 'elaborate', 'continue'];

    const isFollowUp = followUpKeywords.some(w => msg.includes(w)) && confidence < 2;
    const effectiveTopic = (isFollowUp && context !== 'general') ? context : topic;

    if (effectiveTopic === 'skills') {
        const allSkills = Object.values(siteInfo.skills).flat();
        const specificSkill = allSkills.find(s => msg.includes(s.name.toLowerCase()));

        if (specificSkill) {
            const levelText = specificSkill.level >= 90 ? (isArabic ? 'بمستوى خبير' : 'at an expert level') : (isArabic ? 'بمستوى متقدم' : 'at an advanced level');
            return {
                text: isArabic
                    ? `أمتلك مهارات قوية في **${specificSkill.name}** (${levelText}). لقد قمت بتوظيف هذه المهارة في عدة مشاريع، من أبرزها **${siteInfo.projects[0].title.ar}**.\n\nهل تود معرفة تفاصيل عن مشاريع معينة استخدمت فيها هذه التقنية؟`
                    : `I possess strong proficiency in **${specificSkill.name}** (${levelText}). I have successfully applied this skill in various projects, including the **${siteInfo.projects[0].title.en}**.\n\nWould you like to know about specific projects where I used this technology?`,
                topic: 'skills' as BotContext
            };
        }

        if (isFollowUp && context === 'skills') {
            return {
                text: isArabic
                    ? `إلى جانب مهارات البرمجة، أنا خبير في **Power BI** لبناء لوحات المعلومات التفاعلية، ودمج أدوات الـ **Automation** مثل **n8n** لتحسين الإنتاجية.\n\nأي مهارة تود استكشافها بعمق؟`
                    : `In addition to my core programming skills, I am an expert in **Power BI** for building interactive dashboards and integrating **Automation** tools like **n8n** to streamline workflows.\n\nWhich area would you like to explore deeper?`,
                topic: 'skills' as BotContext
            };
        }

        return {
            text: isArabic
                ? `بصفتي أخصائي بيانات، أركز بقوة على **Python** و **SQL** و **Power BI**. كما أمتلك خبرة عميقة في مكتبات الـ AI مثل **TensorFlow** و **Scikit-learn** لرفع كفاءة النمذجة التنبؤية.\n\nما هو المجال التقني الذي تهتم به؟`
                : `As a data specialist, I focus heavily on **Python**, **SQL**, and **Power BI**. I also maintain deep expertise in AI libraries like **TensorFlow** and **Scikit-learn** to drive predictive modeling excellence.\n\nWhat technical area interests you most?`,
            topic: 'skills' as BotContext
        };
    }

    if (effectiveTopic === 'projects') {
        const projectsList = siteInfo.projects.slice(0, 3).map((p) =>
            `🚀 **${p.title[language]}**: ${p.technologies.slice(0, 3).join(' • ')}`
        ).join('\n');

        if (isFollowUp && context === 'projects') {
            return {
                text: isArabic
                    ? `أحد أفضل أعمالي هو **مشروع صائد الوظائف بالذكاء الاصطناعي**، حيث صممت عميلاً يكتشف الفرص تلقائياً.\n\nيمكنك رؤية جميع المشاريع في قسم الأعمال بالموقع.`
                    : `One of my featured works is the **AI Hunter Job Agent**, where I designed an autonomous discovery agent.\n\nYou can explore my full portfolio in the dedicated projects section.`,
                topic: 'projects' as BotContext
            };
        }

        return {
            text: isArabic
                ? `لقد نفذت مجموعة واسعة من المشاريع التقنية، إليك أبرزها حالياً:\n\n${projectsList}\n\nهل ترغب في معرفة المزيد عن مشروع محدد؟`
                : `I have delivered a wide range of technical projects. Here are the most prominent ones:\n\n${projectsList}\n\nWould you like more details on a specific project?`,
            topic: 'projects' as BotContext
        };
    }

    if (effectiveTopic === 'about') {
        const training = siteInfo.about.trainingHistory.slice(0, 3).map(t => `🔹 ${t[language]}`).join('\n');
        return {
            text: isArabic
                ? `أنا **${siteInfo.personal.title.ar}** بخلفية أكاديمية من **ITI**. لدي خبرة في تدريب الكوادر في جهات مثل:\n\n${training}\n\nتخصصي يجمع بين هندسة البيانات والـ **MLOps**. هل تود معرفة تفاصيل عن خبراتي المهنية؟`
                : `I am a **${siteInfo.personal.title.en}** with an academic background from **ITI**. I have experience training teams at institutions such as:\n\n${training}\n\nMy expertise combines Data Engineering and **MLOps**. Would you like to hear about my professional experience?`,
            topic: 'about' as BotContext
        };
    }

    if (effectiveTopic === 'booking') {
        return {
            text: isArabic
                ? `يمكنك حجز **${siteInfo.booking.type.ar}** مباشرة. الجلسة مصممة لـ:\n\n✅ ${siteInfo.booking.description.ar}\n\nهل ترغب في اختيار موعد مناسب من التقويم؟`
                : `You can book a **${siteInfo.booking.type.en}** directly. This session is designed to:\n\n✅ ${siteInfo.booking.description.en}\n\nWould you like to pick a suitable time from the calendar?`,
            topic: 'booking' as BotContext
        };
    }

    if (effectiveTopic === 'insights') {
        const insight = siteInfo.insights[0];
        return {
            text: isArabic
                ? `في قسم "الرؤى"، أشارك أبحاثاً تقنية متقدمة. مثلاً مشروع **${insight.title.ar}**:\n\n💡 ${insight.summary.ar}\n\nيمكنك قراءة التحليلات الكاملة في الأسفل. هل تود استكشاف موضوع آخر؟`
                : `In the "Insights" section, I share advanced technical research. For instance, the **${insight.title.en}** project:\n\n💡 ${insight.summary.en}\n\nYou can read the full analyses below. Would you like to explore another topic?`,
            topic: 'insights' as BotContext
        };
    }

    if (effectiveTopic === 'cv') {
        return {
            text: isArabic
                ? `بالتأكيد، يسعدني مشاركة مساري المهني معكم. يمكنك تحميل ملف السيرة الذاتية (PDF) من الرابط أدناه:`
                : `Certainly, I would be pleased to share my career path with you. You can download my resume (PDF) from the link below:`,
            type: 'file',
            fileUrl: siteInfo.cvUrl,
            fileName: 'Alhasan_Gamal_CV.pdf',
            topic: 'cv' as BotContext
        };
    }

    if (effectiveTopic === 'contact') {
        return {
            text: isArabic
                ? `أنا متاح دائماً للنقاشات المهنية الجادة. يمكنك التواصل معي مباشرة عبر:\n📧 **${siteInfo.personal.email}**\n\nأو هاتفياً (واتساب):\n📞 **${siteInfo.personal.phones[0]}**`
                : `I am always open to serious professional discussions. You can reach me directly via:\n📧 **${siteInfo.personal.email}**\n\nOr by phone/WhatsApp:\n📞 **${siteInfo.personal.phones[0]}**`,
            topic: 'contact' as BotContext
        };
    }

    if (effectiveTopic === 'experience') {
        const exp = siteInfo.experience[0];
        if (isFollowUp && context === 'experience') {
            return {
                text: isArabic
                    ? `لدي مسار مهني يمتد لأكثر من **5 سنوات**، تنوع ببن العمل كعالم بيانات ومحلل بيانات في قطاعات التمويل والإحصاء الحكومي.\n\nهل تود استعراض المشاريع التي نفذتها في هذه الأدوار؟`
                    : `I have a career path spanning over **5 years**, ranging from working as a Data Scientist to a Data Analyst in finance and government statistics sectors.\n\nWould you like to review the projects I delivered in these roles?`,
                topic: 'experience' as BotContext
            };
        }
        return {
            text: isArabic
                ? `أعمل حالياً كـ **${exp.title.ar}** في **${exp.company.ar}**.\n\n✅ ${exp.achievements[0].ar}\n✅ ${exp.achievements[1].ar}`
                : `I currently serve as a **${exp.title.en}** at the **${exp.company.en}**.\n\n✅ ${exp.achievements[0].en}\n✅ ${exp.achievements[1].en}`,
            topic: 'experience' as BotContext
        };
    }

    // Small Talk & Greetings
    if (msg.includes('hi') || msg.includes('hello') || msg.includes('مرحبا') || msg.includes('اهلا') || msg.includes('سلام')) {
        return {
            text: isArabic
                ? `أهلاً بك! أنا المساعد الذكي للمهندس الحسن جمال. 👋\n\nيمكنني إخبارك عن:\n🎓 **خلفيته الأكاديمية (ITI)**\n🛠️ **مهاراته التقنية**\n🚀 **مشاريعه (12+ مشروع)**\n📅 **كيفية حجز استشارة**\n\nبماذا نيدأ اليوم؟`
                : `Hello! I am the smart assistant of Alhasan Gamal. 👋\n\nI can tell you about:\n🎓 **Academic Background (ITI)**\n🛠️ **Technical Skills**\n🚀 **Projects (12+ Projects)**\n📅 **Booking a consultation**\n\nWhere should we start?`,
            topic: 'general' as BotContext
        };
    }

    if (msg.includes('thank') || msg.includes('شكرا') || msg.includes('تسلم')) {
        return {
            text: isArabic
                ? 'على الرحب والسعة! أنا هنا دائماً لمساعدتك في استكشاف عالم الحسن للبيانات.'
                : 'You are most welcome! I am always here to guide you through Alhasan\'s world of data.',
            topic: 'general' as BotContext
        };
    }

    return {
        text: isArabic
            ? 'ممم، لم أستوعب ذلك تماماً. هل تقصد الاستفسار عن **المهارات**، **المشاريع**، أو ربما **حجز استشارة** تقنية؟'
            : "I didn't quite catch that. Did you mean to ask about **Skills**, **Projects**, or perhaps **Booking** a technical consultation?",
        topic: 'general' as BotContext
    };
};

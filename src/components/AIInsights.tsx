import { useState, useEffect, useMemo } from 'react';
import { Lightbulb, Calendar, ArrowRight, Zap, LineChart, ChevronLeft, ChevronRight, Brain, AppWindow } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AIInsights = () => {
    const { t } = useLanguage();

    const insights = useMemo(() => [
        {
            title: t('ins14.title'),
            date: "Apr 28, 2026",
            excerpt: t('ins14.excerpt'),
            icon: Brain,
            category: "Web Platform",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_%D9%85%D9%86%D8%B5%D8%A9-%D8%AA%D8%AF%D8%A8%D8%B1-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D9%86-share-7454462454794764288-hB8a?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins13.title'),
            date: "Feb 05, 2026",
            excerpt: t('ins13.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_powerbi-artificialintelligence-dataanalytics-ugcPost-7426278370717450240-X7rH?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins12.title'),
            date: "Feb 05, 2026",
            excerpt: t('ins12.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_powerbi-womenempowerment-analytics-activity-7426141373529231360-yrSY?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins1.title'),
            date: "Dec 31, 2025",
            excerpt: t('ins1.excerpt'),
            icon: Zap,
            category: "Automation",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_ai-automation-n8n-activity-7409997059992424448-WpXS?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins2.title'),
            date: "Oct 18, 2025",
            excerpt: t('ins2.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_oman-womenempowerment-dataanalytics-activity-7384914671616557056-EECD?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins3.title'),
            date: "June 28, 2025",
            excerpt: t('ins3.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_powerbi-dataanalytics-dashboarddesign-activity-7329924148619563008-vSoQ?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins4.title'),
            date: "March 28, 2025",
            excerpt: t('ins4.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_powerbi-healthcareanalytics-emergencyroom-activity-7294106187686404097-lJrb?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins5.title'),
            date: "Jan 6, 2024",
            excerpt: t('ins5.excerpt'),
            icon: Brain,
            category: "Machine Learning",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_machinelearning-datascience-dataanalysis-activity-7141798377058480128-ELvE?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins6.title'),
            date: "Jan 4, 2024",
            excerpt: t('ins6.excerpt'),
            icon: AppWindow,
            category: "Desktop Application",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_in-this-project-i-created-a-translator-program-activity-7109280386500767744-L-wh?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins7.title'),
            date: "Sep 9, 2022",
            excerpt: t('ins7.excerpt'),
            icon: Brain,
            category: "Machine Learning",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_aws-certified-machine-learning-specialty-activity-6971781100851351552-RaYt?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins8.title'),
            date: "Aug 15, 2022",
            excerpt: t('ins8.excerpt'),
            icon: Brain,
            category: "Deep Learning",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_ai-iti-team-activity-6965688460170993667-SNgP?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins9.title'),
            date: "June 15, 2022",
            excerpt: t('ins9.excerpt'),
            icon: Brain,
            category: "Statistics,Machine Learning",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_machinelearning-python-ai-activity-6930642285785141248-46bE?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins10.title'),
            date: "May 15, 2022",
            excerpt: t('ins10.excerpt'),
            icon: LineChart,
            category: "Analytics",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_iti-datavisualization-plotly-activity-6926686898522333184-Ixv2?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
        {
            title: t('ins11.title'),
            date: "March 15, 2022",
            excerpt: t('ins11.excerpt'),
            icon: Brain,
            category: "Machine Learning",
            url: "https://www.linkedin.com/posts/alhasan-gamal-480473173_machinelearning-iti-ai-activity-6922898355777863680-nuH-?utm_source=share&utm_medium=member_desktop&rcm=ACoAACkubeABmPrWl3CdwRP_M7_IHIxb4BqQMqU"
        },
    ], [t]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);

    // Update items per view based on window size
    useEffect(() => {
        const updateItemsPerView = () => {
            if (window.innerWidth < 768) setItemsPerView(1);
            else if (window.innerWidth < 1024) setItemsPerView(2);
            else setItemsPerView(3);
        };
        updateItemsPerView();
        window.addEventListener('resize', updateItemsPerView);
        return () => window.removeEventListener('resize', updateItemsPerView);
    }, []);

    const maxIndex = Math.max(0, insights.length - itemsPerView);

    const next = () => {
        if (currentIndex < maxIndex) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const { isRTL } = useLanguage();

    return (
        <section id="insights" className="py-20 bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-500 text-xs font-bold uppercase tracking-widest mb-4">
                        <Lightbulb size={14} />
                        {t('insights.dailyLearnings')}
                    </div>
                    <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4 tracking-tight">
                        {t('insights.title')}
                    </h2>
                    <p className="text-lg text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto">
                        {t('insights.subtitle')}
                    </p>
                </div>

                <div className="relative group px-4 md:px-12">
                    {/* Navigation Arrows - Premium Styled */}
                    <button
                        onClick={prev}
                        disabled={currentIndex === 0}
                        className={`absolute top-1/2 -translate-y-1/2 z-20 p-4 glass-card bg-white dark:bg-white/5 rounded-2xl shadow-2xl border-none ring-1 ring-secondary-200 dark:ring-white/10 text-secondary-700 dark:text-white hover:bg-primary-600 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 ${isRTL ? '-right-4 md:-right-8' : '-left-4 md:-left-8'}`}
                        aria-label="Previous slide"
                    >
                        {isRTL ? <ChevronRight size={28} /> : <ChevronLeft size={28} />}
                    </button>

                    <button
                        onClick={next}
                        disabled={currentIndex >= maxIndex}
                        className={`absolute top-1/2 -translate-y-1/2 z-20 p-4 glass-card bg-white dark:bg-white/5 rounded-2xl shadow-2xl border-none ring-1 ring-secondary-200 dark:ring-white/10 text-secondary-700 dark:text-white hover:bg-primary-600 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110 ${isRTL ? '-left-4 md:-left-8' : '-right-4 md:-right-8'}`}
                        aria-label="Next slide"
                    >
                        {isRTL ? <ChevronLeft size={28} /> : <ChevronRight size={28} />}
                    </button>

                    {/* Insights Slider */}
                    <div className="overflow-hidden py-12">
                        <div
                            className="flex transition-transform duration-700 cubic-bezier(0.4, 0, 0.2, 1) gap-8"
                            style={{
                                transform: `translateX(${isRTL ? '' : '-'}${currentIndex * (100 / itemsPerView)}%)`
                            }}
                        >
                            {insights.map((insight, index) => (
                                <div
                                    key={index}
                                    className="min-w-[calc(100%/1-1.5rem)] md:min-w-[calc(100%/2-1.5rem)] lg:min-w-[calc(100%/3-1rem)] glass-card glass-card-hover p-10 rounded-[2.5rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 group transition-all duration-500 shadow-2xl relative overflow-hidden"
                                >
                                    {/* Subtle Ambient Glow */}
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors" />

                                    <div className="flex justify-between items-start mb-10 relative z-10">
                                        <div className="w-14 h-14 bg-gradient-to-br from-secondary-900 to-black dark:from-white dark:to-secondary-200 text-white dark:text-black rounded-2xl flex items-center justify-center group-hover:bg-primary-600 dark:group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 shadow-xl group-hover:rotate-3">
                                            <insight.icon size={28} />
                                        </div>
                                        <span className="text-[10px] font-black text-secondary-400 dark:text-secondary-500 uppercase tracking-[0.2em] flex items-center gap-2 font-mono">
                                            <Calendar size={12} className="text-primary-500" />
                                            {insight.date}
                                        </span>
                                    </div>

                                    <div className="space-y-4 relative z-10">
                                        <span className="inline-block px-3 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-widest rounded-lg">
                                            {insight.category}
                                        </span>
                                        <h3 className="text-lg font-black text-secondary-900 dark:text-white mb-3 leading-tight tracking-tighter uppercase line-clamp-2 h-14 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                            {insight.title}
                                        </h3>
                                        <p className="text-secondary-500 dark:text-secondary-400 text-base font-medium leading-relaxed mb-6 line-clamp-3 min-h-[4.5rem] text-justify">
                                            {insight.excerpt}
                                        </p>
                                    </div>

                                    <div className="relative z-10">
                                        <a
                                            href={insight.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-3 bg-secondary-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] hover:bg-primary-600 dark:hover:bg-primary-500 hover:text-white transition-all group/btn shadow-xl"
                                        >
                                            {t('insights.readAnalysis')}
                                            <ArrowRight size={14} className={`${isRTL ? 'rotate-180 group-hover/btn:-translate-x-2' : 'group-hover/btn:translate-x-2'} transition-transform`} />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AIInsights;

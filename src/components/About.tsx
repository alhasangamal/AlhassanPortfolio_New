import { useState, useEffect, useCallback } from 'react';
import { Award, Users, TrendingUp, Brain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
    const { t } = useLanguage();
    const [currentSlide, setCurrentSlide] = useState(0);

    const stats = [
        { icon: TrendingUp, label: t('about.projectsCompleted'), value: '20+' },
        { icon: Users, label: t('about.clientsServed'), value: '15+' },
        { icon: Award, label: t('about.yearsExperience'), value: '5+' },
        { icon: Brain, label: t('about.modelsDeployed'), value: '5+' },
    ];

    const slides = [
        {
            id: 1,
            image: "./DSC00170.webp",
            title: t('about.slides.ecofin1.title'),
            description: t('about.slides.ecofin1.description')
        },
        {
            id: 2,
            image: "./DSC00075.webp",
            title: t('about.slides.ecofin2.title'),
            description: t('about.slides.ecofin2.description')
        },
        {
            id: 3,
            image: "./DSC00077.webp",
            title: t('about.slides.ecofin3.title'),
            description: t('about.slides.ecofin3.description')
        },
        {
            id: 4,
            image: "./DSC00085.webp",
            title: t('about.slides.ecofin4.title'),
            description: t('about.slides.ecofin4.description')
        },
        {
            id: 5,
            image: "./DSC00087.webp",
            title: t('about.slides.ecofin5.title'),
            description: t('about.slides.ecofin5.description')
        },
        {
            id: 6,
            image: "./DSC00187.webp",
            title: t('about.slides.ecofin6.title'),
            description: t('about.slides.ecofin6.description')
        },
        {
            id: 7,
            image: "./WhatsApp Image 2026-02-05 at 1.34.39 PM (1).jpeg",
            title: t('about.slides.woman2_1.title'),
            description: t('about.slides.woman2_1.description')
        },
        {
            id: 8,
            image: "./WhatsApp Image 2026-02-05 at 1.34.39 PM (2).jpeg",
            title: t('about.slides.woman2_2.title'),
            description: t('about.slides.woman2_2.description')
        },
        {
            id: 9,
            image: "./WhatsApp Image 2026-02-05 at 1.34.39 PM (3).jpeg",
            title: t('about.slides.woman2_3.title'),
            description: t('about.slides.woman2_3.description')
        },
        {
            id: 10,
            image: "./WhatsApp Image 2026-02-05 at 1.34.39 PM.jpeg",
            title: t('about.slides.woman2_4.title'),
            description: t('about.slides.woman2_4.description')
        },
        {
            id: 11,
            image: "./Screenshot 2025-12-17 142957.png",
            title: t('about.slides.ecofin7.title'),
            description: t('about.slides.ecofin7.description')
        },
        {
            id: 12,
            image: "./1745386240952.jpg",
            title: t('about.slides.woman.title'),
            description: t('about.slides.woman.description')
        },
        {
            id: 13,
            image: "./1760700861968.jpg",
            title: t('about.slides.statistics.title'),
            description: t('about.slides.statistics.description')
        },
        {
            id: 14,
            image: "./WhatsApp Image 2025-09-29 at 21.00.54_e1386330.jpg",
            title: t('about.slides.powerbi1_1.title'),
            description: t('about.slides.powerbi1_1.description')
        },
        {
            id: 15,
            image: "./WhatsApp Image 2025-09-29 at 21.00.54_36654206.jpg",
            title: t('about.slides.powerbi1_2.title'),
            description: t('about.slides.powerbi1_2.description')
        },
        {
            id: 16,
            image: "./WhatsApp Image 2025-09-29 at 21.00.53_4ecd7452.jpg",
            title: t('about.slides.powerbi1_3.title'),
            description: t('about.slides.powerbi1_3.description')
        },
        {
            id: 17,
            image: "./WhatsApp Image 2025-09-29 at 21.00.54_3f9f7b1e.jpg",
            title: t('about.slides.aijunior.title'),
            description: t('about.slides.aijunior.description')
        }

    ];

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, [slides.length]);

    // Auto-play functionality without interruption
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 6000); // Change slide every 6 seconds

        return () => clearInterval(interval);
    }, [nextSlide]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    // Add keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                setCurrentSlide(current => (current - 1 + slides.length) % slides.length);
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [nextSlide, slides.length]);

    return (
        <section id="about" className="py-20 bg-transparent transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-secondary-900 dark:text-white mb-4">
                        {t('about.title')}
                    </h2>
                    <p className="text-lg text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto">
                        {t('about.subtitle')}
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div className="space-y-8 animate-in slide-in-from-left duration-700">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-black text-secondary-900 dark:text-white tracking-tighter uppercase flex items-center gap-3">
                                <TrendingUp className="text-primary-500" />
                                {t('about.journey')}
                            </h3>
                            <div className="space-y-6 text-secondary-600 dark:text-secondary-300 text-base leading-relaxed text-justify font-medium">
                                <p className="relative pl-4 border-l-2 border-primary-500/30">
                                    {t('about.description1')}
                                </p>
                                <p className="relative pl-4 border-l-2 border-accent-cyan/30">
                                    {t('about.description2')}
                                </p>
                                <div className="space-y-4">
                                    <p className="font-bold text-secondary-900 dark:text-white">{t('about.description3').split('•')[0]}</p>
                                    <ul className="grid gap-3">
                                        {t('about.description3').split('•').slice(1).map((item, i) => (
                                            <li key={i} className="group flex items-start gap-4 p-3 rounded-xl glass-card glass-card-hover border-none shadow-sm">
                                                <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-indigo text-white rounded-lg flex items-center justify-center text-xs font-black shadow-lg group-hover:scale-110 transition-transform">
                                                    0{i + 1}
                                                </span>
                                                <span className="text-secondary-800 dark:text-secondary-100 font-semibold">{item.trim()}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-6">
                            {[t('about.skill1'), t('about.skill2'), t('about.skill3'), t('about.skill4')].map((skill, idx) => (
                                <div key={idx} className="flex items-center gap-3 group">
                                    <div className="w-2 h-2 bg-accent-cyan rounded-full group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                                    <span className="text-secondary-700 dark:text-secondary-200 text-xs font-black uppercase tracking-[0.15em] group-hover:text-primary-500 transition-colors">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Minimalist Slideshow - Holographic Style */}
                    <div className="relative group p-2 bg-gradient-to-br from-primary-500/10 to-accent-cyan/10 rounded-[2.5rem] backdrop-blur-md animate-in slide-in-from-right duration-700">
                        <div className="relative h-[450px] overflow-hidden rounded-[2rem] border-2 border-white/20 dark:border-white/10 bg-white dark:bg-dark-bg shadow-2xl">
                            {/* Scanning line for about section too */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent opacity-30 z-20 animate-[scan_6s_infinite]" />

                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id}
                                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                                        }`}
                                >
                                    <img
                                        src={slide.image}
                                        alt={slide.title}
                                        className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700 brightness-110"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <div className="absolute bottom-0 left-0 h-2 bg-primary-500 z-30 transition-all duration-[6000ms] ease-linear" style={{ width: index === currentSlide ? '100%' : '0%' }}></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-transparent to-transparent opacity-60"></div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-xl p-6 border-t border-white/10 z-10">
                                        <h3 className="text-white text-lg font-black mb-1 tracking-tight uppercase tracking-widest">{slide.title}</h3>
                                        <p className="text-secondary-200 text-xs font-bold leading-relaxed">{slide.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Slide Indicators - Data nodes */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 rtl:space-x-reverse">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`h-2 transition-all duration-500 rounded-full ${index === currentSlide
                                        ? 'w-10 bg-primary-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]'
                                        : 'w-2 bg-secondary-300 dark:bg-white/20 hover:bg-primary-300'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats Section - Premium Data Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="group relative glass-card p-10 rounded-[2rem] glass-card-hover border-none ring-1 ring-secondary-200/50 dark:ring-white/5 overflow-hidden">
                            {/* Inner ambient glow */}
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary-500/10 rounded-full blur-2xl group-hover:bg-primary-500/20 transition-all duration-500" />

                            <div className="relative flex flex-col items-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-white to-secondary-50 dark:from-white/10 dark:to-white/5 text-primary-600 dark:text-primary-400 rounded-2xl mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500 ring-1 ring-secondary-200 dark:ring-white/10">
                                    <stat.icon size={28} className="group-hover:rotate-12 transition-transform" />
                                </div>
                                <div className="text-4xl font-black text-secondary-900 dark:text-white mb-2 tracking-tighter group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {stat.value}
                                </div>
                                <div className="text-[10px] font-black text-secondary-400 dark:text-secondary-500 uppercase tracking-[0.25em] text-center">
                                    {stat.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
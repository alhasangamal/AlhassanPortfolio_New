import { useState, useEffect } from 'react';
import { Download, Github, Linkedin, Mail, LineChart, Brain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import WhatsAppIcon from './icons/WhatsAppIcon';

import MagneticButton from './MagneticButton';

const Hero = () => {
    const { t, language } = useLanguage();
    const isRTL = language === 'ar';

    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        let i = 0;
        let isDone = false;
        const speed = 100;
        const pause = 2000;
        let timeoutId: any;

        const type = () => {
            const currentFullText = t('hero.title');
            if (i <= currentFullText.length && !isDone) {
                setDisplayText(currentFullText.substring(0, i));
                i++;
                timeoutId = setTimeout(type, speed);
            } else {
                isDone = true;
                timeoutId = setTimeout(() => {
                    i = 0;
                    isDone = false;
                    type();
                }, pause);
            }
        };

        type();
        return () => clearTimeout(timeoutId);
    }, [language, t]);

    // Smooth scroll for CTAs
    const handleScrollToProjects = () => {
        const element = document.getElementById('projects');
        if (element) {
            element.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
        }
    };

    return (
        <section className="min-h-screen bg-transparent flex items-center justify-center pt-20 relative overflow-hidden transition-colors duration-500">
            {/* AI Data-Grid Background Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 neural-grid opacity-[0.4] dark:opacity-[0.2]" />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-transparent to-white dark:from-dark-bg dark:via-transparent dark:to-dark-bg opacity-80" />

                {/* Floating Neural Nodes (Visual Representation of Data Points) */}
                <div className="absolute top-1/4 left-10 w-2 h-2 bg-primary-500 rounded-full blur-[1px] animate-pulse-glow" />
                <div className="absolute top-1/3 right-20 w-3 h-3 bg-accent-cyan rounded-full blur-[1px] animate-float-slow" style={{ animationDelay: '1s' }} />
                <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-accent-violet rounded-full blur-[1px] animate-float" style={{ animationDelay: '2s' }} />

                {/* Soft Glowing Orbs */}
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-400/20 dark:bg-primary-900/10 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-cyan/20 dark:bg-accent-indigo/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Column - Text Content */}
                    <div className={`space-y-8 text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} animate-in fade-in slide-in-from-bottom-8 duration-700`}>
                        <div className="space-y-4">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 text-primary-600 dark:text-primary-400 text-sm font-semibold tracking-wide uppercase mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <Brain size={16} />
                                <span>{language === 'ar' ? 'أخصائي ذكاء اصطناعي' : 'AI & Data Specialist'}</span>
                            </div>

                            <h1 className="text-secondary-900 dark:text-white transition-colors duration-300">
                                {t('hero.greeting')}{' '}
                                <span className="text-gradient drop-shadow-sm">
                                    {t('hero.name')}
                                </span>
                            </h1>

                            <h2 className="text-xl lg:text-2xl text-secondary-600 dark:text-secondary-400 font-bold tracking-tight h-[1.5em] flex items-center justify-center lg:justify-start">
                                <span className={`${isRTL ? 'border-l-4 pl-2' : 'border-r-4 pr-2'} border-primary-500 overflow-hidden whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-secondary-900 to-secondary-500 dark:from-white dark:to-secondary-500`}>
                                    {displayText}
                                </span>
                            </h2>

                            <p className="text-lg text-secondary-500 dark:text-secondary-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 whitespace-pre-line transition-colors duration-300 font-medium">
                                {t('hero.description')}
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className={`flex flex-wrap justify-center ${isRTL ? 'lg:justify-start' : 'lg:justify-start'} gap-5`}>
                            <MagneticButton strength={30}>
                                <a
                                    href="https://drive.google.com/uc?export=download&id=1AbiI9nVPUL48z1PP_Hwzg-ScGdtKi0YF"
                                    download
                                    className="group relative bg-primary-600 dark:bg-primary-500 text-white px-10 py-4 rounded-xl font-bold hover:bg-primary-700 dark:hover:bg-primary-400 transform transition-all duration-300 flex items-center space-x-3 rtl:space-x-reverse shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] focus:ring-4 focus:ring-primary-500/50 focus:outline-none overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    <Download size={22} className="group-hover:translate-y-0.5 transition-transform" />
                                    <span className="text-lg">{t('hero.downloadCV')}</span>
                                </a>
                            </MagneticButton>

                            <MagneticButton strength={20}>
                                <button
                                    onClick={handleScrollToProjects}
                                    className="group bg-white/5 dark:bg-white/5 border-2 border-secondary-200 dark:border-white/10 text-secondary-900 dark:text-white px-10 py-4 rounded-xl font-bold hover:bg-secondary-50 dark:hover:bg-white/10 transition-all duration-300 focus:ring-4 focus:ring-secondary-300/50 dark:focus:ring-white/10 focus:outline-none flex items-center gap-2"
                                >
                                    <span>{t('hero.viewProjects')}</span>
                                    <span className={`transform transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`}>→</span>
                                </button>
                            </MagneticButton>
                        </div>

                        {/* Social Links - Enhanced with Glow */}
                        <div className={`flex justify-center ${isRTL ? 'lg:justify-start' : 'lg:justify-start'} space-x-8 rtl:space-x-reverse pt-6`}>
                            {[
                                { icon: <Github size={24} />, href: "https://github.com/alhasangamal", color: "hover:text-black dark:hover:text-white" },
                                { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/alhasan-gamal-480473173/", color: "hover:text-primary-500" },
                                { icon: <WhatsAppIcon size={24} />, href: "https://api.whatsapp.com/send?phone=201033257024", color: "hover:text-green-500" },
                                { icon: <Mail size={24} />, href: "mailto:alhasangamal19@gmail.com", color: "hover:text-red-500" }
                            ].map((social, idx) => (
                                <MagneticButton key={idx} strength={15}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group relative text-secondary-400 ${social.color} transition-all duration-300 p-2`}
                                    >
                                        <div className="absolute inset-0 bg-secondary-100 dark:bg-white/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                                        <div className="relative transform group-hover:-translate-y-1 transition-transform">
                                            {social.icon}
                                        </div>
                                    </a>
                                </MagneticButton>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Holographic Profile Image */}
                    <div className={`flex justify-center ${isRTL ? 'lg:justify-end' : 'lg:justify-end'} animate-in zoom-in duration-1000`}>
                        <div className="relative group">
                            {/* Outer Glow Ring */}
                            <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 via-accent-cyan to-accent-violet rounded-[2.5rem] opacity-20 group-hover:opacity-40 blur-2xl transition-opacity duration-500 animate-pulse-glow" />

                            {/* Holographic Container */}
                            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-[2rem] overflow-hidden border-2 border-white/20 dark:border-white/10 shadow-2xl glass-card rotate-3 group-hover:rotate-0 transition-transform duration-700">
                                {/* Scanning Line Effect */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent opacity-50 z-20 animate-[slide-down_4s_infinite]" style={{ animationName: 'scan' }} />

                                <img
                                    src="./WhatsApp Image 2025-09-29 at 21.35.26_7739398b.jpg"
                                    alt={t('hero.name')}
                                    className="w-full h-full object-cover object-[50%_20%] scale-110 group-hover:scale-100 transition-transform duration-700 brightness-110 contrast-110"
                                    fetchPriority="high"
                                    decoding="async"
                                />

                                {/* Overlay Data Grain */}
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
                            </div>

                            {/* Floating High-Tech Tags */}
                            <div className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-float border-primary-500/30">
                                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
                                    <LineChart size={24} className="text-primary-600 dark:text-primary-400" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em]">Live Data</span>
                                    <span className="text-sm font-bold text-secondary-900 dark:text-white">Analytics</span>
                                </div>
                            </div>

                            <div className="absolute -bottom-8 -left-8 glass-card p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-float-slow border-accent-cyan/30" style={{ animationDelay: '1s' }}>
                                <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center">
                                    <Brain size={24} className="text-accent-cyan" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em]">Neural Core</span>
                                    <span className="text-sm font-bold text-secondary-900 dark:text-white">AI Strategy</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(400%); }
                }
            `}</style>
        </section>
    );
};

export default Hero;
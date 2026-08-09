import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import WhatsAppIcon from './icons/WhatsAppIcon';

const Footer = () => {
    const { t, language } = useLanguage();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const isRTL = language === 'ar';
    return (
        <footer className="bg-transparent text-secondary-900 dark:text-white border-t border-secondary-200 dark:border-white/10 glass-panel-top transition-colors duration-500" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    {/* Brand - Styled as Terminal/Node */}
                    <div className="md:col-span-2 space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-secondary-900 dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black font-black text-xl shadow-2xl rotate-3">
                                AG
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-black tracking-tighter uppercase leading-none text-secondary-900 dark:text-white">
                                    {t('hero.name')}
                                </span>
                                <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.3em] mt-1 italic">
                                    {t('footer.tagline')}
                                </span>
                            </div>
                        </div>
                        <p className="text-secondary-500 dark:text-secondary-400 leading-relaxed max-w-sm text-lg font-medium text-justify">
                            {t('footer.description')}
                        </p>
                        <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            {[
                                { icon: Github, href: "https://github.com/alhasangamal", label: "GitHub", color: "hover:bg-black dark:hover:bg-white dark:hover:text-black" },
                                { icon: Linkedin, href: "https://www.linkedin.com/in/alhasan-gamal-480473173/", label: "LinkedIn", color: "hover:bg-[#0077b5]" },
                                { icon: WhatsAppIcon, href: "https://wa.me/201033257024", label: "WhatsApp", color: "hover:bg-green-500" },
                                { icon: Mail, href: "mailto:alhasangamal19@gmail.com", label: "Email", color: "hover:bg-red-500" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className={`w-12 h-12 glass-card flex items-center justify-center text-secondary-500 dark:text-secondary-400 hover:text-white border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-2xl transition-all duration-500 shadow-xl ${social.color}`}
                                >
                                    <social.icon size={22} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links - Data Point Styled */}
                    <div className="space-y-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-secondary-400 dark:text-secondary-500 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                            {t('footer.quickLinks')}
                        </h3>
                        <ul className="space-y-4">
                            {[
                                { name: t('nav.about'), href: "#about" },
                                { name: t('nav.experience'), href: "#experience" },
                                { name: t('nav.projects'), href: "#projects" },
                                { name: t('nav.skills'), href: "#skills" },
                                { name: t('nav.contact'), href: "#contact" }
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <a
                                        href={link.href}
                                        className="text-base font-bold text-secondary-500 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-white transition-all duration-300 flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-2 h-0.5 bg-primary-500 transition-all rounded-full" />
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services - Technical Logs Styled */}
                    <div className="space-y-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-secondary-400 dark:text-secondary-500 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
                            {t('footer.services')}
                        </h3>
                        <ul className="space-y-4 text-secondary-500 dark:text-secondary-400 font-bold text-base">
                            {[t('footer.service1'), t('footer.service2'), t('footer.service3'), t('footer.service4'), t('footer.service5')].map((service, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <div className="w-1 h-3 bg-secondary-200 dark:bg-white/10 rounded-full" />
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Footer bottom - Terminal Bar Styled */}
                <div className="border-t border-secondary-100 dark:border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2 order-2 md:order-1">
                        <p className="text-secondary-400 text-[10px] font-black uppercase tracking-[0.3em] flex items-center">
                            {t('footer.madeWith')} <Heart size={12} className="text-primary-600 dark:text-primary-500 mx-2 animate-pulse" /> {t('hero.name')}
                        </p>
                        <p className="text-secondary-300 dark:text-secondary-600 text-[10px] font-black uppercase tracking-[0.4em]">
                            {t('footer.systemVersion')}
                        </p>
                    </div>

                    <div className={`flex items-center gap-8 order-1 md:order-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <p className="text-secondary-400 text-[10px] font-black uppercase tracking-[0.25em]">
                            © {new Date().getFullYear()} {t('hero.name')}. {t('footer.rights')}
                        </p>
                        <button
                            onClick={scrollToTop}
                            className="w-14 h-14 bg-secondary-900 dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center hover:bg-primary-600 dark:hover:bg-primary-500 hover:text-white transition-all duration-500 shadow-2xl group relative overflow-hidden"
                            aria-label="Scroll to Top"
                        >
                            <ArrowUp size={24} className="relative z-10 group-hover:-translate-y-1 transition-transform" />
                            <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

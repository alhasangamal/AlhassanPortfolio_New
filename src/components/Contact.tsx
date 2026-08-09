import { useState, ChangeEvent, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import emailjs from 'emailjs-com';
import logger from '../utils/logger';
import Toast from './Toast';

const Contact = () => {
    const { t, language } = useLanguage();

    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: 'success' | 'error' }>({
        isVisible: false,
        message: '',
        type: 'success'
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const result = await emailjs.send(
                'service_a0zfpnh',         // ✅ ID from EmailJS
                'template_0lwvvpo',        // ✅ Template ID
                formData,                  // ✅ must match template variables
                'YniNB4JxcJiMAQTai'        // ✅ Public key (user ID)
            );
            logger.log('Message sent:', result.text);
            setToast({
                isVisible: true,
                message: language === 'ar' ? 'تم إرسال الرسالة بنجاح! شكراً لتواصلك.' : 'Message sent successfully! Thank you for reaching out.',
                type: 'success'
            });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error: unknown) {
            const errorMsg = error instanceof Error ? error.message : String(error);
            logger.error('Failed to send message:', errorMsg);
            setToast({
                isVisible: true,
                message: language === 'ar' ? 'فشل إرسال الرسالة. يرجى المحاولة لاحقاً.' : 'Failed to send message. Please try again later.',
                type: 'error'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (

        <section id="contact" className="py-20 bg-transparent transition-colors duration-500">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4 tracking-tight">
                        {t('contact.title')}
                    </h2>
                    <p className="text-lg text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto">
                        {t('contact.subtitle')}
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* معلومات التواصل */}
                    <div className="space-y-12 animate-in slide-in-from-left duration-700">
                        <div>
                            <h3 className="text-2xl font-black text-secondary-900 dark:text-white mb-4 uppercase tracking-tighter flex items-center gap-3">
                                <div className="w-2 h-8 bg-primary-500 rounded-full" />
                                {t('contact.connect')}
                            </h3>
                            <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed max-w-md text-base font-medium text-justify">
                                {t('contact.description')}
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: Mail, title: t('contact.email'), value: 'alhassangamal19@gmail.com', href: 'mailto:alhassangamal19@gmail.com', color: 'from-primary-500 to-indigo-500' },
                                { icon: Phone, title: t('contact.phone'), value: '(+968) 98054031 - (+20) 1033257024', href: 'tel:+96898054031', color: 'from-accent-cyan to-blue-500' },
                                { icon: MapPin, title: t('contact.location'), value: 'Muscat, Oman', href: '#', color: 'from-accent-violet to-purple-500' }
                            ].map((item, idx) => (
                                <a key={idx} href={item.href} className="group flex items-center gap-6 p-6 glass-card glass-card-hover border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-[2rem] transition-all duration-300">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${item.color} text-white rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                                        <item.icon size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-black text-secondary-400 dark:text-secondary-500 uppercase tracking-[0.2em] mb-1">{item.title}</h4>
                                        <p className="text-secondary-900 dark:text-white font-black tracking-tight">{item.value}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* روابط السوشيال */}
                        <div className="pt-8">
                            <h4 className="text-[10px] font-black text-secondary-400 dark:text-secondary-500 uppercase tracking-[0.3em] mb-6">
                                {t('contact.followMe')}
                            </h4>
                            <div className="flex gap-4">
                                {[
                                    { icon: Github, href: "https://github.com/alhasangamal", color: "hover:bg-black dark:hover:bg-white dark:hover:text-black" },
                                    { icon: Linkedin, href: "https://www.linkedin.com/in/alhasan-gamal-480473173/", color: "hover:bg-[#0077b5]" }
                                ].map((social, idx) => (
                                    <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer"
                                        className={`w-14 h-14 glass-card bg-white/50 dark:bg-white/5 flex items-center justify-center rounded-2xl text-secondary-600 dark:text-secondary-400 hover:text-white transition-all duration-500 border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-lg ${social.color}`}>
                                        <social.icon size={24} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* نموذج التواصل - Scanning Effect Card */}
                    <div className="relative group animate-in slide-in-from-right duration-700">
                        {/* Outer Glow */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-accent-cyan rounded-[3rem] opacity-20 group-hover:opacity-30 blur-2xl transition-opacity duration-500" />

                        <div className="relative glass-card p-10 rounded-[3rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden">
                            {/* Form Scanning Line */}
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-30 z-20 animate-[scan_8s_infinite]" />

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label htmlFor="name" className="block text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                            {t('contact.name')}
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 text-secondary-900 dark:text-white placeholder-secondary-400 font-bold"
                                            placeholder={t('contact.namePlaceholder')}
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label htmlFor="email" className="block text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                            {t('contact.email')}
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 text-secondary-900 dark:text-white placeholder-secondary-400 font-bold text-sm"
                                            placeholder={t('contact.emailPlaceholder')}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="subject" className="block text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                        {t('contact.subject')}
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-6 py-4 bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 text-secondary-900 dark:text-white placeholder-secondary-400 font-bold text-sm"
                                        placeholder={t('contact.subjectPlaceholder')}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label htmlFor="message" className="block text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                        {t('contact.message')}
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-6 py-4 bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 resize-none text-secondary-900 dark:text-white placeholder-secondary-400 font-bold"
                                        placeholder={t('contact.messagePlaceholder')}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="relative w-full group overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-indigo transition-transform group-hover:scale-105 duration-500" />
                                    <div className="relative flex items-center justify-center gap-4 py-5 px-8 text-white text-sm font-black uppercase tracking-[0.3em]">
                                        {isSubmitting ? (
                                            <span className="animate-pulse">{language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>
                                        ) : (
                                            <>
                                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                <span>{t('contact.sendMessage')}</span>
                                            </>
                                        )}
                                    </div>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

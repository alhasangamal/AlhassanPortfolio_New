import { useMemo, useState } from 'react';
import {
    Calendar,
    MapPin,
    ExternalLink,
    Award,
    BookOpen,
    Presentation,
    Brain,
    Cpu,
    GraduationCap,
    Terminal
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Experience = () => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<'corporate' | 'training'>('corporate');

    const getTrainingIcon = (type: string) => {
        switch (type) {
            case 'SIG': return <Presentation size={24} />;
            case 'SalamAir': return <GraduationCap size={24} />;
            case 'Samsung': return <Cpu size={24} />;
            case 'Machinfy': return <Brain size={24} />;
            case 'ITI': return <Terminal size={24} />;
            case 'Array': return <BookOpen size={24} />;
            default: return <GraduationCap size={24} />;
        }
    };

    const experiences = useMemo(() => [
        {
            title: t('exp0.title'),
            company: t('exp0.company'),
            location: t('exp0.location'),
            period: '2026 – Present',
            description: t('exp0.description'),
            achievements: [
                t('exp0.ach1'),
                t('exp0.ach2')
            ],
            image: 'https://download.logo.wine/logo/Saipem/Saipem-Logo.wine.png'
        },
        {
            title: t('exp1.title'),
            company: t('exp1.company'),
            location: t('exp1.location'),
            period: '2024 - 2026',
            description: t('exp1.description'),
            achievements: [
                t('exp1.ach1'),
                t('exp1.ach2'),
                t('exp1.ach3'),
                t('exp1.ach4')
            ],
            image: 'https://opendata.gov.om/api/v1/publishers/3f8e43cf-8092-411f-96b7-0d0ffa040ca0/file'
        },
        {
            title: t('exp4.title'),
            company: t('exp4.company'),
            location: t('exp4.location'),
            period: '2024 - 2024',
            description: t('exp4.description'),
            achievements: [
                t('exp4.ach1'),
                t('exp4.ach2'),
                t('exp4.ach3'),
                t('exp4.ach4')
            ],
            image: 'https://companieslogo.com/img/orig/SYS.PK_BIG-af36ebd8.png?t=1720244494'
        },
        {
            title: t('exp2.title'),
            company: t('exp2.company'),
            location: t('exp2.location'),
            period: '2022 - 2024',
            description: t('exp2.description'),
            achievements: [
                t('exp2.ach1'),
                t('exp2.ach2'),
                t('exp2.ach3'),
                t('exp2.ach4'),
                t('exp2.ach5')
            ],
            image: 'https://freeejobs.com/wp-content/uploads/2023/03/Al-Ahly-capital-holding-Al-Ahly-Tamkeen-Egypt-63503-1654786419.webp'
        },
        {
            title: t('exp3.title'),
            company: t('exp3.company'),
            location: t('exp3.location'),
            period: '2020 - 2021',
            description: t('exp3.description'),
            achievements: [
                t('exp3.ach1'),
                t('exp3.ach2'),
                t('exp3.ach3')
            ],
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYMfbCw2CCbd7OWg1TuUDpkidyfegy_qR5JKP6fHkCE-5PaJ2RycWMuRxrMKpgyHiCYYg&usqp=CAU'
        }
    ], [t]);

    const trainingExperiences = useMemo(() => [
        {
            title: t('train1.title'),
            company: t('train1.company'),
            location: t('train1.location'),
            period: '01/2026 – 02/2026',
            description: t('train1.description'),
            achievements: [
                t('train1.ach1'),
                t('train1.ach2'),
                t('train1.ach3'),
                t('train1.ach4')
            ],
            type: 'SIG',
            color: 'from-amber-500 to-orange-500'
        },
        {
            title: t('train2.title'),
            company: t('train2.company'),
            location: t('train2.location'),
            period: '01/2025 – 02/2025',
            description: t('train2.description'),
            achievements: [
                t('train2.ach1'),
                t('train2.ach2'),
                t('train2.ach3')
            ],
            type: 'SalamAir',
            color: 'from-cyan-500 to-blue-500'
        },
        {
            title: t('train3.title'),
            company: t('train3.company'),
            location: t('train3.location'),
            period: '07/2023 – 11/2024',
            description: t('train3.description'),
            achievements: [
                t('train3.ach1'),
                t('train3.ach2'),
                t('train3.ach3')
            ],
            type: 'Samsung',
            color: 'from-blue-600 to-indigo-600'
        },
        {
            title: t('train4.title'),
            company: t('train4.company'),
            location: t('train4.location'),
            period: '03/2023 – 03/2024',
            description: t('train4.description'),
            achievements: [
                t('train4.ach1'),
                t('train4.ach2'),
                t('train4.ach3')
            ],
            type: 'Machinfy',
            color: 'from-emerald-500 to-teal-500'
        },
        {
            title: t('train5.title'),
            company: t('train5.company'),
            location: t('train5.location'),
            period: '09/2022 – 03/2024',
            description: t('train5.description'),
            achievements: [
                t('train5.ach1'),
                t('train5.ach2'),
                t('train5.ach3')
            ],
            type: 'ITI',
            color: 'from-red-500 to-rose-500'
        },
        {
            title: t('train6.title'),
            company: t('train6.company'),
            location: t('train6.location'),
            period: '10/2022 – 11/2023',
            description: t('train6.description'),
            achievements: [
                t('train6.ach1'),
                t('train6.ach2'),
                t('train6.ach3')
            ],
            type: 'Array',
            color: 'from-violet-500 to-purple-500'
        }
    ], [t]);

    return (
        <section id="experience" className="py-20 bg-transparent transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-secondary-900 dark:text-white mb-4 tracking-tight">
                        {t('experience.title')}
                    </h2>
                    <p className="text-xl text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto mb-8">
                        {t('experience.subtitle')}
                    </p>

                    {/* Tab Switcher */}
                    <div className="flex justify-center mb-12">
                        <div className="bg-secondary-100 dark:bg-white/5 p-1.5 rounded-2xl flex gap-2 border border-secondary-200/50 dark:border-white/5 backdrop-blur-xl">
                            <button
                                onClick={() => setActiveTab('corporate')}
                                className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${activeTab === 'corporate'
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 scale-[1.02]'
                                    : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'
                                    }`}
                            >
                                {t('experience.tabCorporate')}
                            </button>
                            <button
                                onClick={() => setActiveTab('training')}
                                className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${activeTab === 'training'
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 scale-[1.02]'
                                    : 'text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'
                                    }`}
                            >
                                {t('experience.tabTraining')}
                            </button>
                        </div>
                    </div>
                </div>

                {activeTab === 'corporate' ? (
                    <div className="space-y-16">
                        {experiences.map((exp, index) => (
                            <div key={index} className="group relative">
                                {/* Connector line for experience timeline effect */}
                                {index !== experiences.length - 1 && (
                                    <div className="absolute left-1/2 bottom-[-4rem] w-px h-16 bg-gradient-to-b from-primary-500/20 to-transparent hidden lg:block" />
                                )}

                                <div className="glass-card glass-card-hover rounded-[2rem] overflow-hidden border-none ring-1 ring-secondary-200 dark:ring-white/10">
                                    <div className="grid lg:grid-cols-3 gap-12 p-10">
                                        <div className="lg:col-span-2 space-y-8">
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                                        <Award size={20} />
                                                    </div>
                                                    <h3 className="text-2xl font-black text-secondary-900 dark:text-white tracking-tighter uppercase">
                                                        {exp.title}
                                                    </h3>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-6 text-xs font-black uppercase tracking-widest">
                                                    <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
                                                        <ExternalLink size={14} />
                                                        <span>{exp.company}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-secondary-400">
                                                        <MapPin size={14} />
                                                        <span>{exp.location}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-secondary-400">
                                                        <Calendar size={14} />
                                                        <span>{exp.period}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed text-base font-medium text-justify">
                                                {exp.description}
                                            </p>

                                            <div className="space-y-6">
                                                <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-primary-500 dark:text-primary-400">
                                                    {t('experience.achievements')}
                                                </h4>
                                                <ul className="grid sm:grid-cols-1 gap-4">
                                                    {exp.achievements.map((achievement, idx) => (
                                                        <li key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-secondary-50 dark:bg-white/5 border border-secondary-100 dark:border-white/5 group-hover:border-primary-500/30 transition-colors">
                                                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                                                            <span className="text-secondary-600 dark:text-secondary-400 text-xs font-semibold leading-relaxed">
                                                                {achievement}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-center lg:justify-end">
                                            <div className="relative group/img aspect-video w-full max-w-sm rounded-3xl overflow-hidden border-2 border-white/20 dark:border-white/10 shadow-2xl transition-all duration-700 grayscale-[20%] group-hover:grayscale-0 rotate-1 group-hover:rotate-0">
                                                <img
                                                    src={exp.image}
                                                    alt={exp.company}
                                                    className="w-full h-full object-cover scale-110 group-hover/img:scale-100 transition-transform duration-1000"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                                                <div className="absolute bottom-6 right-6 glass-card px-5 py-2 rounded-xl backdrop-blur-xl border-white/20">
                                                    <span className="text-xs font-black text-white uppercase tracking-widest italic">
                                                        {exp.period}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        {trainingExperiences.map((train, index) => (
                            <div key={index} className="group relative glass-card glass-card-hover rounded-[2rem] p-8 border-none ring-1 ring-secondary-200 dark:ring-white/10 transition-all duration-500 flex flex-col justify-between hover:translate-y-[-4px] hover:shadow-xl">
                                <div className="space-y-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${train.color} text-white flex items-center justify-center shadow-lg flex-shrink-0`}>
                                                    {getTrainingIcon(train.type)}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-black text-secondary-900 dark:text-white tracking-tight uppercase leading-tight">
                                                        {train.title}
                                                    </h3>
                                                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                                                        {train.company}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-widest text-secondary-400">
                                        <div className="flex items-center gap-1.5">
                                            <MapPin size={12} />
                                            <span>{train.location}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={12} />
                                            <span>{train.period}</span>
                                        </div>
                                    </div>

                                    <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed text-sm font-medium">
                                        {train.description}
                                    </p>

                                    <div className="space-y-4">
                                        <ul className="space-y-3">
                                            {train.achievements.map((achievement, idx) => (
                                                <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-secondary-50/50 dark:bg-white/5 border border-secondary-100/50 dark:border-white/5 hover:border-primary-500/20 transition-all">
                                                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 flex-shrink-0"></div>
                                                    <span className="text-secondary-600 dark:text-secondary-400 text-xs font-semibold leading-relaxed">
                                                        {achievement}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Experience;
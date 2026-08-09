import { Code, Database, BarChart3, Brain, Cloud, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Skills = () => {
    const { t } = useLanguage();

    const skillCategories = [
        {
            title: t('skills.programming'),
            icon: Code,
            skills: [
                { name: 'Python', level: 95 },
                { name: 'C++', level: 70 },
                { name: 'SQL', level: 92 },
                { name: 'Java', level: 70 },
                { name: 'R', level: 70 }
            ]
        },
        {
            title: t('skills.machineLearning'),
            icon: Brain,
            skills: [
                { name: 'Scikit-learn', level: 80 },
                { name: 'TensorFlow', level: 70 },
                { name: 'PyTorch', level: 50 },
                { name: 'Keras', level: 70 }
            ]
        },
        {
            title: t('skills.visualization'),
            icon: BarChart3,
            skills: [
                { name: 'Tableau', level: 60 },
                { name: 'Power BI', level: 90 },
                { name: 'Plotly', level: 80 },
                { name: 'D3.js', level: 70 },
                { name: 'Matplotlib', level: 90 }
            ]
        },
        {
            title: t('skills.databases'),
            icon: Database,
            skills: [
                { name: 'PostgreSQL', level: 80 },
                { name: 'MongoDB', level: 60 },
                { name: 'MSQL Server', level: 90 },
                { name: 'BigQuery', level: 60 }
            ]
        },
        {
            title: t('skills.cloud'),
            icon: Cloud,
            skills: [
                { name: 'AWS', level: 70 },
                { name: 'Docker', level: 70 },
            ]
        },
        {
            title: t('skills.tools'),
            icon: Wrench,
            skills: [
                { name: 'Jupyter', level: 95 },
                { name: 'Git', level: 80 },
                { name: 'Apache Spark', level: 70 },
                { name: 'Airflow', level: 82 },
                { name: 'Flask', level: 88 },
                { name: 'SSMS', level: 80 },
                { name: 'SSIS', level: 80 },
                { name: 'n8n', level: 80 }
            ]
        }
    ];

    return (
        <section id="skills" className="py-20 bg-transparent transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4 tracking-tight">
                        {t('skills.title')}
                    </h2>
                    <p className="text-lg text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto">
                        {t('skills.subtitle')}
                    </p>
                </div>


                {/* Skill Categories - Technical Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="glass-card glass-card-hover p-8 rounded-[2.5rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 group transition-all duration-500"
                        >
                            <div className="flex items-center gap-5 mb-10">
                                <div className="w-14 h-14 bg-secondary-900 dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-all duration-500 group-hover:bg-primary-600 dark:group-hover:bg-primary-500 group-hover:text-white shadow-xl">
                                    <category.icon size={28} />
                                </div>
                                <h3 className="text-lg font-black text-secondary-900 dark:text-white tracking-tighter uppercase">{category.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="space-y-3">
                                        <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                                            <span className="text-secondary-600 dark:text-secondary-300">{skill.name}</span>
                                            <span className="text-primary-600 dark:text-primary-400">{skill.level}%</span>
                                        </div>
                                        <div className="w-full bg-secondary-100 dark:bg-white/5 rounded-full h-2.5 overflow-hidden ring-1 ring-secondary-200/50 dark:ring-white/5">
                                            <div
                                                className="bg-gradient-to-r from-primary-600 to-accent-cyan dark:from-primary-500 dark:to-accent-indigo h-full transition-all duration-1000 ease-out relative"
                                                style={{ width: `${skill.level}%` }}
                                            >
                                                {/* Glossy light effect on progress bar */}
                                                <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Certifications - Professional Badges */}
                <div className="mt-24">
                    <h3 className="text-2xl font-black text-secondary-900 dark:text-white text-center mb-16 tracking-tighter uppercase">
                        {t('skills.certifications')}
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: t('cert1.name'), issuer: t('cert1.issuer'), year: '2022' },
                            { name: t('cert2.name'), issuer: t('cert2.issuer'), year: '2022' },
                            { name: t('cert3.name'), issuer: t('cert3.issuer'), year: '2022' },
                            { name: t('cert4.name'), issuer: t('cert4.issuer'), year: '2019' }
                        ].map((cert, index) => (
                            <div key={index} className="glass-card glass-card-hover p-8 text-center border-none ring-1 ring-secondary-200 dark:ring-white/10 rounded-[2rem] transition-all duration-500">
                                <div className="w-20 h-20 bg-gradient-to-br from-primary-50 to-white dark:from-white/10 dark:to-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl ring-1 ring-secondary-100 dark:ring-white/10 group-hover:scale-110 transition-transform">
                                    <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all">🏆</span>
                                </div>
                                <h4 className="text-sm font-black text-secondary-900 dark:text-white mb-3 leading-tight uppercase tracking-tight">{cert.name}</h4>
                                <p className="text-xs text-primary-600 dark:text-primary-400 font-black uppercase tracking-widest">{cert.issuer}</p>
                                <div className="mt-4 pt-4 border-t border-secondary-100 dark:border-white/5">
                                    <span className="text-[10px] text-secondary-400 dark:text-secondary-500 font-black uppercase tracking-[0.3em] font-mono">{cert.year}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
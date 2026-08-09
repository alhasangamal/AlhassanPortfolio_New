import { FC, useEffect } from 'react';
import { X, Github, ExternalLink, Layout, Cpu } from 'lucide-react';
import { useLanguage, TranslationKeys } from '../context/LanguageContext';

interface Project {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    github: string;
    demo: string;
    category: string;
    details?: {
        problem: string;
        solution: string;
        impact: string;
    };
}

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

const ProjectModal: FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
    const { t } = useLanguage();

    // Escape key to close + scroll lock
    useEffect(() => {
        if (!isOpen) return;
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!project || !isOpen) return null;

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-secondary-950/80 backdrop-blur-md transition-opacity duration-300"
                onClick={onClose}
            ></div>

            {/* Modal Content - Holographic Panel */}
            <div className="relative w-full max-w-5xl glass-card rounded-[3rem] overflow-hidden border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.3)] transform transition-all duration-500 scale-100 flex flex-col max-h-[90vh]">
                {/* Form Scanning Line Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-400 to-transparent opacity-30 z-30 animate-[scan_4s_infinite]" />

                {/* Close Button - Technical Node */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-50 p-3 glass-card bg-white/20 hover:bg-white/40 dark:bg-black/40 dark:hover:bg-primary-600 rounded-2xl transition-all duration-300 text-secondary-900 dark:text-white group"
                >
                    <X size={24} className="group-hover:rotate-90 transition-transform" />
                </button>

                <div className="flex flex-col lg:flex-row h-full overflow-y-auto overflow-x-hidden">
                    {/* Image Section - Holographic Slide */}
                    <div className="w-full lg:w-3/5 h-[30rem] lg:h-auto relative">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover brightness-110 contrast-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/20 to-transparent" />

                        {/* Data Points Overlay */}
                        <div className="absolute top-10 left-10 flex gap-3">
                            <span className="glass-card bg-primary-600/90 text-white border-none px-6 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-lg">
                                {t(`projects.${project.category}` as keyof TranslationKeys)}
                            </span>
                        </div>

                        <div className="absolute bottom-10 left-10 pr-10">
                            <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tighter uppercase mb-2 drop-shadow-2xl">
                                {project.title}
                            </h2>
                            <div className="flex items-center gap-4 text-primary-400 font-black text-xs uppercase tracking-widest">
                                <Cpu size={14} />
                                <span>{t('projects.neuralEngine')}</span>
                            </div>
                        </div>
                    </div>

                    {/* Info Section - Technical Specs */}
                    <div className="w-full lg:w-2/5 p-8 lg:p-12 space-y-10 bg-white/80 dark:bg-dark-card/90 backdrop-blur-3xl overflow-y-auto">
                        {/* Summary */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black text-primary-500 uppercase tracking-[0.3em] flex items-center gap-3">
                                <Layout size={16} />
                                {t('projects.overview')}
                            </h3>
                            <p className="text-secondary-600 dark:text-secondary-400 text-lg font-medium leading-relaxed text-justify">
                                {project.description}
                            </p>
                        </div>

                        {/* Technologies - Styled as Chips */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black text-primary-500 uppercase tracking-[0.3em] flex items-center gap-3">
                                <Cpu size={16} />
                                {t('projects.techStack')}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {project.technologies.map((tech, i) => (
                                    <span key={i} className="px-4 py-2 bg-secondary-100 dark:bg-white/5 ring-1 ring-secondary-200 dark:ring-white/10 rounded-xl text-xs font-black text-secondary-800 dark:text-secondary-200 uppercase tracking-widest">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Storytelling: Problem/Solution */}
                        <div className="space-y-8 py-8 border-y border-secondary-100 dark:border-white/5">
                            <div className="space-y-3">
                                <h4 className="text-xs font-black text-secondary-900 dark:text-white uppercase tracking-[0.2em]">{t('projects.theProblem')}</h4>
                                <p className="text-sm text-secondary-500 dark:text-secondary-400 font-medium leading-relaxed text-justify">
                                    {project.details?.problem || t('projects.defaultProblem')}
                                </p>
                            </div>
                            <div className="space-y-3 pl-6 border-l-2 border-primary-500">
                                <h4 className="text-xs font-black text-secondary-900 dark:text-white uppercase tracking-[0.2em]">{t('projects.ourSolution')}</h4>
                                <p className="text-sm text-secondary-500 dark:text-secondary-400 font-medium leading-relaxed text-justify">
                                    {project.details?.solution || t('projects.defaultSolution')}
                                </p>
                            </div>
                        </div>

                        {/* CTAs - Electric Buttons */}
                        <div className="flex gap-4 pt-4">
                            {project.github !== '#' && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-3 bg-secondary-900 dark:bg-white text-white dark:text-black py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary-600 dark:hover:bg-primary-500 hover:text-white transition-all shadow-xl"
                                >
                                    <Github size={18} />
                                    {t('projects.github')}
                                </a>
                            )}
                            {project.demo !== '#' && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-primary-600 to-accent-indigo text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-primary-500/20"
                                >
                                    <ExternalLink size={18} />
                                    {t('projects.demo')}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;

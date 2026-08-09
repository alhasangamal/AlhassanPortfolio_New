import { useState, useMemo } from 'react';
import { Github, ExternalLink, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ProjectModal from './ProjectModal';

interface Project {
    title: string;
    description: string;
    image: string;
    category: string;
    technologies: string[];
    github: string;
    demo: string;
    details?: {
        problem: string;
        solution: string;
        impact: string;
    };
}

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const { t } = useLanguage();

    const projects = useMemo<Project[]>(() => [
        {
            title: t('proj24.title'),
            description: t('proj24.desc'),
            image: './image copy 2.png',
            category: 'web',
            technologies: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
            github: '#',
            demo: 'https://tadabbur-platform.vercel.app/',
            stars: 0,
            forks: 0
        },
        {
            title: t('proj1.title'),
            description: t('proj1.desc'),
            image: 'https://github.com/alhasangamal/Flight-Reservation-system/blob/master/%D8%A7%D8%B3%D9%83%D8%B1%D9%8A%D9%86%D8%A7%D8%AA%20%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%88%D8%B9/8-24-2017%207-30-46%20PM.png?raw=true',
            category: 'desktop',
            technologies: ['C++', 'OOP', 'Console Interface'],
            github: 'https://github.com/alhasangamal/Flight-Reservation-system',
            demo: '#',
            stars: 45,
            forks: 12,
            details: {
                problem: t('proj1.prob'),
                solution: t('proj1.sol'),
                impact: t('proj1.impact')
            }
        },
        {
            title: t('proj2.title'),
            description: t('proj2.desc'),
            image: 'https://github.com/alhasangamal/image_processing/blob/master/imge_processing/colors.jpg?raw=true',
            category: 'desktop',
            technologies: ['MATLAB', 'Image Processing Toolbox'],
            github: 'https://github.com/alhasangamal/image_processing',
            demo: '#',
            stars: 32,
            forks: 8,
            details: {
                problem: t('proj2.prob'),
                solution: t('proj2.sol'),
                impact: t('proj2.impact')
            }
        },
        {
            title: t('proj3.title'),
            description: t('proj3.desc'),
            image: 'https://cdn3.f-cdn.com//files/download/229963252/Are-Energy-Efficient-Appliances-Worth-it-1.jpg?width=780&height=552&fit=crop',
            category: 'machine-learning',
            technologies: ['Python', 'Numpy', 'Pandas', 'Scikit-learn', 'Matplotlib', 'seaborn'],
            github: 'https://github.com/alhasangamal/ApplianceEnergyPrediction',
            demo: '#',
            stars: 67,
            forks: 23,
            details: {
                problem: t('proj3.prob'),
                solution: t('proj3.sol'),
                impact: t('proj3.impact')
            }
        },
        {
            title: t('proj4.title'),
            description: t('proj4.desc'),
            image: 'https://storage.googleapis.com/kaggle-datasets-images/2240836/3749872/031133c2697e9df56eda4bf88419b50e/dataset-cover.jpg?t=2022-06-05-14-52-12',
            category: 'deep-learning',
            technologies: ['Python', 'TensorFlow', 'OpenCV', 'Numpy'],
            github: 'https://github.com/alhasangamal/Graduation-Project-ASL-and-some-worde',
            demo: '#',
            stars: 89,
            forks: 34,
            details: {
                problem: t('proj4.prob'),
                solution: t('proj4.sol'),
                impact: t('proj4.impact')
            }
        },
        {
            title: t('proj5.title'),
            description: t('proj5.desc'),
            image: 'https://storage.googleapis.com/kaggle-datasets-images/4344002/7463319/1a0b3af8f61caa2306673c4a350a509d/dataset-cover.jpg?t=2024-01-23-12-10-41',
            category: 'analytics',
            technologies: ['Python', 'BeautifulSoup', 'Pandas', 'Postgres SQL'],
            github: 'https://github.com/alhasangamal/Wuzzuf_WebScraping',
            demo: '#',
            stars: 28,
            forks: 9
        },
        {
            title: t('proj6.title'),
            description: t('proj6.desc'),
            image: 'https://github.com/KarnikaKapoor/Files/raw/main/Colorful%20Handwritten%20About%20Me%20Blank%20Education%20Presentation.gif?raw=true',
            category: 'machine-learning',
            technologies: ['Python', 'Scikit-learn', 'Matplotlib'],
            github: 'https://github.com/alhasangamal/Customer-Segmentation',
            demo: '#',
            stars: 156,
            forks: 45
        },
        {
            title: t('proj7.title'),
            description: t('proj7.desc'),
            image: 'https://miro.medium.com/v2/resize:fit:765/1*yNXqu8ymnYDN6ya2F2Q6Xg.jpeg',
            category: 'visualization',
            technologies: ['Python', 'Plotly', 'Dash', 'Pandas'],
            github: 'https://github.com/alhasangamal/Forbes-World-s-Billionaires-List-2022-Dashboard',
            demo: '#',
            stars: 156,
            forks: 45
        },
        {
            title: t('proj8.title'),
            description: t('proj8.desc'),
            image: 'https://indatalabs.com/wp-content/uploads/2021/01/2d-3d-head-pose-estimation.jpg',
            category: 'machine-learning',
            technologies: ['Python', 'mediapipe', 'TensorFlow'],
            github: 'https://github.com/alhasangamal/Head-Pose-Estimation-Regrssion',
            demo: '#',
            stars: 156,
            forks: 45
        },
        {
            title: t('proj13.title'),
            description: t('proj13.desc'),
            image: 'https://img.freepik.com/free-vector/banking-systems-icons-isometric-composition_1284-14863.jpg',
            category: 'desktop',
            technologies: ['C', 'OOP', 'File I/O'],
            github: 'https://github.com/alhasangamal/Bank-System-Project',
            demo: '#',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj14.title'),
            description: t('proj14.desc'),
            image: 'https://user-images.githubusercontent.com/65100226/185155134-2e95e942-5ef3-47fc-80f5-77a75b39f6bc.png',
            category: 'deep-learning',
            technologies: ['Python', 'Tensorflow / Kears', 'Numpy & Matplotlib', 'U-Net, GAN'],
            github: 'https://github.com/alhasangamal/Image_Colorization_with_U_Net_and_GAN',
            demo: '#',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj15.title'),
            description: t('proj15.desc'),
            image: 'https://www.lytx.com/getmedia/39fe99e2-8ee8-40bc-9df4-e7ebbadfd6c7/1023-400-047-Blog-2023MVAIDisclaimerUpdates-image1-desktop-D1.jpg',
            category: 'deep-learning',
            technologies: ['Python', 'TensorFlow / Keras', 'OpenCV', 'NumPy & Pandas'],
            github: 'https://github.com/alhasangamal/State-Farm-Distracted-Driver-Detection',
            demo: '#',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj9.title'),
            description: t('proj9.desc'),
            image: './Screenshot 2025-05-25 145211.png',
            category: 'visualization',
            technologies: ['Power BI', 'DAX', 'Data Viz'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1748170522260x954977498105262100',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj16.title'),
            description: t('proj16.desc'),
            image: './1760700861968.jpg',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://app.powerbi.com/view?r=eyJrIjoiMDM0MzJmYWItMjEwZS00YmVhLTk3MGMtMTUzZWM1MmQ2ODczIiwidCI6ImUxNjhmYTA0LTVkNGUtNDI4MS1iZGM0LTBjYzM0NjQ0NDVlYSIsImMiOjl9',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj22.title'),
            description: t('proj22.desc'),
            image: './final.jpg',
            category: 'scraping',
            technologies: ['Python', 'Selenium', 'SQL Server', 'Power BI'],
            github: '#',
            demo: 'https://app.powerbi.com/view?r=eyJrIjoiMWNmMGFlMTktN2Q3OS00NjJiLWFkMmUtYTI0NzljOTJmODUwIiwidCI6IjY3MDRjMDE3LTk4ZGEtNDJjOC04YmU4LTQ0ZDIyYjljM2Q0NSIsImMiOjh9',
            stars: 55,
            forks: 20,
            details: {
                problem: t('proj22.prob'),
                solution: t('proj22.sol'),
                impact: t('proj22.impact')
            }
        },
        {
            title: t('proj23.title'),
            description: t('proj23.desc'),
            image: './image copy.png',
            category: 'desktop',
            technologies: ['Python', 'Tkinter', 'SQL Server', 'bcrypt'],
            github: '#',
            demo: '#',
            stars: 55,
            forks: 20,
            details: {
                problem: t('proj23.prob'),
                solution: t('proj23.sol'),
                impact: t('proj23.impact')
            }
        },
        {
            title: t('proj17.title'),
            description: t('proj17.desc'),
            image: './Screenshot 2025-02-03 234949.png',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738612266438x964976572178589200',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj18.title'),
            description: t('proj18.desc'),
            image: './Screenshot 2025-05-18 213802.png',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1747588166626x471930264802895360',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj19.title'),
            description: t('proj19.desc'),
            image: './Screenshot 2025-02-04 164350.png',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738673047688x688733519402589400',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj20.title'),
            description: t('proj20.desc'),
            image: './Screenshot 2025-02-06 202507.png',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1738859144954x370608142424879500',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj21.title'),
            description: t('proj21.desc'),
            image: './Screenshot 2024-12-27 221007.png',
            category: 'analytics',
            technologies: ['Power BI', 'DAX', 'Data Visualization'],
            github: '#',
            demo: 'https://www.novypro.com/profile_about/alhasan-gamalmahmoud?Popup=memberProject&Data=1735322914815x209004651297971300',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj10.title'),
            description: t('proj10.desc'),
            image: './Screenshot 2025-12-25 202938.png',
            category: 'automation',
            technologies: ['n8n', 'Gemini AI', 'Telegram API'],
            github: '#',
            demo: 'https://drive.google.com/uc?export=download&id=16zcOJWpbOQv0wXmVOadhyNLjvXrpuFlC',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj11.title'),
            description: t('proj11.desc'),
            image: './image.png',
            category: 'automation',
            technologies: ['n8n', 'Weather API', 'Telegram API'],
            github: '#',
            demo: 'https://drive.google.com/uc?export=download&id=12s4XvCJAF5OhGlBW6b64Zd-K7TV_ogvG',
            stars: 55,
            forks: 20
        },
        {
            title: t('proj12.title'),
            description: t('proj12.desc'),
            image: './Screenshot 2025-12-25 213505.png',
            category: 'automation',
            technologies: ['n8n', 'Gemini AI', 'JavaScript'],
            github: '#',
            demo: 'https://drive.google.com/uc?export=download&id=1AkJNPRCx7oDnsmieXVyHnRckC1B2NtNy'
        }
    ], [t]);

    const filters = [
        { id: 'all', label: t('projects.all') },
        { id: 'machine-learning', label: t('projects.machineLearning') },
        { id: 'deep-learning', label: t('projects.deepLearning') },
        { id: 'visualization', label: t('projects.visualization') },
        { id: 'analytics', label: t('projects.analytics') },
        { id: 'desktop', label: t('projects.desktop') },
        { id: 'automation', label: t('projects.Automation') },
        { id: 'scraping', label: t('projects.scraping') },
        { id: 'web', label: t('projects.web') }
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    return (
        <section id="projects" className="py-20 bg-transparent transition-colors duration-500">
            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4 tracking-tight">
                        {t('projects.title')}
                    </h2>
                    <p className="text-lg text-secondary-500 dark:text-secondary-400 max-w-3xl mx-auto">
                        {t('projects.subtitle')}
                    </p>
                </div>

                {/* Filter Buttons - Data Nodes Styled */}
                <div className="flex flex-wrap justify-center gap-4 mb-16" role="tablist" aria-label="Project Filters">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            role="tab"
                            aria-selected={activeFilter === filter.id}
                            className={`px-6 py-2.5 rounded-xl font-black uppercase tracking-[0.1em] transition-all duration-300 text-xs focus:ring-4 focus:ring-primary-500/20 focus:outline-none ${activeFilter === filter.id
                                ? 'bg-primary-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] scale-105'
                                : 'glass-card bg-white/5 text-secondary-500 dark:text-secondary-400 hover:bg-white/10'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid - Neural Point System */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filteredProjects.map((project, index) => (
                        <article
                            key={index}
                            className="group relative glass-card glass-card-hover rounded-[2.5rem] overflow-hidden border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-2xl transition-all duration-500 cursor-pointer animate-in zoom-in-95 duration-500"
                            style={{ animationDelay: `${index * 50}ms` }}
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="relative overflow-hidden h-52 bg-secondary-900/10">
                                {/* Scanning Effect Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-primary-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover brightness-110 contrast-105 transition-all duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-secondary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-md z-20">
                                    <div className="bg-white text-secondary-900 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-3 transform translate-y-8 group-hover:translate-y-0 transition-transform shadow-2xl">
                                        <Plus size={18} className="text-primary-600" />
                                        {t('projects.viewCaseStudy')}
                                    </div>
                                </div>

                                {/* Corner Tag */}
                                <div className="absolute top-4 right-4 z-30">
                                    <span className="glass-card bg-black/60 text-white border-white/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.1em]">
                                        {t(('projects.' + project.category) as any)}
                                    </span>
                                </div>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <h3 className="text-lg font-black text-secondary-900 dark:text-white leading-tight tracking-tighter uppercase group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-secondary-500 dark:text-secondary-400 text-xs font-medium leading-relaxed line-clamp-3">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Technologies - Styled as Data Keys */}
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.slice(0, 3).map((tech, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <span className="px-3 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-lg border border-primary-500/20">
                                                {tech}
                                            </span>
                                        </div>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <span className="px-3 py-1 bg-secondary-100 dark:bg-white/5 text-secondary-500 text-[10px] font-black rounded-lg">
                                            +{project.technologies.length - 3}
                                        </span>
                                    )}
                                </div>

                                {/* Links Row */}
                                <div className="flex items-center justify-end text-[11px] text-secondary-400 border-t border-secondary-100 dark:border-white/5 pt-6">
                                    <div className="flex items-center gap-4">
                                        {project.github !== '#' && (
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors text-secondary-500 hover:text-primary-500">
                                                <Github size={18} />
                                            </a>
                                        )}
                                        {project.demo !== '#' && (
                                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors text-secondary-500 hover:text-primary-500">
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

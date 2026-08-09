import { createContext, useContext, useState, ReactNode, useCallback, useMemo, useEffect, FC } from 'react';
import logger from '../utils/logger';
import enTranslations from '../locales/en.json';
import arTranslations from '../locales/ar.json';

// ========== CONSTANTS AND TYPES ==========
export const LANGUAGES = {
    EN: 'en',
    AR: 'ar'
} as const;

export type Language = typeof LANGUAGES[keyof typeof LANGUAGES];

// ========== TRANSLATION KEYS INTERFACE ==========
export interface TranslationKeys {
    // Header
    'nav.about': string;
    'nav.experience': string;
    'nav.projects': string;
    'nav.skills': string;
    'nav.booking': string;
    'nav.contact': string;

    // Hero
    'hero.greeting': string;
    'hero.name': string;
    'hero.title': string;
    'hero.description': string;
    'hero.downloadCV': string;
    'hero.viewProjects': string;

    // About
    'about.title': string;
    'about.subtitle': string;
    'about.journey': string;
    'about.description1': string;
    'about.description2': string;
    'about.description3': string;
    'about.skill1': string;
    'about.skill2': string;
    'about.skill3': string;
    'about.skill4': string;
    'about.projectsCompleted': string;
    'about.clientsServed': string;
    'about.yearsExperience': string;
    'about.modelsDeployed': string;
    'about.slides.ecofin.title': string;
    'about.slides.ecofin.description': string;
    'about.slides.woman.title': string;
    'about.slides.woman.description': string;
    'about.slides.woman2.title': string;
    'about.slides.woman2.description': string;
    'about.slides.statistics.title': string;
    'about.slides.statistics.description': string;
    'about.slides.powerbi1.title': string;
    'about.slides.powerbi1.description': string;
    'about.slides.aijunior.title': string;
    'about.slides.aijunior.description': string;

    // Experience
    'experience.title': string;
    'experience.subtitle': string;
    'experience.achievements': string;
    'exp0.title': string; 'exp0.company': string; 'exp0.location': string; 'exp0.description': string;
    'exp0.ach1': string; 'exp0.ach2': string;
    'exp1.title': string; 'exp1.company': string; 'exp1.location': string; 'exp1.description': string;
    'exp1.ach1': string; 'exp1.ach2': string; 'exp1.ach3': string; 'exp1.ach4': string;
    'exp2.title': string; 'exp2.company': string; 'exp2.location': string; 'exp2.description': string;
    'exp2.ach1': string; 'exp2.ach2': string; 'exp2.ach3': string; 'exp2.ach4': string; 'exp2.ach5': string;
    'exp3.title': string; 'exp3.company': string; 'exp3.location': string; 'exp3.description': string;
    'exp3.ach1': string; 'exp3.ach2': string; 'exp3.ach3': string;
    'exp4.title': string; 'exp4.company': string; 'exp4.location': string; 'exp4.description': string;
    'exp4.ach1': string; 'exp4.ach2': string; 'exp4.ach3': string; 'exp4.ach4': string;
    'experience.tabCorporate': string;
    'experience.tabTraining': string;
    'train1.title': string; 'train1.company': string; 'train1.location': string; 'train1.description': string;
    'train1.ach1': string; 'train1.ach2': string; 'train1.ach3': string; 'train1.ach4': string;
    'train2.title': string; 'train2.company': string; 'train2.location': string; 'train2.description': string;
    'train2.ach1': string; 'train2.ach2': string; 'train2.ach3': string;
    'train3.title': string; 'train3.company': string; 'train3.location': string; 'train3.description': string;
    'train3.ach1': string; 'train3.ach2': string; 'train3.ach3': string;
    'train4.title': string; 'train4.company': string; 'train4.location': string; 'train4.description': string;
    'train4.ach1': string; 'train4.ach2': string; 'train4.ach3': string;
    'train5.title': string; 'train5.company': string; 'train5.location': string; 'train5.description': string;
    'train5.ach1': string; 'train5.ach2': string; 'train5.ach3': string;
    'train6.title': string; 'train6.company': string; 'train6.location': string; 'train6.description': string;
    'train6.ach1': string; 'train6.ach2': string; 'train6.ach3': string;

    // Projects
    'projects.title': string;
    'projects.subtitle': string;
    'projects.all': string;
    'projects.machine-learning': string;
    'projects.deep-learning': string;
    'projects.machineLearning': string;
    'projects.deepLearning': string;
    'projects.nlp': string;
    'projects.visualization': string;
    'projects.analytics': string;
    'projects.desktop': string;
    'projects.Automation': string;
    'projects.scraping': string;
    'projects.web': string;
    'projects.viewCaseStudy': string;
    'projects.neuralEngine': string;
    'projects.defaultProblem': string;
    'projects.defaultSolution': string;
    'projects.github': string;
    'projects.demo': string;
    'projects.overview': string;
    'projects.techStack': string;
    'projects.theProblem': string;
    'projects.ourSolution': string;
    // Project Titles/Descs (Index based)
    'proj1.title': string; 'proj1.desc': string; 'proj1.prob': string; 'proj1.sol': string; 'proj1.impact': string;
    'proj2.title': string; 'proj2.desc': string; 'proj2.prob': string; 'proj2.sol': string; 'proj2.impact': string;
    'proj3.title': string; 'proj3.desc': string; 'proj3.prob': string; 'proj3.sol': string; 'proj3.impact': string;
    'proj4.title': string; 'proj4.desc': string; 'proj4.prob': string; 'proj4.sol': string; 'proj4.impact': string;
    'proj5.title': string; 'proj5.desc': string;
    'proj6.title': string; 'proj6.desc': string;
    'proj7.title': string; 'proj7.desc': string;
    'proj8.title': string; 'proj8.desc': string;
    'proj9.title': string; 'proj9.desc': string;
    'proj10.title': string; 'proj10.desc': string;
    'proj11.title': string; 'proj11.desc': string;
    'proj12.title': string; 'proj12.desc': string;
    'proj13.title': string; 'proj13.desc': string;
    'proj14.title': string; 'proj14.desc': string;
    'proj15.title': string; 'proj15.desc': string;
    'proj16.title': string; 'proj16.desc': string;
    'proj17.title': string; 'proj17.desc': string;
    'proj18.title': string; 'proj18.desc': string;
    'proj19.title': string; 'proj19.desc': string;
    'proj20.title': string; 'proj20.desc': string;
    'proj21.title': string; 'proj21.desc': string;
    'proj22.title': string; 'proj22.desc': string; 'proj22.prob': string; 'proj22.sol': string; 'proj22.impact': string;
    'proj23.title': string; 'proj23.desc': string; 'proj23.prob': string; 'proj23.sol': string; 'proj23.impact': string;
    'proj24.title': string; 'proj24.desc': string;

    // AI Insights
    'insights.title': string;
    'insights.subtitle': string;
    'insights.readAnalysis': string;
    'insights.dailyLearnings': string;
    // Insight Titles/Excerpts
    'ins1.title': string; 'ins1.excerpt': string;
    'ins2.title': string; 'ins2.excerpt': string;
    'ins3.title': string; 'ins3.excerpt': string;
    'ins4.title': string; 'ins4.excerpt': string;
    'ins5.title': string; 'ins5.excerpt': string;
    'ins6.title': string; 'ins6.excerpt': string;
    'ins7.title': string; 'ins7.excerpt': string;
    'ins8.title': string; 'ins8.excerpt': string;
    'ins9.title': string; 'ins9.excerpt': string;
    'ins10.title': string; 'ins10.excerpt': string;
    'ins11.title': string; 'ins11.excerpt': string;
    'ins12.title': string; 'ins12.excerpt': string;
    'ins13.title': string; 'ins13.excerpt': string;
    'ins14.title': string; 'ins14.excerpt': string;


    // Skills
    'skills.title': string;
    'skills.subtitle': string;
    'skills.programming': string;
    'skills.machineLearning': string;
    'skills.visualization': string;
    'skills.databases': string;
    'skills.cloud': string;
    'skills.tools': string;
    'skills.certifications': string;
    'skills.radarTag': string;
    'skills.radarTitle': string;
    'skills.radarDesc': string;
    // Certs
    'cert1.name': string; 'cert1.issuer': string;
    'cert2.name': string; 'cert2.issuer': string;
    'cert3.name': string; 'cert3.issuer': string;
    'cert4.name': string; 'cert4.issuer': string;

    // Contact
    'contact.title': string;
    'contact.subtitle': string;
    'contact.connect': string;
    'contact.description': string;
    'contact.email': string;
    'contact.phone': string;
    'contact.location': string;
    'contact.followMe': string;
    'contact.name': string;
    'contact.subject': string;
    'contact.message': string;
    'contact.sendMessage': string;
    'contact.namePlaceholder': string;
    'contact.emailPlaceholder': string;
    'contact.subjectPlaceholder': string;
    'contact.messagePlaceholder': string;

    // Footer
    'footer.description': string;
    'footer.quickLinks': string;
    'footer.services': string;
    'footer.service1': string;
    'footer.service2': string;
    'footer.service3': string;
    'footer.service4': string;
    'footer.service5': string;
    'footer.madeWith': string;
    'footer.rights': string;
    'footer.tagline': string;
    'footer.systemVersion': string;
    // Chat
    'chat.online': string;
    'chat.typing': string;
    'chat.placeholder': string;
    // Booking
    'booking.title': string;
    'booking.subtitle': string;
    'booking.selectDay': string;
    'booking.selectTime': string;
    'booking.topic': string;
    'booking.topicPlaceholder': string;
    'booking.email': string;
    'booking.emailPlaceholder': string;
    'booking.submit': string;
    'booking.submitting': string;
    'booking.successTitle': string;
    'booking.successMessage': string;
    'booking.meetingLink': string;
    'booking.joinMeeting': string;
    'booking.step1': string;
    'booking.step2': string;
    'booking.step3': string;
    'booking.nextStep': string;
    'booking.noSlots': string;
    'booking.virtualConsultation': string;
    'booking.provideDetails': string;
    'booking.topicDescription': string;
    'booking.emailInputPlaceholder': string;
    'common.back': string;
}

// ========== CONTEXT INTERFACES ==========
interface LanguageContextValue {
    language: Language;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
    t: (key: keyof TranslationKeys) => string;
    direction: 'ltr' | 'rtl';
    isRTL: boolean;
}

interface LanguageProviderProps {
    children: ReactNode;
    defaultLanguage?: Language;
    persistLanguage?: boolean;
}

// ========== STORAGE CONSTANTS ==========
const STORAGE_KEYS = {
    PREFERRED_LANGUAGE: 'preferred-language'
} as const;

// ========== TRANSLATION DATA ==========
const TRANSLATIONS: Record<Language, TranslationKeys> = {
    en: enTranslations as unknown as TranslationKeys,
    ar: arTranslations as unknown as TranslationKeys,
};

// ========== UTILITY FUNCTIONS ==========
const getStoredLanguage = (): Language | null => {
    if (typeof window === 'undefined') return null;

    try {
        const stored = localStorage.getItem(STORAGE_KEYS.PREFERRED_LANGUAGE);
        return stored as Language || null;
    } catch {
        return null;
    }
};

const setStoredLanguage = (language: Language): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(STORAGE_KEYS.PREFERRED_LANGUAGE, language);
    } catch (error) {
        logger.warn('Failed to store language preference:', error);
    }
};

const getBrowserLanguage = (): Language => {
    if (typeof window === 'undefined') return LANGUAGES.EN;

    const browserLang = navigator.language.split('-')[0];
    return browserLang === 'ar' ? LANGUAGES.AR : LANGUAGES.EN;
};

// ========== CONTEXT CREATION ==========
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

// ========== MAIN PROVIDER COMPONENT ==========
export const LanguageProvider: FC<LanguageProviderProps> = ({
    children,
    defaultLanguage = LANGUAGES.EN,
    persistLanguage = true
}) => {
    const [language, setLanguage] = useState<Language>(() => {
        // Priority: stored -> default -> browser
        return getStoredLanguage() || defaultLanguage || getBrowserLanguage();
    });

    // Persist language changes
    useEffect(() => {
        if (persistLanguage) {
            setStoredLanguage(language);
        }
    }, [language, persistLanguage]);

    const direction = language === LANGUAGES.AR ? 'rtl' : 'ltr';
    const isRTL = language === LANGUAGES.AR;

    const toggleLanguage = useCallback(() => {
        setLanguage(prev => prev === LANGUAGES.EN ? LANGUAGES.AR : LANGUAGES.EN);
    }, []);

    const t = useCallback((key: keyof TranslationKeys): string => {
        return TRANSLATIONS[language]?.[key] || TRANSLATIONS[LANGUAGES.EN][key] || key;
    }, [language]);

    const handleSetLanguage = useCallback((lang: Language) => {
        setLanguage(lang);
    }, []);

    const contextValue = useMemo((): LanguageContextValue => ({
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage,
        t,
        direction,
        isRTL,
    }), [language, handleSetLanguage, toggleLanguage, t, direction, isRTL]);

    return (
        <LanguageContext.Provider value={contextValue}>
            <div
                className={`language-wrapper ${direction}`}
                dir={direction}
                lang={language}
                data-language={language}
            >
                {children}
            </div>
        </LanguageContext.Provider>
    );
};

// ========== CUSTOM HOOKS ==========
export const useLanguage = (): LanguageContextValue => {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }

    return context;
};

/**
 * Hook for language-specific styling
 */
export const useLanguageStyles = () => {
    const { isRTL, direction, language } = useLanguage();

    return useMemo(() => ({
        language,
        isRTL,
        direction,
        textAlign: isRTL ? 'right' : 'left' as const,
        fontFamily: isRTL
            ? "'IBM Plex Sans Arabic', 'Segoe UI', 'Tahoma', sans-serif"
            : "'Inter', 'Segoe UI', 'Arial', sans-serif",
        flexDirection: isRTL ? 'row-reverse' : 'row' as const,
        marginKey: isRTL ? 'marginRight' : 'marginLeft' as const,
        paddingKey: isRTL ? 'paddingRight' : 'paddingLeft' as const,
        borderKey: isRTL ? 'borderRight' : 'borderLeft' as const,
    }), [isRTL, direction, language]);
};

/**
 * Hook for getting current language with fallback
 */
export const useCurrentLanguage = (): Language => {
    const { language } = useLanguage();
    return language;
};

/**
 * Hook for conditional rendering based on language
 */
export const useLanguageSwitch = <T,>(enValue: T, arValue: T): T => {
    const { language } = useLanguage();
    return language === LANGUAGES.EN ? enValue : arValue;
};

/**
 * Utility function for standalone translation (outside React components)
 */
export const getTranslation = (key: keyof TranslationKeys, lang: Language = LANGUAGES.EN): string => {
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS[LANGUAGES.EN][key] || key;
};

/**
 * Type-safe translation key checker (for development)
 */
export const validateTranslationKeys = (keys: (keyof TranslationKeys)[]): boolean => {
    return keys.every(key => key in TRANSLATIONS.en);
};

// ========== EXPORT CONSTANTS ==========
export { TRANSLATIONS };
export type { LanguageContextValue };
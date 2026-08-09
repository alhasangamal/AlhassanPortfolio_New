import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LanguageToggle = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <Globe size={16} className="text-gray-600" />
            <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-all duration-200 ${language === 'en'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                        }`}
                >
                    EN
                </button>
                <button
                    onClick={() => setLanguage('ar')}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-all duration-200 ${language === 'ar'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                        }`}
                >
                    عربي
                </button>
            </div>
        </div>
    );
};

export default LanguageToggle;
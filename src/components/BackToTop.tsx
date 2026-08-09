import { useState, useEffect, FC } from 'react';
import { ChevronUp } from 'lucide-react';

const BackToTop: FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-24 right-6 p-3 rounded-full bg-primary-600/90 text-white shadow-lg backdrop-blur-sm transition-all duration-300 z-40 hover:bg-primary-700 hover:scale-110 active:scale-95 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
                }`}
            aria-label="Back to Top"
        >
            <ChevronUp size={24} />
        </button>
    );
};

export default BackToTop;

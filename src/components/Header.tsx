import { useState, useCallback, useMemo, useRef, useEffect, ElementType, FC } from 'react';
import { Menu, X, User, Briefcase, Code, Mail, FileText, Moon, Sun, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import LanguageToggle from './LanguageToggle';
import Logo from './Logo';

// ========== TYPES AND INTERFACES ==========
interface NavItem {
    name: string;
    href: string;
    icon: ElementType;
}

interface HeaderProps {
    // يمكن إضافة props إضافية هنا في المستقبل
}



const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Toggle Theme"
        >
            {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-primary-600" />}
        </button>
    );
};

// ========== MAIN COMPONENT ==========
const Header: FC<HeaderProps> = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { t, isRTL } = useLanguage();
    const headerRef = useRef<HTMLElement>(null);

    // Close mobile menu on outside click
    useEffect(() => {
        if (!isMenuOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMenuOpen]);

    // ========== MEMOIZED VALUES ==========
    const navItems = useMemo((): NavItem[] => [
        { name: t('nav.about'), href: '#about', icon: User },
        { name: t('nav.experience'), href: '#experience', icon: Briefcase },
        { name: t('nav.projects'), href: '#projects', icon: Code },
        { name: t('nav.skills'), href: '#skills', icon: FileText },
        { name: t('nav.booking'), href: '#booking', icon: Calendar },
        { name: t('nav.contact'), href: '#contact', icon: Mail },
    ], [t]);

    const spacingClass = useMemo(() =>
        isRTL ? 'mr-4' : 'ml-4', [isRTL]
    );

    // ========== EVENT HANDLERS ==========
    const handleMenuToggle = useCallback(() => {
        setIsMenuOpen(prev => !prev);
    }, []);

    const handleNavItemClick = useCallback(() => {
        setIsMenuOpen(false);
    }, []);

    const handleLogoClick = useCallback(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // ========== RENDER FUNCTIONS ==========
    const renderLogo = useCallback(() => (
        <div className="flex items-center">
            <button
                onClick={handleLogoClick}
                className="group relative flex items-center justify-center cursor-pointer transition-all active:scale-95"
                aria-label="Scroll to top"
            >
                <Logo size={56} className="md:w-16 md:h-16 w-12 h-12" />
            </button>
            <span className={`${spacingClass} text-xl md:text-2xl font-extrabold hidden sm:block tracking-tight uppercase hover:opacity-80 transition-opacity duration-300 cursor-default select-none`}>
                <span className="text-gradient">{t('hero.name')}</span>
            </span>
        </div>
    ), [spacingClass, t, handleLogoClick]);

    const renderDesktopNav = useCallback(() => (
        <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">

            <nav className="flex space-x-8 rtl:space-x-reverse">
                {navItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <a
                            key={item.href}
                            href={item.href}
                            aria-label={item.name}
                            className="flex items-center space-x-2 rtl:space-x-reverse text-secondary-500 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white transition-all duration-200 group relative"
                            onClick={handleNavItemClick}
                        >
                            <IconComponent
                                size={16}
                                className="opacity-70 group-hover:opacity-100 transition-opacity"
                            />
                            <span className="text-sm font-bold tracking-wide uppercase">
                                {item.name}
                            </span>
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-600 dark:bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    );
                })}
            </nav>
            <div className="flex items-center space-x-4 rtl:space-x-reverse border-l border-secondary-200 dark:border-secondary-800 pl-4">
                <ThemeToggle />
                <LanguageToggle />
            </div>
        </div>
    ), [navItems, handleNavItemClick]);

    const renderMobileMenuButton = useCallback(() => (
        <button
            className="md:hidden p-3 rounded-lg text-secondary-900 dark:text-white hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
            onClick={handleMenuToggle}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
        >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
    ), [isMenuOpen, handleMenuToggle]);

    const renderMobileNav = useCallback(() => (
        isMenuOpen && (
            <div className="md:hidden py-4 border-t border-secondary-200 dark:border-secondary-800 animate-fade-in bg-white/95 dark:bg-dark-bg/95 backdrop-blur-xl absolute left-0 right-0 top-full px-4 border-b shadow-2xl">
                <div className="flex flex-col space-y-2">
                    <nav className="flex flex-col space-y-1">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center space-x-3 rtl:space-x-reverse text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-secondary-50 dark:hover:bg-secondary-800/50 transition-all duration-200 py-3 px-4 rounded-lg text-sm font-bold uppercase tracking-wide"
                                    onClick={handleNavItemClick}
                                >
                                    <IconComponent size={18} />
                                    <span>{item.name}</span>
                                </a>
                            );
                        })}
                    </nav>
                    <div className="pt-4 border-t border-secondary-200 dark:border-secondary-800 flex justify-between items-center px-4">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        )
    ), [isMenuOpen, navItems, handleNavItemClick]);

    // ========== MAIN RENDER ==========
    return (
        <header ref={headerRef} className="fixed top-0 left-0 right-0 glass-panel z-50 transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-3">
                    {renderLogo()}
                    {renderDesktopNav()}
                    {renderMobileMenuButton()}
                </div>
                {renderMobileNav()}
            </div>
        </header>
    );
};

export default Header;
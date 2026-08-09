import { lazy, Suspense, useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Lazy load components
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const ChatBot = lazy(() => import('./components/ChatBot'));
const BackToTop = lazy(() => import('./components/BackToTop'));
const AIBackground = lazy(() => import('./components/AIBackground'));
const ScrollProgress = lazy(() => import('./components/ScrollProgress'));
const AIInsights = lazy(() => import('./components/AIInsights'));
const Booking = lazy(() => import('./components/Booking'));
const AdminLogin = lazy(() => import('./components/AdminLogin'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

function AppContent() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  const { language, t } = useLanguage();
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [isLoading, setIsLoading] = useState(true);
  const [, forceUpdate] = useState({});

  useEffect(() => {
    // Smart loading: wait for minimum 1.5s AND document readiness
    const minTime = new Promise(resolve => setTimeout(resolve, 1500));
    const ready = new Promise(resolve => {
      if (document.readyState === 'complete') resolve(true);
      else window.addEventListener('load', () => resolve(true), { once: true });
    });
    Promise.all([minTime, ready]).then(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      forceUpdate({}); // Force component re-render
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    // Dynamic SEO & Document attributes
    document.title = `${t('hero.name')} | ${t('hero.title')}`;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    const updateMeta = (name: string, content: string, isProperty = false) => {
      let element = document.querySelector(isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) element.setAttribute('property', name);
        else element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', t('hero.description'));
    updateMeta('og:title', `${t('hero.name')} | ${t('hero.title')}`, true);
    updateMeta('og:description', t('hero.description'), true);
    updateMeta('twitter:title', `${t('hero.name')} | ${t('hero.title')}`);
    updateMeta('twitter:description', t('hero.description'));

    // Centralized Navigation & Smooth Scroll Handler
    const handleNavigation = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');

      if (link && link.hash && link.origin === window.location.origin) {
        e.preventDefault();
        const id = link.hash.slice(1);
        const element = document.getElementById(id);

        if (element) {
          window.history.pushState(null, '', `#${id}`);
          element.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
          });
        }
      }
    };

    // 🛡️ JSON-LD Structured Data for SEO
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Alhassan Gamal",
      "jobTitle": t('hero.title'),
      "description": t('hero.description'),
      "url": window.location.origin,
      "sameAs": [
        "https://www.linkedin.com/in/alhasan-gamal-480473173/",
        "https://github.com/Al-Hassan-Gamal"
      ]
    };

    let script = document.getElementById('json-ld') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = 'json-ld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaData);

    document.addEventListener('click', handleNavigation);
    return () => {
      document.removeEventListener('click', handleNavigation);
    };
  }, [language, t]);

  // Simple Router
  if (currentHash === '#admin') {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900"><div className="text-lg">Loading...</div></div>}>
        <AdminLogin />
      </Suspense>
    );
  }

  if (currentHash === '#admin-dashboard') {
    // Check authentication
    const isAuthenticated = sessionStorage.getItem('admin_auth') === 'true';

    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      setTimeout(() => {
        window.location.hash = '#admin';
      }, 0);
      return <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900"><div className="text-lg">Redirecting...</div></div>;
    }

    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-900 text-white"><div className="text-lg">Loading Dashboard...</div></div>}>
        <AdminDashboard />
      </Suspense>
    );
  }

  return (
    <div className={`min-h-screen bg-[#f8fafc] dark:bg-dark-bg text-slate-950 dark:text-slate-50 transition-colors duration-300 font-inter ${language === 'ar' ? 'rtl' : 'ltr'}`}>
      {isLoading && <LoadingScreen />}
      <Suspense fallback={null}>
        <ScrollProgress />
      </Suspense>
      <div className="bg-mesh-gradient" />
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<div className="h-20 flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div></div>}>
          <About />
          <Experience />
          <Skills />
          <Projects />
          <AIInsights />
          <Booking />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <ChatBot />
        <BackToTop />
        <AIBackground />
      </Suspense>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
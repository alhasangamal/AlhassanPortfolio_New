import { lazy, Suspense, useEffect } from 'react';
import { LangProvider } from './i18n';
import Nav from './components/Nav';
import DiveHero from './components/DiveHero';
import Overview from './components/Overview';
import About from './components/About';
import Experience from './components/Experience';
import Work from './components/Work';
import Teaching from './components/Teaching';
import Toolkit from './components/Toolkit';
import Notes from './components/Notes';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import BackToTop from './components/BackToTop';
import { ScrollProgress } from './components/motion';

const Assistant = lazy(() => import('./components/Assistant'));

/** Fade sections in as they enter the viewport. Content stays visible if JS or IntersectionObserver is missing. */
function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('js-reveal');
    const show = (el: Element) => {
      el.classList.add('is-in');
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) show(e.target);
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    );
    const scan = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    // Safety net: anything whose top has entered (or passed) the viewport is shown, even if the
    // observer missed it (fast jumps via the nav, tall elements, throttled background tabs).
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const limit = window.innerHeight;
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        if (el.getBoundingClientRect().top < limit) show(el);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const timer = window.setInterval(sweep, 1200);
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearInterval(timer);
      if (raf) cancelAnimationFrame(raf);
      root.classList.remove('js-reveal');
    };
  }, []);
}

export default function App() {
  useReveal();
  return (
    <LangProvider>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <DiveHero />
        <Overview />
        <Marquee />
        <About />
        <Experience />
        <Work />
        <Teaching />
        <Toolkit />
        <Notes />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Suspense fallback={null}>
        <Assistant />
      </Suspense>
    </LangProvider>
  );
}

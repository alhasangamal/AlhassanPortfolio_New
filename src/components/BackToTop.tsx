import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLang } from '../i18n';

const R = 21;
const C = 2 * Math.PI * R;

/**
 * Floating "back to top" button. It appears once the visitor has scrolled past the intro and sits
 * above the assistant launcher; the ring around it fills as the page is read.
 */
export default function BackToTop() {
  const { lang } = useLang();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY > window.innerHeight * 0.9);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.getElementById('top')?.focus({ preventScroll: true });
  };

  const label = lang === 'ar' ? 'العودة إلى أعلى الصفحة' : 'Back to top';

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`group fixed bottom-4 start-4 z-40 grid h-11 w-11 sm:start-auto sm:h-12 sm:w-12 place-items-center rounded-full bg-white text-[rgb(29_78_216)] shadow-[0_12px_30px_-10px_rgba(29,78,216,0.55)] ring-1 ring-[rgb(29_78_216/0.12)] transition-[opacity,translate,background-color,color] duration-300 hover:bg-[rgb(29_78_216)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(29_78_216)] sm:bottom-[5.25rem] sm:end-5 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg viewBox="0 0 48 48" className="pointer-events-none absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2.5" />
        <circle
          cx="24"
          cy="24"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <ArrowUp size={19} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLang, type UIKey } from '../i18n';
import { LogoMark } from './Logo';
import { useTheme } from '../theme';

const links: { id: string; key: UIKey }[] = [
  { id: 'about', key: 'nav.about' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'work', key: 'nav.work' },
  { id: 'teaching', key: 'nav.teaching' },
  { id: 'toolkit', key: 'nav.toolkit' },
  { id: 'notes', key: 'nav.notes' },
];

export default function Nav() {
  const { t, lang, setLang, pick } = useLang();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  // The intro hero has its own navigation tags, so the bar slides in only after it.
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = [...links.map((l) => l.id), 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const name = pick({ en: 'Alhassan Gamal', ar: 'الحسن جمال' });

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        {t('nav.skip')}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,transform,opacity] duration-500 ${
          scrolled ? 'border-b hairline bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
        } ${pastHero || open ? '' : 'pointer-events-none -translate-y-full opacity-0'}`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-2.5" aria-label={name}>
            <LogoMark size={34} className="rounded-[25%] shadow-[0_6px_16px_-6px_rgba(29,78,216,0.5)] transition-transform duration-300 group-hover:scale-105" />
            <span className="hidden text-sm font-extrabold uppercase tracking-[-0.01em] sm:inline">{name}</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-2.5">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`tag tag-sm ${active === l.id ? '!bg-[var(--mint)]' : ''}`}
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="rounded-full px-3 py-1.5 text-sm text-ink2 transition-colors hover:bg-paper2 hover:text-ink"
              lang={lang === 'en' ? 'ar' : 'en'}
            >
              {t('lang.switch')}
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
              className="grid h-9 w-9 place-items-center rounded-full text-ink2 transition-colors hover:bg-paper2 hover:text-ink"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a href="#contact" className="tag tag-sm ms-2 hidden !bg-[var(--mint)] sm:inline-flex">
              {t('nav.contact')}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t('nav.menu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-paper2 lg:hidden"
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t('nav.menu')} className="fixed inset-0 z-50 bg-paper lg:hidden">
          <div className="wrap flex h-16 items-center justify-between">
            <LogoMark size={34} />
            <button type="button" onClick={() => setOpen(false)} aria-label={t('nav.close')} className="grid h-9 w-9 place-items-center rounded-full hover:bg-paper2" autoFocus>
              <X size={20} />
            </button>
          </div>
          <nav className="wrap mt-6" aria-label="Mobile">
            <ol className="divide-y divide-rule border-y hairline">
              {[...links, { id: 'contact', key: 'nav.contact' as UIKey }].map((l, i) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="tag tag-sm">{String(i + 1).padStart(2, '0')}</span>
                    <span className="anton text-4xl">{t(l.key)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      )}
    </>
  );
}

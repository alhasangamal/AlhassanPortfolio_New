import { ArrowUp } from 'lucide-react';
import { useLang } from '../i18n';
import { LogoLockup } from './Logo';
import { contact, person } from '../data/profile';

/** Closes the page the way the hero opens it: a giant wordmark melting into the green. */
export default function Footer() {
  const { t, pick } = useLang();
  return (
    <footer className="on-dark relative mt-10 overflow-hidden rounded-t-[40px] bg-[var(--green-900)] pt-16">
      <div className="wrap flex flex-col gap-6 text-sm text-ink2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-4">
          <LogoLockup size={44} name={pick(person.name)} tagline={pick(person.role)} className="text-xl" />
          <p>
            © {new Date().getFullYear()} {pick(person.name)}. {t('footer.built')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="tag tag-sm">LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="tag tag-sm">GitHub</a>
          <a href="#top" className="tag tag-sm tag-ghost">
            {t('footer.top')} <ArrowUp size={14} />
          </a>
        </div>
      </div>
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="mt-10 block h-auto w-full" style={{ direction: 'ltr' }} aria-hidden>
        <defs>
          <linearGradient id="ftwm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
            <stop offset=".55" stopColor="#eef4ff" stopOpacity=".85" />
            <stop offset="1" stopColor="#d7e6de" stopOpacity=".08" />
          </linearGradient>
        </defs>
        <text
          x="10"
          y="236"
          textLength="1420"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#ftwm)"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 268, letterSpacing: -6 }}
        >
          ALHASSAN
        </text>
      </svg>
    </footer>
  );
}

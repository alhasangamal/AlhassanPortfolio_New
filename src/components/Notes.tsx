import { useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';
import { notes } from '../data/profile';
import Section from './Section';

const INITIAL = 6;

export default function Notes() {
  const { t, pick, lang } = useLang();
  const [all, setAll] = useState(false);
  const loc = lang === 'ar' ? 'ar-EG' : 'en-GB';
  const month = new Intl.DateTimeFormat(loc, { month: 'short' });
  const shown = all ? notes : notes.slice(0, INITIAL);

  return (
    <Section id="notes" num="06" kicker={t('notes.kicker')} title={t('notes.title')}>
      <ul className="grid gap-5 md:grid-cols-2">
        {shown.map((n, i) => {
          const d = new Date(n.date);
          return (
            <li
              key={n.url}
              className="hang motion-safe:animate-[row-in_.5s_cubic-bezier(.2,.7,.2,1)_both]"
              style={{ rotate: `${[-0.5, 0.4, 0.3, -0.4][i % 4]}deg`, animationDelay: `${(i % INITIAL) * 40}ms` } as CSSProperties}
            >
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="ticket ticket-sm group flex h-full gap-5">
                <time dateTime={n.date} className="w-16 shrink-0 border-e-[1.5px] border-dotted border-[#2a2a2a] pe-4 text-center">
                  <span className="anton block text-[2rem] text-[var(--green-800)]">{d.getFullYear().toString().slice(2)}</span>
                  <span className="block text-[11px] font-bold uppercase">{month.format(d)}</span>
                </time>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-extrabold leading-snug transition-colors group-hover:text-[var(--green-800)]">{pick(n.title)}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#1e2e52]">{pick(n.excerpt)}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden className="shrink-0 text-[#46587c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--green-800)] rtl:-scale-x-100" />
              </a>
            </li>
          );
        })}
      </ul>
      {notes.length > INITIAL && (
        <button type="button" onClick={() => setAll((v) => !v)} className="tag mt-10" aria-expanded={all}>
          {all ? t('notes.less') : `${t('notes.more')} (${notes.length})`}
        </button>
      )}
    </Section>
  );
}

import { useRef, useState, type CSSProperties } from 'react';
import { useLang } from '../i18n';
import { gallery, training } from '../data/profile';
import Section from './Section';

const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="flip-rtl">
    <path d={back ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
  </svg>
);

export default function Teaching() {
  const { t, pick, dir, lang } = useLang();
  const strip = useRef<HTMLUListElement>(null);

  const scroll = (forward: boolean) => {
    const el = strip.current;
    if (!el) return;
    const step = el.clientWidth * 0.8;
    // In RTL, scrolling "forward" moves toward negative scrollLeft.
    const sign = (forward ? 1 : -1) * (dir === 'rtl' ? -1 : 1);
    el.scrollBy({ left: sign * step, behavior: 'smooth' });
  };

  const L = (en: string, ar: string) => (lang === 'ar' ? ar : en);
  // Topics stay one click away so the cards scan as a set rather than a wall of text.
  const [openCards, setOpenCards] = useState<Set<string>>(new Set());
  const toggleCard = (id: string) =>
    setOpenCards((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <Section id="teaching" num="04" kicker={t('teach.kicker')} title={t('teach.title')} aside={<p>{t('teach.lead')}</p>}>
      {/* Each engagement is an ID badge on a lanyard */}
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {training.map((tr, i) => (
          <li key={tr.id} data-reveal style={{ '--d': `${(i % 3) * 110}ms` } as CSSProperties}>
            <div className="lanyard sway mx-auto max-w-[21rem]" style={{ animationDelay: `${-i * 0.7}s` }}>
              <div className="lanyard-sleeve">
                <article className="lanyard-card">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#46587c]">{L('Trainer card', 'بطاقة مدرّب')}</p>
                    <span className="text-[10px] font-bold">{tr.period.slice(-4)}</span>
                  </div>
                  <h3 className="mt-2 text-[1.35rem] font-extrabold leading-[1.05] tracking-tight">{pick(tr.org)}</h3>
                  <p className="mt-2 border-t border-[#222] pt-1.5 text-[11px] font-bold uppercase tracking-wide">{pick(tr.role)}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#1e2e52]">{pick(tr.summary)}</p>
                  <div className="mt-3">
                    <div className="dotrow !text-[10.5px]"><span>{L('Period', 'الفترة')}</span><span>{tr.period}</span></div>
                    <div className="dotrow !text-[10.5px]"><span>{L('Place', 'المكان')}</span><span>{pick(tr.location)}</span></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCard(tr.id)}
                    aria-expanded={openCards.has(tr.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-[rgb(29_78_216)] hover:underline"
                  >
                    {openCards.has(tr.id) ? L('Hide topics', 'إخفاء المحاور') : L(`What we covered (${tr.highlights.length})`, `محاور التدريب (${tr.highlights.length})`)}
                    <span aria-hidden className={`transition-transform ${openCards.has(tr.id) ? '-scale-y-100' : ''}`}>↓</span>
                  </button>
                  <ul className={`mt-2 space-y-1.5 ${openCards.has(tr.id) ? '' : 'hidden'}`}>
                    {tr.highlights.map((h, k) => (
                      <li key={k} className="flex gap-2 text-[12.5px] leading-snug text-[#1e2e52]">
                        <span aria-hidden className="font-bold text-[rgb(29_78_216)]">—</span>
                        <span>{pick(h)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Photos as pinned prints */}
      <div className="mt-24" data-reveal>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="hand text-2xl sm:text-3xl">
            {gallery.length} {t('teach.photos')}
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => scroll(false)} aria-label={t('teach.prev')} className="roundbtn">
              <Arrow back />
            </button>
            <button type="button" onClick={() => scroll(true)} aria-label={t('teach.next')} className="roundbtn solid">
              <Arrow />
            </button>
          </div>
        </div>
        <ul
          ref={strip}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-10 pt-4 sm:-mx-8 sm:px-8"
          tabIndex={0}
          aria-label={t('teach.kicker')}
        >
          {gallery.map((g, i) => (
            <li key={g.src} className="w-[78vw] shrink-0 snap-start sm:w-[22rem]">
              <figure
                className="group rounded-2xl bg-white p-3 pb-4 shadow-[0_18px_30px_rgba(29,78,216,0.18)] [&_img]:rounded-xl transition-transform duration-500 hover:z-10 hover:-translate-y-1 hover:rotate-0"
                style={{ rotate: `${[-1.6, 1.2, -0.8, 1.6, -1.2][i % 5]}deg` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#dfe4e1]">
                  <img
                    src={g.src}
                    alt={pick(g.caption)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex gap-3 text-[13px] font-medium leading-snug text-[#1e2e52]">
                  <span className="anton text-lg text-[var(--green-800)]">{String(i + 1).padStart(2, '0')}</span>
                  <span>{pick(g.caption)}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

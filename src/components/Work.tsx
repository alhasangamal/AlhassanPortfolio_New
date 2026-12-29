import { useMemo, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';
import { categories, contact, projects, type Category, type Project } from '../data/profile';
import Section from './Section';
import ProjectDialog from './ProjectDialog';
import ProjectLinks from './ProjectLinks';
import Metrics from './Metrics';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="flip-rtl">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Work() {
  const { t, pick, lang } = useLang();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);
  const PREVIEW = 6;

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const usedCats = useMemo(() => {
    const set = new Set(rest.map((p) => p.category));
    return (Object.keys(categories) as Category[]).filter((c) => set.has(c));
  }, [rest]);

  const matching = filter === 'all' ? rest : rest.filter((p) => p.category === filter);
  // Six cards first; the rest on request, so the section stays a scan rather than a scroll marathon.
  const shown = expanded ? matching : matching.slice(0, PREVIEW);

  const followCursor = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const L = (en: string, ar: string) => (lang === 'ar' ? ar : en);
  const key = (p: Project) => `// ${pick(p.title).toLowerCase()}`;

  return (
    <Section id="work" num="03" kicker={t('work.kicker')} title={t('work.title')}>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />

      <ol className="space-y-24 sm:space-y-32">
        {featured.map((p, i) => (
          <li key={p.id} className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8" data-reveal>
            {/* Laptop with the project on screen */}
            <button
              type="button"
              onClick={() => setSelected(p)}
              onMouseMove={followCursor}
              className={`group relative block cursor-none lg:col-span-8 ${i % 2 ? 'lg:order-2 lg:col-start-5' : ''}`}
              aria-label={`${t('work.case')}: ${pick(p.title)}`}
            >
              <span className="lp block transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:[transform:perspective(1600px)_rotateX(4deg)]">
                <span className="lp-lid block">
                  <span className="lp-bezel block">
                    <span className="lp-screen clip-reveal block">
                      <span className="clip-zoom block h-full">
                        <img loading="lazy" decoding="async" src={p.image} alt="" />
                      </span>
                    </span>
                  </span>
                </span>
                <span className="lp-base block" />
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 hidden h-24 w-24 place-items-center rounded-full bg-white text-center text-xs font-bold leading-tight text-[var(--green-800)] opacity-0 shadow-xl transition-[opacity,scale] duration-300 [scale:0.4] group-hover:opacity-100 group-hover:[scale:1] [@media(pointer:fine)]:grid"
                style={{ translate: 'calc(var(--mx, 50%) - 50%) calc(var(--my, 50%) - 50%)' }}
              >
                {t('work.case')}
              </span>
            </button>

            {/* Ticket + description, like case mode in the hero */}
            <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1' : ''}`}>
              <div className="hang drop-in max-w-sm" style={{ '--d': '250ms', rotate: `${i % 2 ? 0.8 : -0.8}deg` } as CSSProperties}>
                <div className="ticket">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#46587c]">
                    W/{String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="anton mt-2 text-[2.3rem] sm:text-[2.6rem]">{pick(p.title)}</h3>
                  <div className="mt-3">
                    {p.context && (
                      <div className="dotrow"><span>{L('Client', 'الجهة')}</span><span>{pick(p.context)}</span></div>
                    )}
                    <div className="dotrow"><span>{L('Type', 'النوع')}</span><span>{pick(categories[p.category])}</span></div>
                    <div className="dotrow"><span>{L('Stack', 'التقنيات')}</span><span>{p.stack.slice(0, 3).join(' · ')}</span></div>
                  </div>
                  <Metrics items={p.metrics} className="mt-4" />
                </div>
              </div>

              <div className="stagger mt-8 max-w-sm">
                <p className="font-bold text-ink" style={{ '--i': 4 } as CSSProperties}>{key(p)}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink2" style={{ '--i': 5 } as CSSProperties}>
                  — {pick(p.summary)}
                </p>
                {p.caseStudy && (
                  <p className="mt-4 text-[15px] font-semibold leading-relaxed text-accent" style={{ '--i': 6 } as CSSProperties}>
                    ↳ {pick(p.caseStudy.outcome)}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ '--i': 7 } as CSSProperties}>
                  <button type="button" onClick={() => setSelected(p)} className="group inline-flex items-center gap-3 font-semibold text-ink">
                    <span className="roundbtn solid">
                      <Arrow />
                    </span>
                    <span className="leading-tight">{t('work.case')}</span>
                  </button>
                  <span className="text-ink [&_a]:!text-ink">
                    <ProjectLinks p={p} />
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Archive: every other project as a small ticket */}
      <div className="mt-32">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <span className="tag tag-sm drop-in -rotate-2">{t('work.archive')}</span>
            <h3 className="wm-type wm-rise mt-4 text-[clamp(2.6rem,7vw,5.5rem)]">{t('work.archiveTitle')}</h3>
          </div>
          <div role="group" aria-label={t('work.archive')} className="flex flex-wrap gap-2.5">
            {(['all', ...usedCats] as const).map((c) => (
              <button key={c} type="button" className="tag tag-sm" aria-pressed={filter === c} onClick={() => { setFilter(c); setExpanded(false); }}>
                {c === 'all' ? t('work.all') : pick(categories[c])}
                <span className="text-[11px] font-bold opacity-50">{c === 'all' ? rest.length : rest.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
        </div>

        <ul aria-live="polite" key={filter} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, idx) => (
            <li
              key={p.id}
              className="hang motion-safe:animate-[row-in_.55s_cubic-bezier(.2,.7,.2,1)_both]"
              style={{ animationDelay: `${Math.min(idx, 12) * 45}ms`, rotate: `${[-0.7, 0.5, -0.3, 0.7, -0.5][idx % 5]}deg` } as CSSProperties}
            >
              <article className="ticket ticket-sm flex h-full flex-col">
                {p.image && (
                  <button type="button" onClick={() => setSelected(p)} className="mb-4 block overflow-hidden rounded-sm bg-[#eef4ff]" aria-label={`${t('work.case')}: ${pick(p.title)}`}>
                    <img loading="lazy" decoding="async" src={p.image} alt="" className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 hover:scale-105" />
                  </button>
                )}
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#46587c]">{pick(categories[p.category])}</p>
                <h4 className="mt-1">
                  <button type="button" onClick={() => setSelected(p)} className="anton text-start text-[1.6rem] transition-colors hover:text-[rgb(29_78_216)]">
                    {pick(p.title)}
                  </button>
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#1e2e52]">{pick(p.summary)}</p>
                <div className="mt-auto pt-4">
                  <div className="dotrow"><span>{L('Stack', 'التقنيات')}</span><span>{p.stack.slice(0, 3).join(' · ')}</span></div>
                  <div className="mt-3 [&_a]:!text-[var(--tink)]">
                    <ProjectLinks p={p} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className="mt-10 flex flex-wrap items-center gap-3">
          {matching.length > PREVIEW && (
            <button type="button" className="tag" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
              {expanded ? L('Show fewer', 'عرض أقل') : L(`Show all ${matching.length} projects`, `عرض كل المشاريع (${matching.length})`)}
              <span aria-hidden className={`transition-transform duration-300 ${expanded ? '-scale-y-100' : ''}`}>↓</span>
            </button>
          )}
          <a href={contact.novypro} target="_blank" rel="noopener noreferrer" className="tag tag-ghost">
            {t('work.portfolio')}
            <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </a>
        </p>
      </div>
    </Section>
  );
}

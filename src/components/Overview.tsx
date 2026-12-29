import type { CSSProperties } from 'react';
import { ArrowDownRight, Download, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n';
import { contact, experience, person, stats, training } from '../data/profile';
import { openAssistant } from './assistantBus';
import { CountUp, SplitWords } from './motion';

/** Career milestones for the self-drawing timeline, derived from the experience data. */
function useMilestones() {
  const { pick } = useLang();
  const first = person.careerStartYear;
  const last = new Date().getFullYear();
  const byYear = new Map<number, string[]>();
  for (const j of [...experience].reverse()) {
    const y = Number(j.start.slice(-4));
    const short = j.short ? pick(j.short) : pick(j.company).replace(/\s*\(.*\)$/, '').replace(/ for .*$/, '');
    byYear.set(y, [...(byYear.get(y) ?? []), short]);
  }
  return [...byYear.entries()].map(([year, names]) => ({
    year,
    names,
    pos: last === first ? 0 : ((Math.min(year, last) - first) / (last - first)) * 100,
    current: year === Math.max(...byYear.keys()),
  }));
}

/** Employers, training clients and the bank behind Kangaroo Soft, de-duplicated. */
function trustNames(pick: (l: { en: string; ar: string }) => string) {
  const clean = (s: string) => s.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const names = [
    ...experience.map((j) => (j.short ? clean(pick(j.short)) : clean(pick(j.company)).replace(/ for .*$/, ''))),
    clean(pick({ en: 'Wahda Bank', ar: 'مصرف الوحدة' })),
    ...training.map((tr) => clean(pick(tr.org)).split(' × ')[0]),
  ];
  return [...new Set(names)];
}

export default function Overview() {
  const { t, pick, lang } = useLang();
  const current = experience.find((j) => j.end === null) ?? experience[0];
  const milestones = useMilestones();

  const figures = [
    { n: stats.years, suffix: '+', label: t('stat.years') },
    { n: stats.employers, suffix: '', label: t('stat.employers') },
    { n: stats.trainingOrgs, suffix: '', label: t('stat.training') },
    { n: stats.projects, suffix: '', label: t('stat.projects') },
  ];

  const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

  return (
    <section id="overview" aria-labelledby="overview-title" className="relative overflow-hidden pb-6 pt-24 sm:pt-32">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      <div className="wrap relative">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8" data-reveal>
            <p id="overview-title" className="flex flex-wrap items-center gap-2">
              <span className="tag tag-sm drop-in -rotate-2">{pick(person.role)}</span>
              <span className="tag tag-sm tag-ghost drop-in rotate-1" style={d(120)}>{pick(person.location)}</span>
            </p>

            <h2 className="display mt-8 max-w-3xl text-[2.3rem] leading-[1.04] sm:text-6xl">
              <SplitWords text={pick(person.headline)} step={35} />
            </h2>

            <div className="stagger mt-10 flex flex-wrap items-center gap-4" style={{ '--i': 10 } as CSSProperties}>
              <a href="#work" className="tag group">
                {t('hero.work')}
                <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:translate-y-0.5 rtl:-scale-x-100" />
              </a>
              <a href={contact.cv} className="tag tag-ghost group" target="_blank" rel="noopener noreferrer">
                <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                {t('hero.cv')}
              </a>
              <button type="button" onClick={openAssistant} className="group inline-flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="roundbtn solid !h-9 !w-9">
                  <MessageCircle size={16} className="transition-transform duration-300 group-hover:-rotate-12" />
                </span>
                <span className="link-u">{t('hero.ask')}</span>
              </button>
            </div>
          </div>

          {/* "Currently" as a hanging ticket */}
          <div className="hang sway mx-auto w-full max-w-[22rem] lg:col-span-4 lg:mt-4" data-reveal style={d(200)}>
            <div className="ticket">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[rgb(29_78_216)]">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(31_140_94)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgb(31_140_94)]" />
                </span>
                {t('hero.now')}
              </p>
              {current.logo && <img src={current.logo} alt="" width={664} height={211} className="mt-4 h-14 w-auto" />}
              <p className="anton mt-3 text-[2.6rem]">{pick(current.company).replace(/\s*\(.*\)$/, '')}</p>
              <div className="mt-3">
                <div className="dotrow"><span>{lang === 'ar' ? 'الدور' : 'Role'}</span><span>{pick(current.role)}</span></div>
                <div className="dotrow"><span>{lang === 'ar' ? 'المكان' : 'Where'}</span><span>{pick(current.location)}</span></div>
                <div className="dotrow"><span>{lang === 'ar' ? 'منذ' : 'Since'}</span><span>{current.start}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Career timeline: the line draws itself, then each employer pops in at its start year. */}
        <div className="mt-20 sm:mt-24" data-reveal>
          <p className="mb-7">
            <span className="hand text-2xl sm:text-3xl">
              {lang === 'ar' ? 'المسار المهني' : 'career path'} · {person.careerStartYear} → {lang === 'ar' ? 'اليوم' : 'today'}
            </span>
          </p>
          <div className="relative mx-2 h-20 sm:mx-3 sm:h-28">
            <div className="absolute inset-x-0 top-[8px] h-[2px] bg-ink/15" aria-hidden />
            <div className="draw-x absolute inset-x-0 top-[8px] h-[2px] bg-accent" aria-hidden />
            <ol>
              {milestones.map((m, i) => (
                <li
                  key={m.year}
                  className="absolute top-0 -translate-x-1/2 rtl:translate-x-1/2"
                  style={{ insetInlineStart: `${m.pos}%` }}
                >
                  <span className="pop relative block h-[18px] w-[18px]" style={d(500 + i * 380)}>
                    {m.current && <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />}
                    <span className={`absolute inset-[2px] rounded-full border-2 ${m.current ? 'border-accent bg-accent' : 'border-ink/40 bg-[rgb(var(--paper))]'}`} />
                  </span>
                  <span
                    className={`absolute top-7 whitespace-nowrap ${i === 0 ? 'start-0' : m.current ? 'end-0 text-end' : 'start-1/2 -translate-x-1/2 text-center rtl:translate-x-1/2'}`}
                  >
                    <span className="pop block" style={d(650 + i * 380)}>
                      <span className="anton block text-xl tabular-nums text-ink">{m.year}</span>
                      <span className="hidden text-xs font-semibold leading-snug text-ink2 sm:block">
                        {m.names.map((n) => <span key={n} className="block">{n}</span>)}
                      </span>
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {/* On phones the labels don't fit on the line, so they get a list of their own */}
          <ol className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 sm:hidden">
            {milestones.map((m) => (
              <li key={m.year} className="text-sm leading-snug">
                <span className={`block font-extrabold tabular-nums ${m.current ? 'text-accent' : 'text-ink'}`}>{m.year}</span>
                <span className="text-ink2">{m.names.join(' · ')}</span>
              </li>
            ))}
          </ol>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4" data-reveal>
          {figures.map((f, i) => (
            <div key={f.label} className="hang drop-in" style={{ ...d(i * 90), rotate: `${[-1.2, 0.8, -0.6, 1][i]}deg` } as CSSProperties}>
              <div className="ticket ticket-sm h-full">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="anton block text-[3.4rem] sm:text-7xl">
                    <CountUp to={f.n} suffix={f.suffix} duration={1400 + i * 200} />
                  </span>
                  <span className="mt-2 block border-t-[1.5px] border-dotted border-[#2a2a2a] pt-2 text-xs font-bold uppercase tracking-wide text-[#1e2e52]">
                    {f.label}
                  </span>
                </dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Who the work was for: plain wordmarks, no borrowed logos */}
        <div className="mt-14 border-t border-ink/10 pt-8" data-reveal>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted rtl:tracking-normal">
            {lang === 'ar' ? 'عملت ودرّبت مع' : 'Worked with & trained teams at'}
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-9 gap-y-4">
            {trustNames(pick).map((n) => (
              <li key={n} className="text-lg font-extrabold tracking-[-0.02em] text-ink/45 transition-colors duration-300 hover:text-ink sm:text-xl" style={{ fontFamily: 'var(--font-display)' }}>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

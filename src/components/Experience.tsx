import { useState, type CSSProperties } from 'react';
import { Plus } from 'lucide-react';
import { useLang } from '../i18n';
import { experience } from '../data/profile';
import Section from './Section';
import Metrics from './Metrics';

const TILT = [-0.6, 0.5, -0.4, 0.6, -0.5];

export default function Experience() {
  const { t, pick, lang } = useLang();
  // The current role starts open; the rest are one click away.
  const [open, setOpen] = useState<Set<string>>(() => new Set([experience[0].id]));

  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const L = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  return (
    <Section id="experience" num="02" kicker={t('exp.kicker')} title={t('exp.title')}>
      <ol className="relative space-y-8 sm:space-y-10">
        {/* The strap these tickets hang from */}
        <span aria-hidden className="draw-x absolute inset-y-0 start-6 hidden w-px origin-top bg-ink/20 sm:block" style={{ transform: 'none' }} />
        {experience.map((job, idx) => {
          const isOpen = open.has(job.id);
          const panelId = `job-${job.id}`;
          const current = job.end === null;
          return (
            <li
              key={job.id}
              className="hang relative sm:ms-14"
              data-reveal
              style={{ '--d': `${idx * 90}ms`, rotate: `${TILT[idx % TILT.length]}deg` } as CSSProperties}
            >
              <span aria-hidden className="absolute -start-[2.45rem] top-9 hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-[rgb(var(--paper))] sm:block" />
              <div className="ticket">
                <button
                  type="button"
                  onClick={() => toggle(job.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group grid w-full gap-x-8 gap-y-4 text-start md:grid-cols-[1fr_minmax(16rem,22rem)_auto] md:items-center"
                >
                  <span>
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={`tag tag-sm !shadow-none ${current ? '!bg-[rgb(29_78_216)] !text-white' : '!bg-[#eef4ff]'}`}>
                        {job.start} — {job.end ?? t('exp.present')}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#46587c]">{pick(job.sector)}</span>
                    </span>
                    {job.logo && <img src={job.logo} alt="" width={664} height={211} loading="lazy" className="mt-5 h-12 w-auto sm:h-14" />}
                    <span className="anton mt-3 block text-[2.1rem] transition-colors group-hover:text-[rgb(29_78_216)] sm:text-5xl">
                      {pick(job.company).replace(/\s*\(.*\)$/, '')}
                    </span>
                  </span>
                  <span className="block">
                    <span className="dotrow"><span>{L('Role', 'الدور')}</span><span>{pick(job.role)}</span></span>
                    <span className="dotrow"><span>{L('Where', 'المكان')}</span><span>{pick(job.location)}</span></span>
                    <span className="dotrow"><span>{L('Period', 'الفترة')}</span><span>{job.start} – {job.end ?? t('exp.present')}</span></span>
                  </span>
                  <span className={`roundbtn dark ${isOpen ? 'solid' : ''} !h-11 !w-11 justify-self-start md:justify-self-end`} aria-hidden>
                    <Plus size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                  </span>
                  <span className="sr-only">{isOpen ? t('exp.less') : t('exp.more')}</span>
                </button>
                <Metrics items={job.metrics} className="mt-5 border-t-[1.5px] border-dotted border-[#2a2a2a] pt-4" />

                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-6 border-t-[1.5px] border-dotted border-[#2a2a2a] pt-5">
                      <p className="max-w-3xl text-lg font-semibold">
                        <span className="text-[rgb(29_78_216)]">// </span>
                        {pick(job.summary)}
                      </p>
                      <ul className="mt-4 grid gap-x-10 gap-y-3 md:grid-cols-2">
                        {job.highlights.map((h, i) => (
                          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[#1e2e52]">
                            <span aria-hidden className="mt-[0.15em] font-bold text-[rgb(29_78_216)]">—</span>
                            <span>{pick(h)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

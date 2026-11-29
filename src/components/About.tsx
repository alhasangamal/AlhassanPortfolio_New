import type { CSSProperties } from 'react';
import { useLang } from '../i18n';
import { person } from '../data/profile';
import Section from './Section';

export default function About() {
  const { t, pick } = useLang();

  const facts = [
    { k: t('about.base'), v: pick(person.location) },
    { k: t('about.from'), v: pick(person.origin) },
    { k: t('about.langs'), v: pick(person.languages) },
    { k: t('about.sectors'), v: t('about.sectorsVal') },
    { k: t('about.open'), v: pick(person.availability) },
  ];

  const principles = [
    { t: t('about.p1.t'), d: t('about.p1.d') },
    { t: t('about.p2.t'), d: t('about.p2.d') },
    { t: t('about.p3.t'), d: t('about.p3.d') },
  ];

  return (
    <Section id="about" num="01" kicker={t('about.kicker')} title={t('about.title')}>
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 text-lg leading-relaxed text-ink2 lg:col-span-7" data-reveal>
          <p className="text-xl font-medium leading-relaxed text-ink sm:text-2xl">{pick(person.summary)}</p>
          <p>{pick(person.approach)}</p>
        </div>

        {/* Facts as a lanyard ID card */}
        <div className="lanyard sway mx-auto w-full max-w-[20rem] lg:col-span-4 lg:col-start-9" data-reveal style={{ '--d': '150ms' } as CSSProperties}>
          <div className="lanyard-sleeve">
            <dl className="lanyard-card stagger">
              <div className="mb-3 flex items-start justify-between" style={{ '--i': 0 } as CSSProperties}>
                <p className="text-[1.6rem] font-extrabold leading-[0.95] tracking-tight">
                  {pick(person.name).split(' ')[0]}
                  <br />
                  {pick(person.name).split(' ').slice(1).join(' ')}
                </p>
                <span className="text-[11px] font-bold">{new Date().getFullYear()}</span>
              </div>
              {facts.map((f, i) => (
                <div key={f.k} style={{ '--i': i + 1 } as CSSProperties} className="dotrow !items-start !text-[11px]">
                  <dt className="shrink-0">{f.k}</dt>
                  <dd className="!font-semibold">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-24" data-reveal>
        <h3 className="hand mb-8 inline-block -rotate-2 text-4xl text-ink">{t('about.how')}</h3>
        <ol className="grid gap-6 sm:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.t} className="hang drop-in" style={{ '--d': `${i * 110}ms`, rotate: `${[-1, 0.7, -0.5][i]}deg` } as CSSProperties}>
              <div className="ticket h-full">
                <span className="anton block text-6xl text-[rgb(29_78_216)]">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-4 text-xl font-extrabold leading-tight">{p.t}</p>
                <p className="mt-2 border-t-[1.5px] border-dotted border-[#2a2a2a] pt-3 text-[15px] leading-relaxed text-[#3a4f75]">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

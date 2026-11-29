import type { CSSProperties } from 'react';
import { useLang } from '../i18n';
import { certifications, education, skills } from '../data/profile';
import Section from './Section';

const TILT = [-0.8, 0.6, -0.4, 0.7, -0.6, 0.4];

export default function Toolkit() {
  const { t, pick } = useLang();

  return (
    <Section id="toolkit" num="05" kicker={t('tool.kicker')} title={t('tool.title')}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, gi) => (
          <div
            key={g.group.en}
            className="hang drop-in"
            data-reveal
            style={{ '--d': `${(gi % 3) * 110}ms`, rotate: `${TILT[gi]}deg` } as CSSProperties}
          >
            <div className="ticket h-full">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#667a9e]">{String(gi + 1).padStart(2, '0')}</p>
              <h3 className="anton mt-1 text-[1.9rem]">{pick(g.group)}</h3>
              <ul className="stagger mt-4 flex flex-wrap gap-2 border-t-[1.5px] border-dotted border-[#2a2a2a] pt-4">
                {g.items.map((s, i) => {
                  const core = g.core?.includes(s);
                  return (
                    <li
                      key={s}
                      style={{ '--i': i } as CSSProperties}
                      className={`tag tag-sm ${core ? '!bg-[var(--mint)] !font-bold' : '!bg-[#eef4ff]'}`}
                    >
                      {s}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm text-ink2">
        <span className="tag tag-sm !bg-[var(--mint)]">Aa</span> {t('tool.daily')}
      </p>

      <div className="mt-20 grid gap-8 lg:grid-cols-12">
        <div className="hang lg:col-span-7" data-reveal style={{ rotate: '-0.5deg' }}>
          <div className="ticket h-full">
            <h3 className="anton text-[2.2rem]">{t('tool.certs')}</h3>
            <ul className="stagger mt-4">
              {certifications.map((c, i) => (
                <li key={c.name.en} style={{ '--i': i * 2 } as CSSProperties} className="dotrow !items-center !py-2.5 !text-[13px] !normal-case !tracking-normal">
                  <span>
                    <span className="block font-bold">{pick(c.name)}</span>
                    <span className="block text-xs font-medium text-[#667a9e]">{pick(c.issuer)}</span>
                  </span>
                  <span className="anton text-xl">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hang lg:col-span-5" data-reveal style={{ '--d': '120ms', rotate: '0.6deg' } as CSSProperties}>
          <div className="ticket h-full">
            <h3 className="anton text-[2.2rem]">{t('tool.edu')}</h3>
            <ul className="stagger mt-4">
              {education.map((e, i) => (
                <li key={e.title.en} style={{ '--i': i * 2 + 2 } as CSSProperties} className="dotrow !items-center !py-2.5 !text-[13px] !normal-case !tracking-normal">
                  <span>
                    <span className="block font-bold">{pick(e.title)}</span>
                    <span className="block text-xs font-medium text-[#667a9e]">{pick(e.school)}</span>
                  </span>
                  <span className="anton text-xl">{e.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

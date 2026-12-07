import { useLang } from '../i18n';
import type { Metric } from '../data/profile';

/** Headline results as large figures: the first thing a hiring manager scans for. */
export default function Metrics({ items, className = '' }: { items?: Metric[]; className?: string }) {
  const { pick } = useLang();
  if (!items?.length) return null;
  return (
    <dl className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>
      {items.map((m) => (
        <div key={m.value + m.label.en} className="min-w-0">
          <dt className="sr-only">{pick(m.label)}</dt>
          <dd>
            <span className="block text-[1.9rem] font-extrabold leading-none tracking-[-0.04em] text-[rgb(29_78_216)] tabular-nums" style={{ fontFamily: 'var(--font-display)' }}>
              {m.value}
            </span>
            <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#46587c] rtl:tracking-normal">{pick(m.label)}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

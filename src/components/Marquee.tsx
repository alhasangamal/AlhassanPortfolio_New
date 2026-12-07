import { useLang } from '../i18n';

const DISCIPLINES = [
  { en: 'Business intelligence', ar: 'ذكاء الأعمال' },
  { en: 'Machine learning', ar: 'تعلّم الآلة' },
  { en: 'Data engineering', ar: 'هندسة البيانات' },
  { en: 'AI automation', ar: 'أتمتة بالذكاء الاصطناعي' },
  { en: 'Official statistics', ar: 'الإحصاء الرسمي' },
  { en: 'Corporate training', ar: 'التدريب المؤسسي' },
];

const TOOLS = ['Power BI', 'SQL Server', 'Python', 'DAX', 'n8n', 'TensorFlow', 'Selenium', 'scikit-learn', 'SSIS', 'Gemini', 'PostgreSQL', 'Airflow'];

/** A slow, endless strip of the tools and organisations behind the work. Pauses on hover. */
export default function Marquee() {
  const { pick } = useLang();
  // Organisations live in the "worked with" strip above; here they become the disciplines instead.
  const orgs = DISCIPLINES.map(pick);
  const items: { text: string; kind: 'tool' | 'org' }[] = [];
  const max = Math.max(TOOLS.length, orgs.length);
  for (let i = 0; i < max; i++) {
    if (orgs[i]) items.push({ text: orgs[i], kind: 'org' });
    if (TOOLS[i]) items.push({ text: TOOLS[i], kind: 'tool' });
  }

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-4 pe-4" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i} style={{ rotate: `${[-1.5, 1, -0.6, 1.4][i % 4]}deg` }}>
          {it.kind === 'org' ? (
            <span className="anton whitespace-nowrap px-2 text-3xl text-white sm:text-4xl">{it.text}</span>
          ) : (
            <span className="tag tag-sm">{it.text}</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee on-dark mx-3 overflow-hidden rounded-[28px] bg-[var(--green-900)] py-6 sm:mx-6" dir="ltr">
      <div className="marquee-track motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

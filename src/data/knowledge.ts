import {
  categories,
  certifications,
  contact,
  education,
  experience,
  notes,
  person,
  projects,
  skills,
  stats,
  training,
  type Lang,
} from './profile';

export type Chunk = { id: string; kind: string; title: string; text: string; anchor: string };

const period = (start: string, end: string | null, lang: Lang) =>
  `${start} – ${end ?? (lang === 'ar' ? 'حتى الآن' : 'present')}`;

/** Small, self-contained facts used by the offline assistant and as the AI's grounding. */
export function buildChunks(lang: Lang): Chunk[] {
  const out: Chunk[] = [];
  const ar = lang === 'ar';

  out.push({
    id: 'profile',
    kind: 'profile',
    anchor: '#about',
    title: person.name[lang],
    text: [
      `${person.name[lang]} — ${person.role[lang]}.`,
      person.summary[lang],
      person.approach[lang],
      `${ar ? 'المقر' : 'Based in'}: ${person.location[lang]} (${ar ? 'الأصل' : 'originally from'} ${person.origin[lang]}).`,
      `${ar ? 'اللغات' : 'Languages'}: ${person.languages[lang]}.`,
      `${ar ? 'سنوات الخبرة' : 'Years of experience'}: ${stats.years}+ (${ar ? 'منذ' : 'since'} ${person.careerStartYear}).`,
      person.availability[lang],
    ].join(' '),
  });

  out.push({
    id: 'contact',
    kind: 'contact',
    anchor: '#contact',
    title: ar ? 'التواصل' : 'Contact',
    text: [
      `${ar ? 'البريد' : 'Email'}: ${contact.email}, ${contact.email2}.`,
      ...contact.phones.map((p) => `${ar ? 'هاتف' : 'Phone'} (${p.label[lang]}): ${p.display}.`),
      `WhatsApp: ${contact.whatsapp}.`,
      `LinkedIn: ${contact.linkedin}.`,
      `GitHub: ${contact.github}.`,
      `${ar ? 'السيرة الذاتية (PDF)' : 'CV (PDF)'}: ${contact.cv}.`,
    ].join(' '),
  });

  for (const j of experience) {
    out.push({
      id: `job-${j.id}`,
      kind: 'experience',
      anchor: '#experience',
      title: `${j.role[lang]} — ${j.company[lang]}`,
      text: [
        `${j.role[lang]} ${ar ? 'في' : 'at'} ${j.company[lang]}, ${j.location[lang]} (${period(j.start, j.end, lang)}). ${ar ? 'القطاع' : 'Sector'}: ${j.sector[lang]}.`,
        j.summary[lang],
        ...j.highlights.map((h) => `• ${h[lang]}`),
      ].join(' '),
    });
  }

  for (const t of training) {
    out.push({
      id: `training-${t.id}`,
      kind: 'training',
      anchor: '#teaching',
      title: `${t.role[lang]} — ${t.org[lang]}`,
      text: [
        `${t.role[lang]} — ${t.org[lang]}, ${t.location[lang]} (${t.period}).`,
        t.summary[lang],
        ...t.highlights.map((h) => `• ${h[lang]}`),
      ].join(' '),
    });
  }

  for (const p of projects) {
    const links = [
      p.links.live && `${ar ? 'رابط مباشر' : 'Live'}: ${p.links.live}`,
      p.links.code && `${ar ? 'الكود' : 'Code'}: ${p.links.code}`,
      p.links.download && `${ar ? 'تنزيل' : 'Download'}: ${p.links.download}`,
      p.links.post && `${ar ? 'منشور LinkedIn' : 'LinkedIn post'}: ${p.links.post}`,
    ].filter(Boolean);
    out.push({
      id: `project-${p.id}`,
      kind: 'project',
      anchor: '#work',
      title: p.title[lang],
      text: [
        `${ar ? 'مشروع' : 'Project'}: ${p.title[lang]} (${categories[p.category][lang]}${p.context ? `, ${p.context[lang]}` : ''}).`,
        p.summary[lang],
        `${ar ? 'التقنيات' : 'Stack'}: ${p.stack.join(', ')}.`,
        p.caseStudy && `${ar ? 'المشكلة' : 'Problem'}: ${p.caseStudy.problem[lang]}`,
        p.caseStudy && `${ar ? 'الحل' : 'Approach'}: ${p.caseStudy.approach[lang]}`,
        p.caseStudy && `${ar ? 'النتيجة' : 'Outcome'}: ${p.caseStudy.outcome[lang]}`,
        ...(p.sections ?? []).map((sec) => `${sec.title[lang]}: ${sec.items.map((i) => i[lang]).join(' ')}`),
        p.team && `${ar ? 'فريق العمل' : 'Team'}: ${p.team.map((m) => `${m.name[lang]} (${m.role[lang]})`).join('، ')}.`,
        ...links,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  out.push({
    id: 'skills',
    kind: 'skills',
    anchor: '#toolkit',
    title: ar ? 'المهارات والأدوات' : 'Skills & tools',
    text: skills
      .map((g) => `${g.group[lang]}: ${g.items.join(', ')}${g.core ? ` (${ar ? 'الأقوى' : 'strongest'}: ${g.core.join(', ')})` : ''}.`)
      .join(' '),
  });

  out.push({
    id: 'credentials',
    kind: 'education',
    anchor: '#toolkit',
    title: ar ? 'التعليم والشهادات' : 'Education & certifications',
    text: [
      ...education.map((e) => `${e.title[lang]} — ${e.school[lang]}${e.year ? ` (${e.year})` : ''}.`),
      ...certifications.map((c) => `${ar ? 'شهادة' : 'Certification'}: ${c.name[lang]} — ${c.issuer[lang]} (${c.year}).`),
    ].join(' '),
  });

  out.push({
    id: 'notes',
    kind: 'notes',
    anchor: '#notes',
    title: ar ? 'منشورات وملاحظات' : 'Posts & notes',
    text: notes.map((n) => `${n.date}: ${n.title[lang]} — ${n.excerpt[lang]}`).join(' '),
  });

  return out;
}

/** The full grounding document given to the language model (both languages, so it can answer in either). */
export function buildKnowledgeDocument(): string {
  const en = buildChunks('en');
  const arChunks = buildChunks('ar');
  const section = (chunks: Chunk[]) => chunks.map((c) => `### ${c.title}\n${c.text}`).join('\n\n');
  return [
    `# Portfolio of ${person.name.en} (${person.name.ar})`,
    `Totals: ${stats.years}+ years of experience, ${stats.employers} employers, ${stats.trainingOrgs} training engagements, ${stats.projects} projects, ${stats.countries} countries (Egypt, Oman, UAE).`,
    '## English',
    section(en),
    '## العربية',
    section(arChunks),
  ].join('\n\n');
}

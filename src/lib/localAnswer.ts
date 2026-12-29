/**
 * Offline answer engine for the portfolio assistant.
 * Used when the AI endpoint is unreachable (local preview, static hosting, no API key),
 * so the assistant still answers from the same site data instead of failing.
 */
import { buildChunks, type Chunk } from '../data/knowledge';
import {
  categories,
  certifications,
  contact,
  education,
  experience,
  person,
  projects,
  skills,
  stats,
  training,
  type Lang,
} from '../data/profile';

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '') // Arabic diacritics + tatweel
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\p{L}\p{N}+#.\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOP = new Set(
  'the a an is are was were of to in on for and or with what which who how does did do he his him about me tell you your can could please show give list any has have from at by this that it its i my'
    .split(' ')
    .concat('في من على عن ما ماذا هل هو له لديه كيف الى إلى او أو ثم مع هذا هذه التي الذي كم اي أي انا ممكن لو عنده عند'.split(' ').map(normalize)),
);

const tokens = (s: string) => normalize(s).split(' ').filter((w) => w.length > 1 && !STOP.has(w));

type Intent =
  | 'greet'
  | 'contact'
  | 'cv'
  | 'current'
  | 'experience'
  | 'training'
  | 'skills'
  | 'education'
  | 'powerbi'
  | 'projects'
  | 'location'
  | 'years'
  | 'languages'
  | 'availability'
  | 'pricing'
  | 'who';

const INTENTS: [Intent, string[]][] = [
  ['greet', ['hi', 'hello', 'hey', 'salam', 'مرحبا', 'اهلا', 'السلام', 'هاي']],
  ['contact', ['contact', 'email', 'mail', 'phone', 'number', 'whatsapp', 'reach', 'call', 'linkedin', 'تواصل', 'اتواصل', 'ايميل', 'بريد', 'رقم', 'هاتف', 'تليفون', 'واتس', 'واتساب', 'لينكد']],
  ['cv', ['cv', 'resume', 'résumé', 'سيره', 'السيره', 'cv.']],
  ['current', ['now', 'current', 'currently', 'today', 'present', 'حاليا', 'الحالي', 'الحاليه', 'الان', 'دلوقتي']],
  ['experience', ['experience', 'worked', 'work history', 'companies', 'career', 'jobs', 'employer', 'employers', 'roles', 'خبره', 'خبرات', 'خبراته', 'اشتغل', 'الشركات اللي', 'وظائف', 'الوظائف', 'المسيره']],
  ['training', ['train', 'trained', 'training', 'teach', 'teaching', 'taught', 'instructor', 'trainer', 'workshop', 'workshops', 'course', 'mentor', 'تدريب', 'درب', 'مدرب', 'ورش', 'ورشه', 'دورات', 'دوره', 'يدرس', 'تعليم الاطفال']],
  ['skills', ['skill', 'skills', 'tools', 'stack', 'technologies', 'tech', 'python', 'sql', 'programming', 'مهارات', 'مهاراته', 'ادوات', 'الادوات', 'تقنيات', 'لغات البرمجه', 'برمجه']],
  ['education', ['degree', 'education', 'certificate', 'certificates', 'certification', 'certifications', 'university', 'study', 'studied', 'aws', 'diploma', 'iti', 'شهاده', 'شهادات', 'تعليم', 'دراسه', 'درس', 'جامعه', 'دبلوم', 'مؤهل', 'مؤهلات']],
  ['powerbi', ['power bi', 'powerbi', 'dashboard', 'dashboards', 'bi', 'dax', 'report', 'reports', 'لوحات', 'لوحه', 'داشبورد', 'تقارير', 'باور']],
  ['projects', ['project', 'projects', 'portfolio', 'built', 'build', 'case', 'مشاريع', 'مشروع', 'اعمال', 'اعماله', 'بنى', 'سابقه']],
  ['location', ['where', 'based', 'live', 'lives', 'located', 'location', 'country', 'relocate', 'اين', 'فين', 'مقيم', 'يعيش', 'بلد', 'مكان', 'يسكن']],
  ['years', ['years', 'how long', 'سنوات', 'سنين', 'سنه']],
  ['languages', ['speak', 'languages', 'arabic', 'english', 'لغات', 'يتحدث', 'يتكلم', 'الانجليزيه', 'الانجليزي']],
  ['availability', ['available', 'hire', 'hiring', 'freelance', 'consult', 'consulting', 'consultation', 'open to', 'opportunity', 'متاح', 'توظيف', 'تعيين', 'استشاره', 'استشارات', 'فرصه', 'فريلانس', 'نوظف', 'اوظف']],
  ['pricing', ['price', 'prices', 'pricing', 'rate', 'rates', 'cost', 'costs', 'fee', 'fees', 'budget', 'salary', 'quote', 'charge', 'how much', 'سعر', 'السعر', 'اسعار', 'الاسعار', 'تكلفه', 'التكلفه', 'تكلف', 'راتب', 'الراتب', 'اجر', 'الاجر', 'ميزانيه', 'بكام', 'كم سعر', 'كم يكلف', 'عرض سعر']],
  ['who', ['who', 'about him', 'introduce', 'summary', 'background', 'من هو', 'نبذه', 'عرفني', 'خلفيه', 'نفسه']],
];

// Most specific first: a request ("hire", "price", "contact") outranks a topic ("experience").
const PRIORITY: Intent[] = ['pricing', 'availability', 'contact', 'cv', 'current', 'training', 'powerbi', 'projects', 'skills', 'education', 'location', 'years', 'languages', 'experience', 'who', 'greet'];

function detectIntents(q: string): Intent[] {
  const nq = ` ${normalize(q)} `;
  const found = new Set<Intent>();
  for (const [intent, words] of INTENTS) {
    if (words.some((w) => nq.includes(` ${normalize(w)} `) || (w.length > 4 && nq.includes(normalize(w))))) found.add(intent);
  }
  // The full job list only helps when experience is the actual question.
  if (['training', 'powerbi', 'availability', 'pricing', 'skills'].some((i) => found.has(i as Intent))) found.delete('experience');
  // Hiring questions should always end with how to reach him.
  if (found.has('availability')) found.add('contact');
  if (found.has('availability') || found.has('pricing')) found.delete('projects');
  return PRIORITY.filter((i) => found.has(i));
}

const isArabic = (s: string) => /[؀-ۿ]/.test(s);

function bestChunks(q: string, lang: Lang, kinds?: string[]): Chunk[] {
  const qt = tokens(q);
  if (!qt.length) return [];
  // Search both languages: tech terms and company names are often written in English inside Arabic questions.
  const pool = [...buildChunks(lang), ...buildChunks(lang === 'ar' ? 'en' : 'ar')].filter((c) => !kinds || kinds.includes(c.kind));
  const scored = pool
    .map((c) => {
      const title = new Set(tokens(c.title));
      const body = normalize(c.text);
      let score = 0;
      for (const w of qt) {
        if (title.has(w)) score += 3;
        else if (body.includes(w)) score += w.length > 3 ? 1.2 : 0.6;
      }
      return { c, score };
    })
    .filter((x) => x.score >= 2.4)
    .sort((a, b) => b.score - a.score);
  // Keep the answer in the visitor's language: map back to the same chunk id in `lang`.
  const local = new Map(buildChunks(lang).map((c) => [c.id, c]));
  const seen = new Set<string>();
  const out: Chunk[] = [];
  for (const { c } of scored) {
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    out.push(local.get(c.id) ?? c);
    if (out.length === 2) break;
  }
  return out;
}

const period = (s: string, e: string | null, ar: boolean) => `${s}–${e ?? (ar ? 'حتى الآن' : 'present')}`;

export function localAnswer(question: string, uiLang: Lang): string {
  const lang: Lang = isArabic(question) ? 'ar' : /[a-z]/i.test(question) ? 'en' : uiLang;
  const ar = lang === 'ar';
  const p = <T extends { en: string; ar: string }>(v: T) => v[lang];
  const intents = detectIntents(question);
  const current = experience.find((j) => j.end === null) ?? experience[0];

  // A named company, project or training org beats a broad intent like "projects" or "experience",
  // but never a clear request (hire, contact, pricing, Power BI work…), which gets its own answer.
  const specific = bestChunks(question, lang, ['experience', 'project', 'training']);
  const broadOnly = intents.every((i) => ['projects', 'experience', 'who'].includes(i));
  if (specific.length && broadOnly && !intents.includes('pricing')) {
    const c = specific[0];
    return `**${c.title}**\n\n${c.text.replace(/ • /g, '\n- ')}\n\n${ar ? 'التفاصيل في' : 'More in'} [${ar ? 'هذا القسم' : 'this section'}](${c.anchor}).`;
  }

  const answers: string[] = [];
  for (const intent of intents) {
    switch (intent) {
      case 'greet':
        if (intents.length === 1)
          answers.push(ar ? 'أهلاً بك! اسألني عن خبرات الحسن أو مشاريعه أو مهاراته أو طريقة التواصل معه.' : 'Hello! Ask me about Alhassan’s experience, projects, skills or how to contact him.');
        break;
      case 'contact':
        answers.push(
          (ar ? '**طرق التواصل:**\n' : '**How to reach him:**\n') +
            [
              `- ${ar ? 'البريد' : 'Email'}: [${contact.email}](mailto:${contact.email}) · [${contact.email2}](mailto:${contact.email2})`,
              ...contact.phones.map((ph) => `- ${ar ? 'هاتف' : 'Phone'} (${p(ph.label)}): ${ph.display}`),
              `- [WhatsApp](${contact.whatsapp}) · [LinkedIn](${contact.linkedin})`,
              `- ${ar ? 'أو استخدم' : 'Or use the'} [${ar ? 'نموذج التواصل' : 'contact form'}](#contact)`,
            ].join('\n'),
        );
        break;
      case 'cv':
        answers.push(ar ? `يمكنك تحميل السيرة الذاتية من [هنا](${contact.cv}).` : `You can download his CV [here](${contact.cv}).`);
        break;
      case 'current':
        answers.push(
          ar
            ? `يعمل حالياً **${p(current.role)}** في **${p(current.company)}** (${p(current.location)}) منذ ${current.start}. ${p(current.summary)}`
            : `He is currently **${p(current.role)}** at **${p(current.company)}** (${p(current.location)}), since ${current.start}. ${p(current.summary)}`,
        );
        break;
      case 'experience':
        answers.push(
          (ar ? `لديه أكثر من ${stats.years} سنوات خبرة في ${stats.employers} جهات عمل:\n` : `${stats.years}+ years across ${stats.employers} employers:\n`) +
            experience.map((j) => `- **${p(j.company)}** — ${p(j.role)} (${period(j.start, j.end, ar)})`).join('\n'),
        );
        break;
      case 'training':
        answers.push(
          (ar ? `نعم، قدّم ${training.length} برامج تدريبية منذ 2022:\n` : `Yes — ${training.length} training engagements since 2022:\n`) +
            training.map((tr) => `- **${p(tr.org)}** — ${p(tr.role)} (${tr.period})`).join('\n'),
        );
        break;
      case 'skills':
        answers.push(
          (ar ? '**أبرز الأدوات:**\n' : '**Main tools:**\n') + skills.map((g) => `- ${p(g.group)}: ${g.items.join(', ')}`).join('\n'),
        );
        break;
      case 'education':
        answers.push(
          [
            ...education.map((e) => `- ${p(e.title)} — ${p(e.school)}${e.year ? ` (${e.year})` : ''}`),
            ...certifications.map((c) => `- ${p(c.name)} — ${p(c.issuer)} (${c.year})`),
          ].join('\n'),
        );
        break;
      case 'powerbi': {
        const bi = projects.filter((x) => x.category === 'bi' || x.stack.includes('Power BI')).slice(0, 7);
        answers.push(
          (ar ? '**أبرز أعماله في Power BI ولوحات المعلومات:**\n' : '**Power BI & dashboard work:**\n') +
            bi.map((x) => `- **${p(x.title)}**${x.links.live ? ` — [${ar ? 'عرض' : 'view'}](${x.links.live})` : ''}`).join('\n'),
        );
        break;
      }
      case 'projects': {
        const f = projects.filter((x) => x.featured);
        answers.push(
          (ar ? `وثّق ${projects.length} مشروعاً، أبرزها:\n` : `${projects.length} projects are documented; the highlights:\n`) +
            f.map((x) => `- **${p(x.title)}** (${p(categories[x.category])}) — ${p(x.summary)}`).join('\n') +
            `\n\n${ar ? 'كل المشاريع في' : 'All of them are in'} [${ar ? 'قسم الأعمال' : 'Work'}](#work).`,
        );
        break;
      }
      case 'location':
        answers.push(ar ? `مقيم في **${p(person.location)}**، وأصله من ${p(person.origin)}.` : `He is based in **${p(person.location)}**, originally from ${p(person.origin)}.`);
        break;
      case 'years':
        answers.push(ar ? `أكثر من **${stats.years} سنوات** في مجال البيانات (منذ ${person.careerStartYear}).` : `**${stats.years}+ years** in data, since ${person.careerStartYear}.`);
        break;
      case 'languages':
        answers.push(p(person.languages) + '.');
        break;
      case 'availability':
        answers.push(`${p(person.availability)} ${ar ? 'تواصل معه عبر' : 'Reach him via'} [${ar ? 'نموذج التواصل' : 'the contact form'}](#contact) ${ar ? 'أو' : 'or'} [${contact.email}](mailto:${contact.email}).`);
        break;
      case 'pricing':
        answers.push(
          ar
            ? `الأسعار والتوقعات المالية غير منشورة على الموقع لأنها تعتمد على طبيعة العمل وحجمه. أرسل وصفاً مختصراً لما تحتاجه عبر [نموذج التواصل](#contact) أو [${contact.email}](mailto:${contact.email}) وسيرد عليك بالتفاصيل.`
            : `Rates and salary expectations aren’t published on the site because they depend on the role and scope. Send a short brief through [the contact form](#contact) or [${contact.email}](mailto:${contact.email}) and he’ll reply with details.`,
        );
        break;
      case 'who':
        answers.push(`**${p(person.name)}** — ${p(person.role)}. ${p(person.summary)}`);
        break;
    }
  }
  if (answers.length) return [...new Set(answers)].join('\n\n');

  const any = bestChunks(question, lang);
  if (any.length) {
    const c = any[0];
    return `**${c.title}**\n\n${c.text.replace(/ • /g, '\n- ')}`;
  }

  return ar
    ? `لا أملك معلومة عن ذلك في هذا الموقع. يمكنك سؤال الحسن مباشرة عبر [${contact.email}](mailto:${contact.email}) أو [LinkedIn](${contact.linkedin}).`
    : `I don’t have that information on this site. You can ask Alhassan directly at [${contact.email}](mailto:${contact.email}) or on [LinkedIn](${contact.linkedin}).`;
}

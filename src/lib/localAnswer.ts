/**
 * The portfolio assistant. A small model (assistant/model.ts) works out what is being asked,
 * assistant/entities.ts finds what it is about, and the reply is written here from profile.ts and
 * resume.ts only, so it cannot make anything up. Runs in the browser: no server, no API key.
 */
import { buildChunks } from '../data/knowledge';
import {
  categories, certifications, contact, education, experience, notes, person, projects, skills, stats, training,
  type Lang, type Project,
} from '../data/profile';
import { degree, extraSkills, partTime, softSkills } from '../data/resume';
import { classify, cue, normalize, strangers } from './assistant/model';
import { DOMAINS, findEntities, type Entity } from './assistant/entities';
import type { Intent } from './assistant/examples';

/** What the last answer was about, so "what tools did it use?" makes sense as a next question. */
export type Topic = Entity | undefined;
export type Reply = { text: string; topic: Topic };

const isArabic = (s: string) => /[\u0600-\u06FF]/.test(s);
const isTopic = (e: Entity) => e.kind === 'job' || e.kind === 'project' || e.kind === 'training';
const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

/** Intents that are about the person, not about whichever project is mentioned alongside them. */
const REQUESTS: Intent[] = ['contact', 'cv', 'available', 'pricing', 'services', 'why', 'personal', 'thanks', 'greet'];

export function answer(question: string, uiLang: Lang, previous?: Topic): Reply {
  const lang: Lang = isArabic(question) ? 'ar' : /[a-z]/i.test(question) ? 'en' : uiLang;
  const ar = lang === 'ar';
  const p = (v: { en: string; ar: string }) => v[lang];
  const say = (en: string, arabic: string) => (ar ? arabic : en);
  const mail = `[${contact.email}](mailto:${contact.email})`;
  const form = say('[the contact form](#contact)', '[نموذج التواصل](#contact)');

  const { entities, masked } = findEntities(question);
  const guesses = classify(masked);
  const topics = entities.filter(isTopic);
  const tools = entities.filter((e) => e.kind === 'skill' || e.kind === 'unknownSkill');
  const domains = entities.filter((e) => e.kind === 'domain');
  let { intent, p: sure } = guesses[0];
  // A clear word ("workshop", "mobile") outweighs a weak guess.
  const hint = cue(question);
  const limit = hint === 'personal' ? 0.8 : hint === 'training' ? 0.7 : 0.45;
  if (hint && hint !== intent && sure < limit && (!tools.length || hint === 'training') && !intent.startsWith('a_') && intent !== 'off' && intent !== 'goldprice') [intent, sure] = [hint, 0.45];

  const reply = (text: string, topic: Topic = previous): Reply => ({ text, topic });

  /* ---------- building blocks ---------- */

  const jobs = [...experience.map((j) => ({ ...j, note: '' })), { ...partTime, end: null, highlights: [], metrics: undefined, location: undefined, note: 'part-time' }];
  const period = (s: string, e: string | null) => `${s} – ${e ?? say('present', 'حتى الآن')}`;
  const link = (x: Project) => {
    const l = x.links;
    return [
      l.live && `[${say('open it live', 'العرض المباشر')}](${l.live})`,
      l.code && `[${say('source code', 'الكود')}](${l.code})`,
      l.download && `[${say('download', 'تنزيل')}](${l.download})`,
      l.post && `[${say('LinkedIn post', 'منشور LinkedIn')}](${l.post})`,
    ].filter(Boolean).join(' · ');
  };
  const projectLine = (x: Project) => `**${p(x.title)}** — ${p(x.summary)}`;
  const shortLine = (x: Project) => {
    const l = link(x);
    return `**${p(x.title)}**${l ? ` — ${l}` : ''}`;
  };
  const projectList = (items: Project[], title: string) => {
    const shown = [...items].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 7);
    const more = items.length > shown.length ? `\n\n${say(`${items.length} in total; all of them are in [Work](#work).`, `العدد الإجمالي ${items.length}، وكلها في [قسم الأعمال](#work).`)}` : '';
    return `**${title}**\n${list(shown.map(shortLine))}${more}`;
  };

  const contactText = () =>
    `${say('**How to reach him:**', '**طرق التواصل:**')}\n` +
    list([
      `${say('Email', 'البريد')}: ${mail} · [${contact.email2}](mailto:${contact.email2})`,
      ...contact.phones.map((ph) => `${say('Phone', 'هاتف')} (${p(ph.label)}): ${ph.display}`),
      `[WhatsApp](${contact.whatsapp}) · [LinkedIn](${contact.linkedin}) · [GitHub](${contact.github})`,
      say(`Or use ${form}`, `أو استخدم ${form}`),
    ]);

  const unknown = () =>
    reply(
      say(
        `I don’t have that information. I can tell you about his experience, projects, skills, training and how to reach him, or you can ask him directly at ${mail}.`,
        `لا أملك معلومة عن ذلك. يمكنني إخبارك عن خبراته ومشاريعه ومهاراته وتدريباته وطرق التواصل معه، أو اسأله مباشرة عبر ${mail}.`,
      ),
    );

  /* ---------- a named job, project or training ---------- */

  const about = (e: Entity, want: Intent): Reply => {
    if (e.kind === 'project') {
      const x = projects.find((q) => q.id === e.id);
      if (!x) return unknown();
      const title = `**${p(x.title)}**`;
      const l = link(x);
      const cs = x.caseStudy;
      if (want === 'a_tools') return reply(`${title} ${say('was built with', 'بُني باستخدام')}: ${x.stack.join(say(', ', '، '))}.`, e);
      if (want === 'a_link')
        return reply(l ? `${title}: ${l}` : say(`${title} has no public link; it was built for internal use. Details are in [Work](#work).`, `${title} ليس له رابط عام لأنه نظام داخلي. التفاصيل في [قسم الأعمال](#work).`), e);
      if (want === 'a_team')
        return reply(
          x.team
            ? `${say(`Alhassan worked on ${title} with:`, `عمل الحسن على ${title} مع:`)}\n${list(x.team.map((m) => `**${p(m.name)}** — ${p(m.role)}`))}`
            : say(`The site doesn’t name a team for ${title}. You can ask him at ${mail}.`, `لا يذكر الموقع فريق عمل لمشروع ${title}. يمكنك سؤاله عبر ${mail}.`),
          e,
        );
      if (want === 'a_when' && x.context) return reply(`${title}: ${p(x.context)}.`, e);
      if (want === 'a_when') return reply(say(`I don’t have a date for ${title}.`, `لا أملك تاريخاً لمشروع ${title}.`), e);
      if (want === 'a_problem' && cs) return reply(`${title}${x.context ? ` (${p(x.context)})` : ''}\n\n**${say('Problem', 'المشكلة')}:** ${p(cs.problem)}\n\n**${say('Approach', 'الحل')}:** ${p(cs.approach)}`, e);
      const figures = x.metrics?.map((m) => `**${m.value}** ${p(m.label)}`).join(' · ');
      if (want === 'a_outcome' && (cs || figures)) return reply([title, cs && p(cs.outcome), figures].filter(Boolean).join('\n\n'), e);
      return reply(
        [
          `${title}${x.context ? ` (${p(x.context)})` : ''}`,
          p(x.summary),
          cs && `**${say('Result', 'النتيجة')}:** ${p(cs.outcome)}`,
          `**${say('Tools', 'الأدوات')}:** ${x.stack.slice(0, 7).join(say(', ', '، '))}`,
          l,
        ].filter(Boolean).join('\n\n'),
        e,
      );
    }

    if (e.kind === 'job') {
      const j = jobs.find((q) => q.id === e.id);
      if (!j) return unknown();
      const head = `**${p(j.role)}** ${say('at', 'في')} **${p(j.company)}**`;
      const when = period(j.start, j.end);
      if (want === 'a_when') return reply(`${head}: ${when}.`, e);
      const figures = j.metrics?.map((m) => `**${m.value}** ${p(m.label)}`).join(' · ');
      const points = j.highlights.map(p);
      return reply(
        [`${head}${j.location ? `, ${p(j.location)}` : ''} (${when})`, p(j.summary), figures, points.length ? list(points) : '', `${say('More in', 'المزيد في')} [${say('Experience', 'قسم الخبرة')}](#experience).`]
          .filter(Boolean).join('\n\n'),
        e,
      );
    }

    const t = training.find((q) => q.id === e.id);
    if (!t) return unknown();
    const head = `**${p(t.role)}** — **${p(t.org)}**`;
    if (want === 'a_when') return reply(`${head}: ${t.period}.`, e);
    return reply([`${head}, ${p(t.location)} (${t.period})`, p(t.summary), list(t.highlights.map(p))].join('\n\n'), e);
  };

  /* ---------- tools ---------- */

  const uses = (name: string) => {
    const n = normalize(name);
    return projects.filter((x) => x.stack.some((s) => ` ${normalize(s)} `.includes(` ${n} `)));
  };
  const aboutTool = (e: Entity): string => {
    if (e.kind === 'unknownSkill')
      return say(
        `**${e.id}** is not listed among his skills. His strongest tools are ${skills.flatMap((g) => g.core ?? []).slice(0, 5).join(', ')}. For anything else, ask him at ${mail}.`,
        `**${e.id}** غير مذكور ضمن مهاراته. أقوى أدواته: ${skills.flatMap((g) => g.core ?? []).slice(0, 5).join('، ')}. لأي شيء آخر يمكنك سؤاله عبر ${mail}.`,
      );
    if (e.id === 'Cloud')
      return say('Yes. His cloud experience covers **AWS** and **Oracle Cloud (OCI)**, and he is an AWS Certified Machine Learning – Specialty holder (2022).', 'نعم، خبرته السحابية تشمل **AWS** و **Oracle Cloud (OCI)**، وحصل على شهادة AWS Certified Machine Learning – Specialty (2022).');
    const core = skills.some((g) => g.core?.includes(e.id));
    const inToolkit = skills.some((g) => g.items.includes(e.id)) || extraSkills.includes(e.id);
    const used = uses(e.id);
    const first = core
      ? say(`Yes, **${e.id}** is one of his strongest tools.`, `نعم، **${e.id}** من أقوى أدواته.`)
      : inToolkit
        ? say(`Yes, **${e.id}** is part of his toolkit.`, `نعم، **${e.id}** ضمن أدواته.`)
        : say(`Yes, he has used **${e.id}** in his projects.`, `نعم، استخدم **${e.id}** في مشاريعه.`);
    if (!used.length) return first;
    const top = [...used].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 4);
    return `${first} ${say('He used it in:', 'واستخدمه في:')}\n${list(top.map(shortLine))}`;
  };

  /* ---------- everything else ---------- */

  const category = (c: Project['category'][]) => projects.filter((x) => c.includes(x.category));
  const general = (i: Intent): string | null => {
    switch (i) {
      case 'greet':
        return say('Hello! Ask me about Alhassan’s experience, projects, skills, training or how to reach him.', 'أهلاً بك! اسألني عن خبرات الحسن أو مشاريعه أو مهاراته أو تدريباته أو طريقة التواصل معه.');
      case 'thanks':
        return say('You’re welcome! Ask me anything else about Alhassan.', 'العفو! يسعدني أن أجيب عن أي سؤال آخر عن الحسن.');
      case 'bot':
        return say('I’m an automated assistant on Alhassan’s site. I answer from his CV and projects: experience, skills, case studies, training and contact details.', 'أنا مساعد آلي في موقع الحسن، أجيب من سيرته ومشاريعه: الخبرات والمهارات ودراسات الحالة والتدريب وطرق التواصل.');
      case 'who':
        return `**${p(person.name)}** — ${p(person.role)}. ${p(person.summary)}`;
      case 'why':
        return (
          say('**A few reasons, all from his record:**\n', '**أسباب من واقع سجله المهني:**\n') +
          list([
            say(`${stats.years}+ years in data across ${stats.employers} employers in Egypt, Oman and the UAE`, `أكثر من ${stats.years} سنوات خبرة في البيانات مع ${stats.employers} جهات عمل في مصر وعُمان والإمارات`),
            ...experience.filter((j) => j.metrics?.length).slice(0, 3).map((j) => `${p(j.company)}: ${j.metrics!.map((m) => `**${m.value}** ${p(m.label)}`).join(say(', ', '، '))}`),
            say(`${stats.projects} documented projects, from Power BI to live AI systems such as [Lahza](https://lahza-gold.onrender.com/)`, `${stats.projects} مشروعاً موثقاً، من Power BI إلى أنظمة ذكاء اصطناعي تعمل الآن مثل [لحظة](https://lahza-gold.onrender.com/)`),
            say(`He also teaches: ${training.length} training programmes since 2022`, `يدرّب أيضاً: ${training.length} برامج تدريبية منذ 2022`),
          ]) +
          `\n\n${say(`Talk to him through ${form}.`, `تحدث معه عبر ${form}.`)}`
        );
      case 'contact':
        return contactText();
      case 'cv':
        return say(`You can download his CV [here](${contact.cv}).`, `يمكنك تحميل سيرته الذاتية من [هنا](${contact.cv}).`);
      case 'current': {
        const j = experience.find((q) => q.end === null) ?? experience[0];
        return say(
          `He is currently **${p(j.role)}** at **${p(j.company)}** (${p(j.location)}), since ${j.start}. ${p(j.summary)}\n\nAlongside it, he works part-time as an Oracle APEX & PL/SQL developer at **${p(partTime.company)}**.`,
          `يعمل حالياً **${p(j.role)}** في **${p(j.company)}** (${p(j.location)}) منذ ${j.start}. ${p(j.summary)}\n\nوإلى جانب ذلك يعمل بدوام جزئي مطوّر Oracle APEX و PL/SQL في **${p(partTime.company)}**.`,
        );
      }
      case 'experience':
      case 'a_when':
        return (
          say(`**${stats.years}+ years of experience:**\n`, `**أكثر من ${stats.years} سنوات خبرة:**\n`) +
          list(jobs.map((j) => `**${p(j.company)}** — ${p(j.role)} (${period(j.start, j.end)})`))
        );
      case 'years':
        return say(`**${stats.years}+ years** in data, since ${person.careerStartYear}, with ${stats.employers} employers.`, `أكثر من **${stats.years} سنوات** في مجال البيانات منذ ${person.careerStartYear}، مع ${stats.employers} جهات عمل.`);
      case 'sectors':
        return say('**Industries he has worked in:**\n', '**القطاعات التي عمل بها:**\n') + list([...experience.map((j) => `${p(j.sector)} — ${p(j.company)}`), say('Banking software — Etqan Tech × Wahda Bank', 'البرمجيات البنكية — إتقان تِك × مصرف الوحدة')]);
      case 'countries':
        return say('He has worked in **Egypt**, **Oman** and the **UAE**, and built the Kangaroo Soft system for a bank in **Libya**.', 'عمل في **مصر** و**عُمان** و**الإمارات**، وبنى نظام Kangaroo Soft لمصرف في **ليبيا**.');
      case 'training':
        return (
          say(`Yes, he trains teams and individuals. ${training.length} programmes since 2022:\n`, `نعم، يدرّب الفرق والأفراد. ${training.length} برامج تدريبية منذ 2022:\n`) +
          list(training.map((t) => `**${p(t.org)}** — ${p(t.role)} (${t.period})`)) +
          `\n\n${say(`To arrange a session, use ${form}.`, `لترتيب تدريب استخدم ${form}.`)}`
        );
      case 'skills':
      case 'a_tools':
      case 'skillcheck':
        return `${say('**Strongest in:**', '**الأقوى في:**')} ${skills.flatMap((g) => g.core ?? []).join(say(', ', '، '))}.\n\n${list([...skills.map((g) => `${p(g.group)}: ${g.items.join(', ')}`), `${say('Also', 'وأيضاً')}: ${extraSkills.slice(0, 7).join(', ')}`])}`;
      case 'soft':
        return p(softSkills);
      case 'education':
        return list([
          `**${p(education[1].title)}** — ${p(degree.school)} (${degree.years})`,
          `**${p(education[0].title)}** — ${p(education[0].school)} (${education[0].year})`,
          ...degree.graduation.map(p),
        ]);
      case 'certs':
        return say('**Certifications:**\n', '**الشهادات:**\n') + list(certifications.map((c) => `${p(c.name)} — ${p(c.issuer)} (${c.year})`));
      case 'projects':
      case 'a_detail':
      case 'a_link':
      case 'a_outcome':
      case 'a_problem':
      case 'a_team':
        return (
          say(`${projects.length} projects are documented. The highlights:\n`, `وثّق ${projects.length} مشروعاً، أبرزها:\n`) +
          list(projects.filter((x) => x.featured).map(projectLine)) +
          `\n\n${say('All of them are in [Work](#work).', 'وكلها في [قسم الأعمال](#work).')}`
        );
      case 'bi':
        return projectList(projects.filter((x) => x.category === 'bi' || x.stack.includes('Power BI')), say('Power BI & dashboard work', 'أعمال Power BI ولوحات المعلومات'));
      case 'ml':
        return projectList(category(['ml', 'dl']), say('Machine learning & AI projects', 'مشاريع تعلم الآلة والذكاء الاصطناعي'));
      case 'auto':
        return projectList([...category(['automation']), ...projects.filter((x) => x.id === 'lahza-gold')], say('Automation & AI agents', 'الأتمتة ووكلاء الذكاء الاصطناعي'));
      case 'de':
        return projectList(category(['data-eng']), p(categories['data-eng'])) + `\n\n${say('He also builds ETL and databases with', 'ويبني أيضاً ETL وقواعد بيانات باستخدام')} SQL Server, SSIS, PostgreSQL.`;
      case 'location':
        return say(`He is based in **${p(person.location)}** and is originally from ${p(person.origin)}. For remote, on-site or travel arrangements, ask him through ${form}.`, `يقيم في **${p(person.location)}**، وأصله من ${p(person.origin)}. لترتيبات العمل عن بُعد أو الحضور أو السفر، اسأله عبر ${form}.`);
      case 'languages':
        return `${p(person.languages)}.`;
      case 'available':
        return `${p(person.availability)} ${say(`Send him a short brief through ${form}.`, `أرسل له وصفاً مختصراً عبر ${form}.`)}\n\n${contactText()}`;
      case 'services':
        return (
          say('**He can help with:**\n', '**يمكنه مساعدتك في:**\n') +
          list([
            say('Power BI dashboards and data modelling', 'لوحات Power BI ونمذجة البيانات'),
            say('Data analysis, SQL databases and data pipelines', 'تحليل البيانات وقواعد SQL وخطوط البيانات'),
            say('Machine learning and forecasting models', 'نماذج تعلم الآلة والتنبؤ'),
            say('Automation and AI agents with n8n and Python', 'الأتمتة ووكلاء الذكاء الاصطناعي باستخدام n8n و Python'),
            say('Oracle APEX and PL/SQL business systems', 'أنظمة الأعمال باستخدام Oracle APEX و PL/SQL'),
            say('Corporate training in Power BI, data and AI', 'التدريب المؤسسي على Power BI والبيانات والذكاء الاصطناعي'),
          ]) +
          `\n\n${say(`Tell him what you need through ${form}.`, `أخبره بما تحتاجه عبر ${form}.`)}`
        );
      case 'pricing':
        return say(
          `Rates and salary aren’t published because they depend on the role and scope. Send a short brief through ${form} or ${mail} and he’ll reply with details.`,
          `الأسعار والراتب غير منشورة لأنها تعتمد على طبيعة العمل وحجمه. أرسل وصفاً مختصراً عبر ${form} أو ${mail} وسيرد عليك بالتفاصيل.`,
        );
      case 'approach':
        return p(person.approach);
      case 'notes':
        return say('**Recent posts:**\n', '**أحدث المنشورات:**\n') + list(notes.slice(0, 4).map((n) => `${p(n.title)} (${n.date})`)) + `\n\n${say('More in [Notes](#notes).', 'المزيد في [قسم الملاحظات](#notes).')}`;
      case 'personal':
        return say(`I don’t have personal details like that; I only answer about his work. You can reach him at ${mail}.`, `لا أملك تفاصيل شخصية كهذه، فأنا أجيب فقط عن عمله. يمكنك التواصل معه عبر ${mail}.`);
      case 'goldprice':
        return say('Live gold prices are on his project [Lahza](https://lahza-gold.onrender.com/). It is an analytical tool, not investment advice.', 'أسعار الذهب المباشرة في مشروعه [لحظة](https://lahza-gold.onrender.com/). وهو أداة تحليلية وليس نصيحة استثمارية.');
      case 'off':
        return say(`I only answer questions about Alhassan and his work. Try asking about his projects, skills or experience.`, `أجيب فقط عن الأسئلة المتعلقة بالحسن وعمله. جرّب السؤال عن مشاريعه أو مهاراته أو خبراته.`);
      default:
        return null;
    }
  };

  /* ---------- decide ---------- */

  if (intent === 'who' && strangers(masked).length >= 2) return reply(general('off')!);
  if (intent === 'training' && (hint === 'training' || guesses[0].intent === 'training') && /child|kids|junior|اطفال|أطفال|ناشئ/i.test(question)) return about({ kind: 'training', id: 'iti-juniors' }, 'a_detail');

  const confident = sure >= 0.3;
  if (confident && intent === 'goldprice') return reply(general('goldprice')!, { kind: 'project', id: 'lahza-gold' });
  if (sure >= 0.4 && (intent === 'off' || intent === 'personal')) return reply(general(intent)!);

  if (topics.length) {
    if (sure >= 0.5 && REQUESTS.includes(intent)) return reply(general(intent)!, topics[0]);
    // "Did he train at NCSI?" is about the training there, not the job.
    if (intent === 'training' && topics[0].id === 'ncsi') return about({ kind: 'training', id: 'ncsi-training' }, 'a_detail');
    return about(topics[0], intent);
  }

  if (tools.length) {
    const keep: Intent[] = [...REQUESTS, 'training', 'certs'];
    if (sure >= 0.4 && keep.includes(intent)) return reply(general(intent)!);
    if (hint === 'training') return reply(general('training')!);
    if (intent === 'bi' && tools.some((t) => t.id === 'Power BI')) return reply(general('bi')!);
    if ((intent === 'projects' || intent === 'bi' || intent === 'a_detail') && tools[0].kind === 'skill') {
      const used = uses(tools[0].id);
      if (used.length) return reply(projectList(used, say(`Projects using ${tools[0].id}`, `مشاريع استخدم فيها ${tools[0].id}`)));
    }
    return reply(tools.slice(0, 3).map(aboutTool).join('\n\n'));
  }

  if (domains.length && !(sure >= 0.5 && REQUESTS.includes(intent))) {
    const found = DOMAINS[domains[0].id];
    const lines = found.map((e) => {
      if (e.kind === 'project') return shortLine(projects.find((x) => x.id === e.id)!);
      if (e.kind === 'training') {
        const t = training.find((x) => x.id === e.id)!;
        return `**${p(t.org)}** — ${p(t.role)} (${t.period})`;
      }
      const j = jobs.find((x) => x.id === e.id)!;
      return `**${p(j.company)}** — ${p(j.role)} (${period(j.start, j.end)})`;
    });
    return reply(`${say('Yes, his related work:', 'نعم، من أعماله في هذا المجال:')}\n${list(lines)}`, found[0]);
  }

  // A follow-up about the last thing discussed.
  if (previous && confident && intent.startsWith('a_')) return about(previous, intent);

  if (confident) {
    const second = guesses[1];
    const main = general(intent)!;
    const joins = /\s(and|و)\s|،|,|\?.+|؟.+| و/.test(question);
    if (joins && second.p >= 0.25 && !['off', 'personal'].includes(second.intent)) return reply([...new Set([main, general(second.intent)!])].join('\n\n'));
    return reply(main);
  }

  // Not sure: look for a sentence on the site that covers most of the question's own words.
  const hit = search(question, lang);
  if (hit) return reply(hit);
  return hint ? reply(general(hint)!) : unknown();
}

const STOP = new Set(
  'the a an is are was were of to in on for and or with what which who how does did do he his him about me tell you your can could please show give any has have from at by this that it its i my there been alhassan gamal في من على عن ما ماذا هل هو له لديه كيف الى او ثم مع هذا هذه التي الذي كم اي انا ممكن لو عنده عند ايه اللي ده دي بتاع بتاعه الحسن جمال'
    .split(' ').map(normalize),
);

function search(question: string, lang: Lang): string | null {
  const words = normalize(question).split(' ').filter((w) => w.length > 2 && !STOP.has(w));
  if (words.length < 2) return null;
  let best: { score: number; text: string } | null = null;
  for (const c of buildChunks(lang)) {
    for (const s of c.text.split(/(?<=[.!?؟])\s+|\s*•\s*/)) {
      const bag = new Set(normalize(s).split(' '));
      const score = words.filter((w) => bag.has(w)).length / words.length;
      if (score >= 0.6 && (!best || score > best.score)) best = { score, text: `**${c.title}**\n\n${s.trim()}` };
    }
  }
  return best?.text ?? null;
}

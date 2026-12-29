/**
 * Finds the job, project, training, tool or industry a question names, in English, Arabic or
 * Arabic spelling of English names, with small typos allowed. New entries in profile.ts are
 * picked up by their title automatically; ALIASES only adds the other ways people say them.
 */
import { experience, projects, skills, training } from '../../data/profile';
import { extraSkills } from '../../data/resume';
import { distance, normalize } from './model';

export type Kind = 'job' | 'project' | 'training' | 'skill' | 'unknownSkill' | 'domain';
export type Entity = { kind: Kind; id: string };

const ALIASES: Record<string, string> = {
  // jobs
  'job:saipem': 'saipem|سايبم|سايبيم|سايبام',
  'job:ncsi': 'ncsi|national centre for statistics|national center for statistics|statistics centre|statistics center|المركز الوطني للاحصاء والمعلومات|المركز الوطني للاحصاء|المركز الوطني|مركز الاحصاء',
  'job:systems-egypt': 'systems egypt|سيستمز ايجيبت|سيستمز',
  'job:tamkeen': 'al ahly tamkeen|ahly tamkeen|alahly tamkeen|tamkeen|الاهلي تمكين|تمكين',
  'job:fresh': 'fresh electric|fresh|فريش اليكتريك|فريش الكتريك|فريش',
  'job:etqan': 'etqan tech|etqan|itqan|اتقان تك|اتقان',
  // training
  'training:sig': 'smart investment gateway|sig|بوابه الاستثمار الذكي|بوابه الاستثمار',
  'training:ncsi-training': 'ministry of social development|social development|وزاره التنميه الاجتماعيه|التنميه الاجتماعيه',
  'training:salamair': 'salam air|salamair|طيران السلام|سلام اير|talent arabia',
  'training:samsung': 'samsung innovation campus|samsung|سامسونج|سامسونغ',
  'training:machinfy': 'machinfy|ماشينفاي|ماشينفي',
  'training:array': 'array|اراي',
  'training:iti-juniors': 'iti juniors|juniors|ناشيين|scratch',
  // projects
  'project:kangaroo-soft': 'kangaroo soft|kangaroo|kangroo|kangro|cheque printing|cheque system|cheque|cheques|check printing|wahda bank|wahda|كانجارو|كنجارو|كانغرو|كنغر|مصرف الوحده|بنك الوحده|طباعه الصكوك|الصكوك|الشيكات|صكوك|شيكات',
  'project:lahza-gold': 'lahza gold|lahza|gold price tracker|gold project|gold forecast|gold tracker|gold app|gold site|gold bot|gold|لحظه بلحظه|لحظه|توقع الذهب|توقع الدهب|الذهب|الدهب|دهب|ذهب',
  'project:women-oman': 'women in oman|women in the sultanate of oman|women report|women dashboard|omani women|women|المراه في سلطنه عمان|المراه في عمان|المراه',
  'project:population-clock': 'population clock|population|الساعه السكانيه|السكانيه|السكان',
  'project:opinion-survey': 'opinion survey|opinion surveys|public opinion|survey system|survey|surveys|قياس الراي العام|الراي العام|استطلاعات|استطلاع',
  'project:ai-hunter': 'ai hunter|job search agent|job hunter|job agent|صايد الوظايف|البحث عن الوظايف',
  'project:tadabbur': 'tadabbur|tadabur|quran platform|quran|تدبر|القران',
  'project:asl': 'sign language|asl|لغه الاشاره|الاشاره',
  'project:colorization': 'image colorization|colorization|colourisation|colorize|تلوين الصور|تلوين',
  'project:distracted-driver': 'distracted driver|driver detection|distracted|تشتت السايق|السايق',
  'project:head-pose': 'head pose|وضعيه الراس',
  'project:energy': 'appliance energy|energy prediction|energy consumption|استهلاك الطاقه|طاقه الاجهزه',
  'project:segmentation': 'customer segmentation|segmentation|تقسيم العملاء',
  'project:wuzzuf': 'wuzzuf|وظف',
  'project:forbes': 'forbes|billionaires|فوربس|مليارديرات',
  'project:bmw': 'bmw|بي ام دبليو',
  'project:car-rental': 'car rental|تاجير السيارات|تاجير سيارات',
  'project:travel': 'travel agency|وكاله السفر',
  'project:hospital-er': 'hospital emergency|emergency room|hospital|المستشفي|مستشفي',
  'project:it-service': 'it service|جوده خدمات تقنيه المعلومات',
  'project:lamborghini': 'lamborghini|لامبورجيني|لامبورغيني',
  'project:weather-bot': 'weather bot|weather notification|بوت الطقس|بوت تنبيهات الطقس',
  'project:lunch-agent': 'lunch agent|lunch suggestion|lunch|اقتراح الوجبات',
  'project:flight': 'flight reservation|حجز الطيران',
  'project:bank': 'bank management system|نظام اداره بنكي',
  'project:matlab': 'image processing in matlab',
  // tools: other spellings
  'skill:Python': 'python|بايثون|بايثن',
  'skill:SQL': 'sql|اس كيو ال|سيكوال',
  'skill:R': 'r language|r programming|لغه r',
  'skill:C++': 'c++|cpp|سي بلس بلس',
  'skill:Java': 'java|جافا',
  'skill:JavaScript': 'javascript|js|جافا سكريبت|جافاسكريبت',
  'skill:Power BI': 'power bi|powerbi|power pi|باور بي اي|باور بي آي|باور بى اى|باوربي اي|باور بي',
  'skill:Tableau': 'tableau|تابلوه|تابلو',
  'skill:Excel': 'excel|اكسل|اكسيل',
  'skill:Plotly / Dash': 'plotly|dash',
  'skill:D3.js': 'd3|d3 js',
  'skill:scikit-learn': 'scikit learn|sklearn|scikit',
  'skill:TensorFlow': 'tensorflow|tensor flow|تنسور فلو',
  'skill:PyTorch': 'pytorch|torch',
  'skill:OpenCV': 'opencv|open cv',
  'skill:SQL Server': 'sql server|mssql|t sql',
  'skill:PostgreSQL': 'postgresql|postgres',
  'skill:MongoDB': 'mongodb|mongo',
  'skill:BigQuery': 'bigquery|big query',
  'skill:Apache Spark': 'apache spark|spark|pyspark|سبارك',
  'skill:Gemini API': 'gemini|جيميني',
  'skill:Telegram API': 'telegram api|telegram bot',
  'skill:AWS': 'aws|amazon web services|امازون',
  'skill:Oracle APEX': 'oracle apex|apex|اوراكل ابيكس|اوراكل ايبكس|ابيكس|ايبكس',
  'skill:Oracle Database': 'oracle database|oracle db|oracle|اوراكل',
  'skill:Oracle Cloud': 'oracle cloud|oci',
  'skill:PL/SQL': 'pl sql|plsql',
  'skill:n8n': 'n8n|ان ايت ان',
  'skill:HTML': 'html',
  'skill:CSS': 'css',
  'skill:Linux': 'linux|لينكس|لينوكس',
  'skill:Windows': 'windows|ويندوز',
  'skill:Cloud': 'cloud|كلاود|سحابه|السحابيه',
  // industries
  'domain:energy': 'oil and gas|oil gas|oil|petroleum|النفط والغاز|النفط|البترول|بترول|نفط',
  'domain:banking': 'banking|banks|bank|finance|financial|fintech|microfinance|البنوك|بنوك|بنك|البنك|بنكي|بنكيه|مصرفي|ماليه|التمويل|تمويل',
  'domain:health': 'healthcare|health care|medical|health|الصحه|الصحي|طبي|طبيه',
  'domain:government': 'government|public sector|governmental|حكومه|حكومي|حكوميه|القطاع الحكومي',
  'domain:retail': 'retail|e commerce|ecommerce|sales data|marketing|تجزيه|التجزيه|مبيعات|تسويق',
  'domain:aviation': 'aviation|airline|airlines|طيران',
  'domain:automotive': 'cars|automotive|car|السيارات|سيارات|عربيات|العربيات',
  'domain:media': 'media|journalism|journalists|اعلام|صحافه|صحفيين',
};

/** Known tools he does not list: named so the assistant can say so plainly instead of guessing. */
const NOT_LISTED = (
  'kubernetes|k8s|كوبرنيتس|sap|ساب|salesforce|looker|qlik|qlikview|snowflake|databricks|dbt|hadoop|hive|kafka|azure|ازور|gcp|google cloud|terraform|jenkins|' +
  'angular|vue|svelte|next js|nextjs|node js|nodejs|django|laravel|php|ruby|golang|rust|swift|kotlin|flutter|فلاتر|dart|scala|sas|spss|stata|power apps|powerapps|' +
  'c#|net core|dotnet|langchain|llamaindex|hugging face|redis|elasticsearch|cassandra|firebase|wordpress|ووردبريس|shopify|photoshop|فوتوشوب|figma|فيجما|autocad|اوتوكاد|solidity|blockchain|بلوكتشين|unity|odoo|اودو|zapier|make com|uipath'
).split('|');

export const DOMAINS: Record<string, Entity[]> = {
  energy: [{ kind: 'job', id: 'saipem' }],
  banking: [{ kind: 'project', id: 'kangaroo-soft' }, { kind: 'job', id: 'etqan' }, { kind: 'job', id: 'tamkeen' }],
  health: [{ kind: 'project', id: 'hospital-er' }],
  government: [{ kind: 'job', id: 'ncsi' }, { kind: 'training', id: 'ncsi-training' }, { kind: 'project', id: 'women-oman' }],
  retail: [{ kind: 'job', id: 'fresh' }, { kind: 'project', id: 'segmentation' }, { kind: 'project', id: 'bmw' }],
  aviation: [{ kind: 'training', id: 'salamair' }],
  automotive: [{ kind: 'project', id: 'bmw' }, { kind: 'project', id: 'car-rental' }, { kind: 'project', id: 'lamborghini' }, { kind: 'project', id: 'distracted-driver' }],
  media: [{ kind: 'training', id: 'sig' }],
};

type Alias = { words: string[]; entity: Entity };
let aliases: Alias[] | undefined;

function build(): Alias[] {
  const map = new Map<string, Entity>();
  const put = (text: string, entity: Entity) => {
    const n = normalize(text);
    if (n && !map.has(n)) map.set(n, entity);
  };
  for (const [key, list] of Object.entries(ALIASES)) {
    const at = key.indexOf(':');
    const entity = { kind: key.slice(0, at) as Kind, id: key.slice(at + 1) };
    list.split('|').forEach((a) => put(a, entity));
  }
  for (const p of projects)
    for (const title of [p.title.en, p.title.ar]) {
      put(title, { kind: 'project', id: p.id });
      put(title.split('—')[0], { kind: 'project', id: p.id });
    }
  for (const j of experience) for (const n of [j.company.en, j.company.ar]) put(n.replace(/\(.*?\)/g, ''), { kind: 'job', id: j.id });
  for (const t of training) for (const n of [t.org.en, t.org.ar]) put(n.replace(/\(.*?\)/g, ''), { kind: 'training', id: t.id });
  // "R" alone is too short to trust; it only counts through its aliases above.
  for (const s of [...skills.flatMap((g) => g.items), ...extraSkills]) if (s.length > 1) put(s, { kind: 'skill', id: s });
  for (const s of new Set(projects.flatMap((p) => p.stack))) if (s.length > 1) put(s, { kind: 'skill', id: s });
  for (const s of NOT_LISTED) put(s, { kind: 'unknownSkill', id: s });
  return [...map].map(([text, entity]) => ({ words: text.split(' '), entity })).sort((a, b) => b.words.length - a.words.length || b.words.join('').length - a.words.join('').length);
}

const PREFIX = /^(وال|بال|فال|كال|لل|ال|و|ب|ل|ف)(?=.{3,})/;
const stem = (w: string) => w.replace(PREFIX, '');

function same(word: string, alias: string) {
  if (word === alias) return true;
  const arabic = /[\u0600-\u06FF]/.test(alias);
  const a = arabic ? stem(word) : word;
  const b = arabic ? stem(alias) : alias;
  if (a === b) return true;
  // Typos: long words only, same first letter.
  return a[0] === b[0] && b.length >= 6 && a.length >= 5 && distance(a, b) <= 1;
}

export function findEntities(question: string): { entities: Entity[]; masked: string } {
  aliases ??= build();
  let words = normalize(question).split(' ').filter(Boolean);
  const entities: Entity[] = [];
  for (const { words: alias, entity } of aliases) {
    for (let i = 0; i + alias.length <= words.length; i++) {
      if (!alias.every((a, k) => same(words[i + k], a))) continue;
      if (!entities.some((e) => e.kind === entity.kind && e.id === entity.id)) entities.push(entity);
      const mask = entity.kind === 'skill' || entity.kind === 'unknownSkill' || entity.kind === 'domain' ? 'xskill' : 'xent';
      words = [...words.slice(0, i), mask, ...words.slice(i + alias.length)];
    }
  }
  return { entities, masked: words.join(' ') };
}

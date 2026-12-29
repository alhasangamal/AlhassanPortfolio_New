/**
 * A small text classifier: TF-IDF over words, word pairs and letter groups, with a softmax layer
 * on top. It trains in the visitor's browser from examples.ts the first time it is needed, so
 * there is no server, API key or model file, and it can never fall out of step with the examples.
 */
import { EXAMPLES, type Intent } from './examples';

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics + tatweel
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{N}+#\s]/gu, ' ')
    .replace(/(\p{L})\1{2,}/gu, '$1') // "hiiii" → "hi"
    .replace(/\s+/g, ' ')
    .trim();
}

/** Edit distance with swapped neighbours counted once; stops caring above 2. */
export function distance(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

const isMask = (w: string) => w === 'xent' || w === 'xskill';

function features(text: string): Map<string, number> {
  const f = new Map<string, number>();
  const add = (k: string, v: number) => f.set(k, (f.get(k) ?? 0) + v);
  const words = normalize(text).split(' ').filter(Boolean);
  words.forEach((w, i) => {
    add(`w:${w}`, 1);
    add(`b:${words[i - 1] ?? '^'} ${w}`, 0.6);
    if (isMask(w)) return;
    const padded = ` ${w} `;
    for (let n = 3; n <= 4; n++) for (let k = 0; k + n <= padded.length; k++) add(`c:${padded.slice(k, k + n)}`, 0.35);
  });
  add(`b:${words[words.length - 1] ?? ''} $`, 0.4);
  return f;
}

type Model = { classes: Intent[]; idf: Map<string, number>; index: Map<string, number>; W: Float32Array[]; vocab: Set<string>; maxIdf: number };
let cached: Model | undefined;

type Vec = [number, number][];
function vectorise(text: string, m: Pick<Model, 'idf' | 'index' | 'maxIdf'>): Vec {
  const out: Vec = [];
  let norm = 0;
  for (const [k, v] of features(text)) {
    const w = v * (m.idf.get(k) ?? m.maxIdf);
    norm += w * w; // unknown features still count, so nonsense gets a weak score
    const i = m.index.get(k);
    if (i !== undefined) out.push([i, w]);
  }
  norm = Math.sqrt(norm) || 1;
  return out.map(([i, w]) => [i, w / norm]);
}

function scores(x: Vec, W: Float32Array[]) {
  const z = W.map((w) => x.reduce((s, [i, v]) => s + w[i] * v, w[w.length - 1]));
  const top = Math.max(...z);
  const e = z.map((v) => Math.exp(v - top));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / sum);
}

function train(): Model {
  const classes = Object.keys(EXAMPLES) as Intent[];
  const rows = classes.flatMap((c, y) => EXAMPLES[c].split('\n').map((text) => ({ text, y })));
  const df = new Map<string, number>();
  const vocab = new Set<string>();
  for (const r of rows) {
    for (const k of features(r.text).keys()) df.set(k, (df.get(k) ?? 0) + 1);
    normalize(r.text).split(' ').forEach((w) => vocab.add(w));
  }
  const index = new Map([...df.keys()].map((k, i) => [k, i]));
  const idf = new Map([...df].map(([k, n]) => [k, Math.log((rows.length + 1) / (n + 1)) + 1]));
  const maxIdf = Math.log(rows.length + 1) + 1;
  const base = { idf, index, maxIdf };
  const data = rows.map((r) => ({ x: vectorise(r.text, base), y: r.y }));
  const W = classes.map(() => new Float32Array(index.size + 1));

  // Plain SGD with a fixed shuffle, so every visitor gets exactly the same model.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let epoch = 0; epoch < 30; epoch++) {
    const lr = 4 / (1 + epoch * 0.12);
    for (let i = data.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [data[i], data[j]] = [data[j], data[i]];
    }
    for (const { x, y } of data) {
      const p = scores(x, W);
      for (let c = 0; c < W.length; c++) {
        const g = p[c] - (c === y ? 1 : 0);
        if (Math.abs(g) < 0.002) continue;
        for (const [i, v] of x) W[c][i] -= lr * g * v;
        W[c][W[c].length - 1] -= lr * g * 0.02;
      }
    }
  }
  return { classes, W, vocab, ...base };
}

export const getModel = () => (cached ??= train());

/** Fix a likely typo when the word is unknown and one known word is a letter or two away. */
function correct(w: string, vocab: Set<string>) {
  if (w.length < 5 || vocab.has(w) || isMask(w)) return w;
  let best = w;
  let bestD = w.length >= 8 ? 3 : 2;
  for (const v of vocab) {
    if (v[0] !== w[0] || v.length < 4) continue;
    const d = distance(w, v);
    if (d < bestD) [best, bestD] = [v, d];
  }
  return best;
}

export type Guess = { intent: Intent; p: number };

export function classify(text: string): Guess[] {
  const m = getModel();
  const fixed = normalize(text).split(' ').map((w) => correct(w, m.vocab)).join(' ');
  return scores(vectorise(fixed, m), m.W)
    .map((p, i) => ({ intent: m.classes[i], p }))
    .sort((a, b) => b.p - a.p);
}

/** Words that settle it when the classifier is torn between similar intents. First match wins. */
const CUES: [Intent, string][] = [
  ['personal', 'married|wife|age|religion|muslim|christian|politics|متجوز|متزوج|مرتبط|عمره|ديانته|مسلم|مسيحي'],
  ['pricing', 'price|prices|pricing|cost|costs|charge|rate|rates|salary|budget|fee|fees|quote|ballpark|expensive|سعر|اسعار|تكلفه|بكام|راتب|مرتب|اجر|ميزانيه'],
  ['cv', 'cv|resume|سي في|سيره|السيره'],
  ['contact', 'contact|email|mail|phone|mobile|number|whatsapp|call|reach|message|linkedin|ايميل|تليفون|موبايل|رقم|واتس|واتساب|تواصل|اتواصل|اكلمه'],
  ['training', 'train|training|trained|teach|teaching|taught|course|courses|workshop|workshops|trainer|تدريب|ادرب|يدرب|درب|كورس|كورسات|دوره|دورات|ورشه|ورش|مدرب'],
  ['certs', 'certificate|certificates|certified|certification|certifications|شهاده|شهادات|شهاداته|معتمد'],
  ['education', 'university|degree|study|studied|graduate|graduated|college|education|جامعه|كليه|خريج|اتخرج|درس|مؤهل|تعليم'],
  ['available', 'hire|hiring|available|freelance|contract|vacancy|recruit|متاح|توظيف|اوظف|فريلانس|فاضي|احتاج|محتاج'],
  ['bi', 'dashboard|dashboards|report|reports|داشبورد|لوحات|لوحه|تقارير|تقرير'],
  ['auto', 'automate|automation|bot|bots|agent|agents|اتمته|بوت|بوتات'],
  ['ml', 'ai|deep learning|model|models|machine|prediction|predict|forecast|ذكاء|موديل|موديلات|نموذج|تنبوء'],
  ['de', 'scrape|scraping|pipeline|pipelines|etl|database|databases|سحب|قاعده|قواعد'],
  ['languages', 'speak|speaks|english|arabic|fluent|انجليزي|الانجليزيه|عربي|لغات'],
  ['location', 'live|lives|based|located|country|city|relocate|remote|travel|يسافر|oman|egypt|dubai|uae|emirates|abu dhabi|ابو ظبي|فين|ساكن|عايش|مقيم|بلد|عمان|مصر|دبي|الامارات|ريموت'],
  ['projects', 'project|projects|portfolio|built|build|مشروع|مشاريع|اعمال|اعماله'],
  ['experience', 'company|companies|worked|employers|experience|career|jobs|شركه|شركات|اشتغل|خبره|خبراته|وظايف'],
  ['skills', 'skill|skills|tool|tools|technologies|software|مهارات|مهاراته|ادوات|برامج'],
  ['why', 'better|unique|best|احسن|افضل|special|different|strengths|يميزه|مميز|نختاره'],
  ['who', 'candidate|overview|summary|bio|profile|background|نبذه|عرفني|المرشح'],
];

export function cue(text: string): Intent | null {
  const m = getModel();
  const words = new Set(normalize(text).split(' ').flatMap((w) => [w, correct(w, m.vocab), w.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3,})/, '')]));
  const whole = ` ${normalize(text)} `;
  return CUES.find(([, list]) => list.split('|').map(normalize).some((c) => (c.includes(' ') ? whole.includes(` ${c} `) : words.has(c))))?.[0] ?? null;
}

/** Words the model has never seen: "tell me about Elon Musk" is about someone else. */
export function strangers(text: string) {
  const m = getModel();
  return normalize(text).split(' ').filter((w) => w.length > 3 && !isMask(w) && !m.vocab.has(correct(w, m.vocab)));
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type Ref } from 'react';
import { useLang } from '../i18n';
import { categories, diveCases, experience, person, projects, type L, type Project } from '../data/profile';
import ProjectDialog from './ProjectDialog';
import { LogoMark } from './Logo';
import './dive.css';

/* "Laptop Dive" hero — design notes in docs/hero-brief.md */

const T = {
  t1: { en: 'my profile', ar: 'ملفي' },
  t2: { en: 'case studies', ar: 'دراسات الحالة' },
  t3: { en: 'experience', ar: 'الخبرة' },
  t4: { en: 'let’s talk', ar: 'لنتحدث' },
  lang: { en: 'العربية', ar: 'English' },
  hint: { en: 'scroll to dive into my work', ar: 'مرّر لتغوص في أعمالي' },
  skip: { en: 'or skip to the full profile ↓', ar: 'أو انتقل إلى الملف الكامل ↓' },
  script: { en: 'Data Science & AI', ar: 'علم البيانات والذكاء الاصطناعي' },
  prev1: { en: 'previous', ar: 'الحالة' },
  prev2: { en: 'case', ar: 'السابقة' },
  next1: { en: 'next', ar: 'الحالة' },
  next2: { en: 'case', ar: 'التالية' },
  read: { en: 'read the case study', ar: 'اقرأ دراسة الحالة' },
  live: { en: 'open live ↗', ar: 'العرض المباشر ↗' },
  post: { en: 'LinkedIn post ↗', ar: 'منشور LinkedIn ↗' },
  leave: { en: 'full profile ↓', ar: 'الملف الكامل ↓' },
} satisfies Record<string, L>;

type Mode = 'hero' | 'case';
type Pose = { cx: number; cy: number; k: number };
type FramePose = { x: number; y: number; s: number };

const LAP_W = 1120;
const LAP_H = 684;
const PUSH = 1.9;
const EASE = 'cubic-bezier(.2,.8,.2,1)';
const GLIDE = 'cubic-bezier(.65,0,.35,1)';
const OUT = 'cubic-bezier(.5,0,.75,0)';
const SPRING = 'cubic-bezier(.3,1.5,.5,1)';
const ROT_HERO: [number, number, number] = [7, 17, -4];
const ROT_MID: [number, number, number] = [-10, -14, 5];
const ROT_CASE: [number, number, number] = [0, 0, 0];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reduced() ? 0 : ms));
const frames2 = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

function play(el: Element | null | undefined, kf: Keyframe[], o: KeyframeAnimationOptions) {
  if (!el) return Promise.resolve();
  const a = el.animate(kf, reduced() ? { ...o, duration: 0, delay: 0 } : { easing: EASE, ...o });
  return a.finished.then(
    () => a,
    () => a,
  );
}
const clear = (el: Element | null | undefined) => el?.getAnimations().forEach((a) => a.cancel());

const frameTf = (f: FramePose) => `translate(${f.x}px, ${f.y}px) scale(${f.s})`;
const lapTf = (p: Pose, r: [number, number, number]) =>
  `translate(${p.cx - LAP_W / 2}px, ${p.cy - LAP_H / 2}px) scale(${p.k}) rotateX(${r[0]}deg) rotateY(${r[1]}deg) rotateZ(${r[2]}deg)`;

type Geo = {
  mobile: boolean;
  n: number;
  frame: FramePose;
  pushed: FramePose;
  lapHero: Pose;
  lapCase: Pose;
  lapMid: Pose;
  wm: { left: number; width: number };
  badgeLeft: number;
  scriptLeft: number;
};

function geometry(W: number, H: number, ticketH: number, descH: number): Geo {
  const mobile = W <= 820;
  const n = mobile ? W / 430 : Math.min(W / 1440, H / 900);
  let frame: FramePose;
  let lapHero: Pose;
  let lapCase: Pose;
  let wm = { left: 14, width: 1412 };
  let badgeLeft = 1070;
  let scriptLeft = 90;

  if (!mobile) {
    const s = Math.max(W / 1440, H / 810);
    frame = { s, x: (W - 1440 * s) / 2, y: Math.max(H - 810 * s, -40 * s) };
    const vl = Math.max(0, -frame.x / s);
    const vr = Math.min(1440, (W - frame.x) / s);
    const vb = Math.min(810, (H - frame.y) / s);
    const pad = 18 / s;
    wm = { left: vl + 0.6 * pad, width: vr - vl - 1.2 * pad };
    badgeLeft = Math.min(1070, vr - pad - 290);
    scriptLeft = vl + pad + 70;
    // Laptop rests at the lower left, never crossing far into him (he starts at ~460 units).
    // (the 3D tilt makes it render a little larger than its box, hence the generous margins)
    const lapLeft = Math.max(80, vl + 64);
    const lapW = Math.max(220, Math.min(360, 500 - lapLeft));
    const lapHu = (lapW * LAP_H) / LAP_W;
    const cxu = lapLeft + lapW / 2;
    const cyu = vb - 80 - lapHu / 2;
    lapHero = { cx: frame.x + cxu * s, cy: frame.y + cyu * s, k: (lapW * s) / LAP_W };
    const top = 70 * n;
    const bottom = 64 * n;
    const k = Math.min((W * 0.56) / LAP_W, (H - top - bottom) / LAP_H);
    lapCase = { cx: W / 2, cy: top + (H - top - bottom) / 2, k };
  } else {
    const s = Math.min(W / 500, (0.7 * H) / 810);
    frame = { s, x: W / 2 - 720 * s, y: H - 810 * s };
    const lw = W * 0.36;
    lapHero = { cx: W * 0.07 + lw / 2, cy: H - 96 - (lw * LAP_H) / LAP_W / 2, k: lw / LAP_W };
    const uiBottom = 96 + ticketH + 14 + Math.max(60, descH) + 12;
    const reserve = 150;
    const avail = H - uiBottom - reserve;
    const k = Math.min((W - 28) / LAP_W, Math.max(0.15, avail / LAP_H));
    lapCase = { cx: W / 2, cy: uiBottom + avail / 2, k };
  }

  const pushed = {
    s: frame.s * PUSH,
    x: lapHero.cx - (lapHero.cx - frame.x) * PUSH,
    y: lapHero.cy - (lapHero.cy - frame.y) * PUSH,
  };
  const lapMid = {
    cx: (lapHero.cx + lapCase.cx) / 2,
    cy: Math.min(lapHero.cy, lapCase.cy) - H * 0.08,
    k: lapHero.k * 0.35 + lapCase.k * 0.65,
  };
  return { mobile, n, frame, pushed, lapHero, lapCase, lapMid, wm, badgeLeft, scriptLeft };
}

const Wordmark = ({ id, className, viewH = 260, y = 230, svgRef }: { id: string; className: string; viewH?: number; y?: number; svgRef?: Ref<SVGSVGElement> }) => (
  <svg ref={svgRef} className={className} direction="ltr" style={{ direction: 'ltr' }} viewBox={`0 0 1440 ${viewH}`} preserveAspectRatio="none" aria-hidden>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--wm1)', stopOpacity: 1 }} />
        <stop offset=".5" style={{ stopColor: 'var(--wm2)', stopOpacity: 0.85 }} />
        <stop offset="1" style={{ stopColor: 'var(--wm3)', stopOpacity: 0.15 }} />
      </linearGradient>
    </defs>
    <text x="14" y={y} textLength="1412" lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`}>
      ALHASSAN
    </text>
  </svg>
);

const employer = experience.find((j) => j.end === null);

const Badge = () => (
  <div className="dv-badge">
    <div className="dv-strap" />
    <div className="dv-clip" />
    <div className="dv-sleeve">
      <div className="dv-card">
        <h4>
          DATA
          <br />
          SCIENTIST
        </h4>
        <span className="yr">2026</span>
        <LogoMark size={34} className="dv-card-mark" />
        <div className="role">ANALYTICS LEAD // AI TRAINER</div>
        <div className="ph" />
        {employer && (
          <div className="row co">
            <span>COMPANY</span>
            {employer.logo ? <img src={employer.logo} alt={employer.company.en} width={664} height={211} /> : <b>{employer.company.en.toUpperCase()}</b>}
          </div>
        )}
        {[
          ['NAME', 'A. GAMAL'],
          ['FOCUS', 'DATA & AI'],
          ['BASE', 'UAE'],
          ['TOOLS', 'POWER BI · SQL · PY'],
        ].map(([k, v]) => (
          <div className="row" key={k}>
            <span>{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default function DiveHero() {
  const { lang, dir, setLang, pick } = useLang();
  const tt = (k: keyof typeof T) => pick(T[k]);

  const cases = diveCases
    .map((c) => ({ ...c, p: projects.find((p) => p.id === c.id) }))
    .filter((c): c is typeof c & { p: Project } => !!c.p?.image);

  const [mode, setMode] = useState<Mode>('hero');
  const [idx, setIdx] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dialog, setDialog] = useState<Project | null>(null);

  // Screenshots load when their case is on screen or next to it, then stay loaded.
  const shotsSeen = useRef(new Set<number>());
  const near = (i: number) => {
    const gap = Math.abs(i - idx);
    if (gap <= 1 || (modeR.current === 'case' && gap === cases.length - 1)) shotsSeen.current.add(i);
    return shotsSeen.current.has(i);
  };

  const sec = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const ticket = useRef<HTMLDivElement>(null);
  const desc = useRef<HTMLDivElement>(null);
  const wm = useRef<SVGSVGElement>(null);
  const script = useRef<HTMLDivElement>(null);
  const badgeBox = useRef<HTMLDivElement>(null);
  const mBadge = useRef<HTMLDivElement>(null);
  const cut = useRef<HTMLImageElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const tags = useRef<HTMLDivElement>(null);

  // Mirrors of state for event handlers.
  const modeR = useRef<Mode>('hero');
  const idxR = useRef(0);
  const busyR = useRef(false);
  const dialogR = useRef(false);
  dialogR.current = !!dialog;

  const setBusyBoth = (b: boolean) => {
    busyR.current = b;
    setBusy(b);
  };

  const geo = useCallback((): Geo => {
    const el = sec.current!;
    return geometry(el.clientWidth, el.clientHeight, ticket.current?.offsetHeight ?? 150, desc.current?.offsetHeight ?? 80);
  }, []);

  const heroEls = () => [wm.current, script.current, badgeBox.current, sec.current?.querySelector('.dv-mwm'), sec.current?.querySelector('.dv-mscript'), mBadge.current];
  const badgeEls = () => [badgeBox.current, mBadge.current];

  /** Writes every layout value for `m` without animating. */
  const place = useCallback(
    (m: Mode) => {
      const s = sec.current;
      if (!s || !frame.current || !laptop.current) return;
      const g = geo();
      s.style.setProperty('--n', String(g.n));
      s.style.setProperty('--mbs', String((s.clientWidth * 0.24) / 300));
      s.style.setProperty('--th', `${ticket.current?.offsetHeight ?? 150}px`);
      const f = m === 'hero' ? g.frame : g.pushed;
      frame.current.style.transform = frameTf(f);
      frame.current.style.opacity = m === 'hero' ? '1' : '0';
      frame.current.style.filter = m === 'hero' ? 'none' : 'blur(12px)';
      laptop.current.style.transform = m === 'hero' ? lapTf(g.lapHero, ROT_HERO) : lapTf(g.lapCase, ROT_CASE);
      if (wm.current) {
        wm.current.style.left = `${g.wm.left}px`;
        wm.current.style.width = `${g.wm.width}px`;
      }
      if (badgeBox.current) badgeBox.current.style.left = `${g.badgeLeft}px`;
      if (script.current) script.current.style.left = `${g.scriptLeft}px`;
    },
    [geo],
  );

  const sway = () => {
    if (reduced()) return;
    for (const el of badgeEls())
      el?.animate([{ rotate: '-1.1deg' }, { rotate: '1.1deg' }], { duration: 3200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  };

  /** Shrinks a long ticket title until it fits on one line. */
  const fitTitle = () => {
    const h2 = ticket.current?.querySelector('h2');
    if (!h2) return;
    h2.style.fontSize = '';
    const room = h2.clientWidth;
    if (room > 0 && h2.scrollWidth > room) h2.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(h2).fontSize) * (room / h2.scrollWidth) * 0.98)}px`;
  };

  /* ---------- layout + entrance ---------- */
  useLayoutEffect(() => {
    place(modeR.current);
    const onResize = () => {
      fitTitle();
      if (!busyR.current) place(modeR.current);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [place]);

  // Re-measure after text changes (language or case) — ticket height affects the phone layout.
  useLayoutEffect(() => {
    fitTitle();
    document.fonts?.ready.then(fitTitle);
    if (!busyR.current) place(modeR.current);
  }, [lang, idx, place]);

  useEffect(() => {
    const s = sec.current;
    if (!s) return;
    if (reduced()) {
      s.removeAttribute('data-pre');
      window.__loader?.finish();
      return;
    }
    if (window.__loader?.skip) {
      s.removeAttribute('data-pre');
      sway();
      return;
    }
    let done = false;
    const enter = () => {
      if (done) return;
      done = true;
      const run = (el: Element | null | undefined, kf: Keyframe[], o: KeyframeAnimationOptions) => {
        if (!el) return;
        const a = el.animate(kf, { easing: EASE, fill: 'both', ...o });
        a.finished.then(() => a.cancel(), () => {});
        return a;
      };
      tags.current?.querySelectorAll('.dv-tag').forEach((el, i) =>
        run(el, [{ opacity: 0, translate: '0 -40px', rotate: '-4deg' }, { opacity: 1, translate: '0 0', rotate: '0deg' }], { duration: 700, delay: 120 + i * 80, easing: SPRING }),
      );
      for (const el of [wm.current, s.querySelector('.dv-mwm')])
        run(el, [{ opacity: 0, translate: '0 60px', clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, translate: '0 0', clipPath: 'inset(0 0 0 0)' }], { duration: 1100, delay: 260 });
      run(cut.current, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 1100, delay: 120 });
      const rtl = document.documentElement.dir === 'rtl';
      for (const el of [script.current, s.querySelector('.dv-mscript')])
        run(el, [{ opacity: 0, clipPath: rtl ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0 0 0)' }], { duration: 900, delay: 1050, easing: 'cubic-bezier(.5,0,.3,1)' });
      let swayStarted = false;
      for (const el of badgeEls()) {
        const a = run(
          el,
          [
            { opacity: 0, translate: '0 -120%', rotate: '8deg', offset: 0 },
            { opacity: 1, translate: '0 0', rotate: '-3deg', offset: 0.6 },
            { rotate: '1.6deg', offset: 0.8 },
            { opacity: 1, translate: '0 0', rotate: '0deg' },
          ],
          { duration: 1500, delay: 700 },
        );
        a?.finished.then(() => {
          if (!swayStarted) {
            swayStarted = true;
            sway();
          }
        }, () => {});
      }
      run(laptop.current, [{ opacity: 0, translate: '0 140px' }, { opacity: 1, translate: '0 0' }], { duration: 1200, delay: 450 });
      run(hint.current, [{ opacity: 0 }, { opacity: 0.85 }], { duration: 600, delay: 1800 });
      s.removeAttribute('data-pre');
    };
    const img = cut.current;
    const imgReady = new Promise<void>((r) => {
      if (!img || img.complete) return r();
      img.addEventListener('load', () => r(), { once: true });
      img.addEventListener('error', () => r(), { once: true });
    });
    // Wait for fonts and the portrait, then lift the loading screen; the entrance plays as it lifts.
    Promise.race([Promise.all([document.fonts?.ready, imgReady]), new Promise((r) => setTimeout(r, 2500))])
      .then(() => window.__loader?.finish())
      .then(() => requestAnimationFrame(enter));
    const failsafe = setTimeout(enter, 8000);
    return () => clearTimeout(failsafe);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- transitions ---------- */
  const heroOut = () => {
    for (const el of badgeEls()) clear(el);
    play(wm.current, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -40px' }], { duration: 380, easing: OUT, fill: 'forwards' });
    play(sec.current?.querySelector('.dv-mwm'), [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: OUT, fill: 'forwards' });
    for (const el of [script.current, sec.current?.querySelector('.dv-mscript')]) play(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: OUT, fill: 'forwards' });
    for (const el of badgeEls())
      play(el, [{ opacity: 1, translate: '0 0', rotate: '0deg' }, { opacity: 0, translate: '0 -110%', rotate: '-6deg' }], { duration: 380, easing: OUT, fill: 'forwards' });
  };

  const heroIn = () => {
    heroEls().forEach(clear);
    play(wm.current, [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 700, fill: 'backwards' });
    play(sec.current?.querySelector('.dv-mwm'), [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 700, fill: 'backwards' });
    const rtl = document.documentElement.dir === 'rtl';
    for (const el of [script.current, sec.current?.querySelector('.dv-mscript')])
      play(el, [{ clipPath: rtl ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 700, delay: 250, fill: 'backwards' });
    Promise.all(
      badgeEls().map((el) =>
        play(
          el,
          [
            { opacity: 0, translate: '0 -110%', rotate: '6deg' },
            { opacity: 1, translate: '0 0', rotate: '-2deg', offset: 0.7 },
            { opacity: 1, translate: '0 0', rotate: '0deg' },
          ],
          { duration: 1100, fill: 'backwards' },
        ),
      ),
    ).then(sway);
  };

  const caseIn = (first: boolean) => {
    clear(ticket.current);
    play(
      ticket.current,
      [
        { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)' },
        { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: 0.7 },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 800, delay: first ? 150 : 0, fill: 'both' },
    );
    Array.from(desc.current?.children ?? []).forEach((el, k) => {
      clear(el);
      play(el, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: (first ? 250 : 80) + k * 70, fill: 'both' });
    });
  };

  const caseOut = () => {
    const ps: Promise<unknown>[] = [];
    clear(ticket.current);
    ps.push(play(ticket.current, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' }], { duration: 380, easing: OUT, fill: 'forwards' }));
    Array.from(desc.current?.children ?? []).forEach((el, k) => {
      clear(el);
      ps.push(play(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 300, delay: k * 40, easing: OUT, fill: 'forwards' }));
    });
    return Promise.all(ps);
  };

  const flashScreen = (peak: number, ms: number) => play(flash.current, [{ opacity: 0 }, { opacity: peak }, { opacity: 0 }], { duration: ms, easing: 'ease-out' });

  const toCase = async () => {
    if (busyR.current || modeR.current === 'case' || !frame.current || !laptop.current) return;
    setBusyBoth(true);
    heroOut();
    await wait(260);
    modeR.current = 'case';
    setMode('case');
    await frames2();
    const g = geo();
    const fA = frame.current.animate(
      [
        { transform: frameTf(g.frame), opacity: 1, filter: 'blur(0px)' },
        { transform: frameTf(g.pushed), opacity: 0, filter: 'blur(12px)' },
      ],
      { duration: reduced() ? 0 : 1100, easing: 'cubic-bezier(.55,0,.35,1)', fill: 'forwards' },
    );
    const lA = laptop.current.animate(
      [
        { transform: lapTf(g.lapHero, ROT_HERO) },
        { transform: lapTf(g.lapMid, ROT_MID), offset: 0.45 },
        { transform: lapTf(g.lapCase, ROT_CASE) },
      ],
      { duration: reduced() ? 0 : 1350, easing: GLIDE, fill: 'forwards' },
    );
    await lA.finished.catch(() => {});
    place('case');
    fA.cancel();
    lA.cancel();
    flashScreen(0.55, 600);
    caseIn(true);
    await wait(700);
    setBusyBoth(false);
  };

  const toHero = async () => {
    if (busyR.current || modeR.current === 'hero' || !frame.current || !laptop.current) return;
    setBusyBoth(true);
    caseOut();
    modeR.current = 'hero';
    setMode('hero');
    const g = geo();
    const lA = laptop.current.animate(
      [
        { transform: lapTf(g.lapCase, ROT_CASE) },
        { transform: lapTf(g.lapMid, ROT_MID), offset: 0.55 },
        { transform: lapTf(g.lapHero, ROT_HERO) },
      ],
      { duration: reduced() ? 0 : 1100, easing: GLIDE, fill: 'forwards' },
    );
    const fA = frame.current.animate(
      [
        { transform: frameTf(g.pushed), opacity: 0, filter: 'blur(12px)' },
        { transform: frameTf(g.frame), opacity: 1, filter: 'blur(0px)' },
      ],
      { duration: reduced() ? 0 : 950, delay: reduced() ? 0 : 120, easing: EASE, fill: 'forwards' },
    );
    setTimeout(heroIn, reduced() ? 0 : 250);
    await Promise.all([lA.finished.catch(() => {}), fA.finished.catch(() => {})]);
    place('hero');
    lA.cancel();
    fA.cancel();
    await wait(200);
    setBusyBoth(false);
  };

  const swapTo = async (n: number) => {
    if (busyR.current || modeR.current !== 'case') return;
    setBusyBoth(true);
    await caseOut();
    idxR.current = n;
    setIdx(n);
    flashScreen(0.35, 420);
    await frames2();
    caseIn(false);
    await wait(520);
    setBusyBoth(false);
  };

  const leave = () => document.getElementById('overview')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
  const next = () => swapTo((idxR.current + 1) % cases.length);
  const prev = () => (idxR.current === 0 ? toHero() : swapTo(idxR.current - 1));
  const forward = () => {
    if (modeR.current === 'hero') return toCase();
    if (idxR.current < cases.length - 1) return next();
    leave();
  };
  const back = () => {
    if (modeR.current === 'case') prev();
  };

  // Keep handler references current without re-binding listeners.
  const actions = useRef({ forward, back, next, prev, toHero, toCase });
  actions.current = { forward, back, next, prev, toHero, toCase };

  /* ---------- input: wheel, touch, keys (only while the hero sits at the top of the page) ---------- */
  useEffect(() => {
    const s = sec.current;
    if (!s) return;
    const atTop = () => window.scrollY <= 2 && !dialogR.current;
    let lastWheel = 0;

    const onWheel = (e: WheelEvent) => {
      if (!atTop() || !s.contains(e.target as Node)) return;
      const down = e.deltaY > 0;
      const capture = modeR.current === 'case' || down;
      if (!capture) return;
      e.preventDefault();
      const now = performance.now();
      if (busyR.current || now - lastWheel < 900 || Math.abs(e.deltaY) < 18) return;
      lastWheel = now;
      if (down) actions.current.forward();
      else actions.current.back();
    };

    let y0 = 0;
    let x0 = 0;
    let tracking = false;
    const onTouchStart = (e: TouchEvent) => {
      tracking = atTop();
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!tracking) return;
      const dy = e.touches[0].clientY - y0;
      if (modeR.current === 'case' || dy < 0) e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking || busyR.current) return;
      tracking = false;
      const dy = e.changedTouches[0].clientY - y0;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dy) >= Math.abs(dx) && Math.abs(dy) >= 40) {
        if (dy < 0) actions.current.forward();
        else actions.current.back();
      } else if (modeR.current === 'case' && Math.abs(dx) >= 40) {
        const towardNext = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0;
        if (towardNext) actions.current.next();
        else actions.current.prev();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (!atTop() || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable], #assistant-panel')) return;
      if (e.key === ' ' && t.closest('button, a')) return;
      const rect = s.getBoundingClientRect();
      if (rect.bottom < window.innerHeight * 0.5) return;
      const rtl = document.documentElement.dir === 'rtl';
      const k = e.key;
      let handled = true;
      if (k === 'ArrowDown' || k === 'PageDown' || k === ' ') {
        if (busyR.current) return e.preventDefault();
        actions.current.forward();
      } else if ((k === 'ArrowUp' || k === 'PageUp') && modeR.current === 'case') {
        if (!busyR.current) actions.current.back();
      } else if (modeR.current === 'case' && (k === 'ArrowRight' || k === 'ArrowLeft')) {
        if (!busyR.current) ((k === 'ArrowRight') !== rtl ? actions.current.next : actions.current.prev)();
      } else if (k === 'Escape' && modeR.current === 'case') {
        actions.current.toHero();
      } else handled = false;
      if (handled) e.preventDefault();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    s.addEventListener('touchstart', onTouchStart, { passive: true });
    s.addEventListener('touchmove', onTouchMove, { passive: false });
    s.addEventListener('touchend', onTouchEnd);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      s.removeEventListener('touchstart', onTouchStart);
      s.removeEventListener('touchmove', onTouchMove);
      s.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const swing = () => {
    if (modeR.current !== 'hero' || reduced()) return;
    for (const el of badgeEls())
      el?.animate([{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '4deg' }, { rotate: '-2deg' }, { rotate: '0deg' }], { duration: 1400, easing: 'ease-out', composite: 'add' });
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });

  const c = cases[idx];
  const rows = c.p.context
    ? [pick(c.p.context), pick(categories[c.p.category]), c.p.stack.slice(0, 2).join(' · ')]
    : [pick(categories[c.p.category]), c.p.stack[0], c.p.stack.slice(1, 3).join(' · ')];
  const arrowPrev = 'M19 12H5M11 6l-6 6 6 6';
  const arrowNext = 'M5 12h14M13 6l6 6-6 6';

  return (
    <section
      id="top"
      ref={sec}
      className={`dive ${mode === 'case' ? 'is-case' : ''} ${busy ? 'busy' : ''}`}
      data-pre=""
      aria-roledescription="interactive portfolio intro"
    >
      <h1 className="sr-only">
        {pick(person.name)} — {pick(person.role)}
      </h1>

      {/* Scene, in 1440×810 frame units */}
      <div className="dv-frame" ref={frame} aria-hidden>
        <div className="dv-light" />
        <Wordmark id="wmg" className="dv-wm dv-pre" svgRef={wm} />
        <img ref={cut} className="dv-cut dv-pre" src="/img/portrait-cut.webp" alt="" width={1724} height={2392} decoding="async" draggable={false} />
        <div ref={badgeBox} className="dv-fbadge dv-pre" style={{ position: 'absolute', left: 1070, top: -40, width: 300, height: 790, zIndex: 5, transformOrigin: '150px 0', pointerEvents: 'none' }}>
          <Badge />
          <div className="dv-badge-hit" onPointerEnter={swing} />
        </div>
        <div ref={script} className={`dv-script dv-pre ${lang === 'ar' ? 'ar' : ''}`}>
          <span>{tt('script')}</span>
        </div>
      </div>

      {/* Laptop flies between the scene and the viewport */}
      <div className="dv-laptop dv-pre" ref={laptop}>
        <div className="dv-lid">
          <div className="dv-bezel">
            <div
              className="dv-screen"
              role="button"
              tabIndex={mode === 'case' ? 0 : -1}
              aria-label={mode === 'case' ? tt('next1') : tt('t2')}
              onClick={() => (modeR.current === 'case' ? next() : toCase())}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (modeR.current === 'case') next();
                  else toCase();
                }
              }}
            >
              {cases.map((cs, i) => (
                <img key={cs.id} className={`dv-shot ${i === idx ? 'on' : ''}`} src={near(i) ? cs.p.image : undefined} alt={i === idx ? pick(cs.p.title) : ''} draggable={false} />
              ))}
              <div className="dv-flash" ref={flash} />
            </div>
          </div>
        </div>
        <div className="dv-base" />
      </div>

      {/* Viewport UI */}
      <div className="dv-ui" dir={dir}>
        {/* Phone copies of the scene typography */}
        <Wordmark id="wmg-m" className="dv-mwm m-only dv-pre" viewH={240} y={210} />
        <div className={`dv-mscript m-only dv-pre ${lang === 'ar' ? 'ar' : ''}`} aria-hidden>
          <span>{tt('script')}</span>
        </div>
        <div className="dv-mbadge m-only dv-pre" ref={mBadge} aria-hidden>
          <Badge />
        </div>

        <div ref={tags} style={{ display: 'contents' }}>
          <button type="button" className="dv-tag t1 dv-pre" onClick={() => (modeR.current === 'case' ? toHero() : undefined)}>
            {tt('t1')}
          </button>
          <button type="button" className="dv-tag t2 dv-pre" onClick={() => toCase()}>
            {tt('t2')}
          </button>
          <a href="#experience" className="dv-tag t3 dv-pre" onClick={(e) => (e.preventDefault(), scrollTo('experience'))}>
            {tt('t3')}
          </a>
          <a href="#contact" className="dv-tag t4 dv-pre" onClick={(e) => (e.preventDefault(), scrollTo('contact'))}>
            {tt('t4')}
          </a>
          <button type="button" className="dv-tag tl dv-pre" lang={lang === 'en' ? 'ar' : 'en'} onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
            {tt('lang')}
          </button>
        </div>

        <button type="button" className="dv-logo" onClick={() => toHero()} tabIndex={mode === 'case' ? 0 : -1}>
          <LogoMark size={26} className="dv-logo-mark" />
          ALHASSAN
        </button>

        <div className="dv-hint dv-pre" ref={hint}>
          <span>{tt('hint')}</span>
          <span className="line" aria-hidden />
          <button type="button" className="skip" onClick={leave}>
            {tt('skip')}
          </button>
        </div>

        {/* Case UI */}
        <div className="dv-ticket" ref={ticket} aria-live="polite" aria-hidden={mode !== 'case'}>
          <span className="hole" />
          <span className="hole" />
          <span className="hole" />
          <span className="hole" />
          <h2>{pick(c.title)}</h2>
          <div className="rows">
            {rows.map((r, i) => (
              <div key={i}>{r}</div>
            ))}
          </div>
        </div>

        <div className="dv-desc" ref={desc} aria-hidden={mode !== 'case'}>
          <div className="k">{pick(c.key)}</div>
          <p>{pick(c.line)}</p>
          <div className="num">
            {String(idx + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
          </div>
          <div className="acts">
            <button type="button" onClick={() => setDialog(c.p)} tabIndex={mode === 'case' ? 0 : -1}>
              {tt('read')}
            </button>
            {c.p.links.live && (
              <a href={c.p.links.live} target="_blank" rel="noopener noreferrer" tabIndex={mode === 'case' ? 0 : -1}>
                {tt('live')}
              </a>
            )}
            {!c.p.links.live && c.p.links.post && (
              <a href={c.p.links.post} target="_blank" rel="noopener noreferrer" tabIndex={mode === 'case' ? 0 : -1}>
                {tt('post')}
              </a>
            )}
          </div>
        </div>

        <button type="button" className={`dv-navcase prev ${idx === 0 ? 'dim' : ''}`} onClick={() => prev()} tabIndex={mode === 'case' ? 0 : -1}>
          <span className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={arrowPrev} />
            </svg>
          </span>
          <span className="l">
            {tt('prev1')} <br />
            {tt('prev2')}
          </span>
        </button>
        <button type="button" className="dv-navcase next" onClick={() => next()} tabIndex={mode === 'case' ? 0 : -1}>
          <span className="c">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={arrowNext} />
            </svg>
          </span>
          <span className="l">
            {tt('next1')} <br />
            {tt('next2')}
          </span>
        </button>

        <button type="button" className="dv-leave" onClick={leave} tabIndex={mode === 'case' ? 0 : -1}>
          {tt('leave')}
        </button>
      </div>

      <ProjectDialog project={dialog} onClose={() => setDialog(null)} />
    </section>
  );
}

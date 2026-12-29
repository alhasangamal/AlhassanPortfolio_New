import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUp, RotateCcw, Sparkles, X } from 'lucide-react';
import { useLang, type UIKey } from '../i18n';
import { answer, type Topic } from '../lib/localAnswer';
import { ASSISTANT_EVENT } from './assistantBus';

type Msg = { role: 'user' | 'assistant'; content: string };

const SUGGESTIONS: UIKey[] = ['ai.q1', 'ai.q2', 'ai.q3', 'ai.q4'];

/* ---------- tiny, safe markdown: **bold**, [text](url), "- " lists, paragraphs ---------- */
// Phone numbers and similar digit runs must stay left-to-right inside Arabic text.
function plain(text: string, key: number): ReactNode {
  const parts = text.split(/(\+?\d[\d\s()-]{6,}\d)/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 ? <bdi key={`${key}-${i}`} dir="ltr">{part}</bdi> : part));
}

function inline(text: string, onNavigate: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(plain(text.slice(last, m.index), i++));
    if (m[1]) out.push(<strong key={i++} className="font-semibold text-ink">{m[1]}</strong>);
    else {
      const href = m[3];
      const safe = /^(https?:|mailto:|tel:|#)/.test(href) ? href : '#';
      const internal = safe.startsWith('#');
      out.push(
        <a
          key={i++}
          href={safe}
          onClick={internal ? onNavigate : undefined}
          target={internal ? undefined : '_blank'}
          rel={internal ? undefined : 'noopener noreferrer'}
          className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
        >
          {m[2]}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(plain(text.slice(last), i++));
  return out;
}

function Markdown({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      blocks.push(
        <ul key={blocks.length} className="my-1 space-y-1 ps-4">
          {list.map((li, i) => (
            <li key={i} className="list-disc marker:text-muted">{inline(li, onNavigate)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  for (const raw of text.split('\n')) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-•*]\s+(.*)/);
    if (bullet) list.push(bullet[1]);
    else {
      flush();
      if (line.trim()) blocks.push(<p key={blocks.length}>{inline(line.replace(/^#+\s*/, ''), onNavigate)}</p>);
    }
  }
  flush();
  // The answer follows the question's language, which may differ from the page's.
  return <div dir={/[\u0600-\u06FF]/.test(text) ? 'rtl' : 'ltr'} className="space-y-2">{blocks}</div>;
}

/* ---------- component ---------- */
// Live Claude answers only when explicitly enabled at build time; otherwise answer from the site data.
const LIVE = import.meta.env.VITE_ASSISTANT_LIVE === 'true';

export default function Assistant() {
  const { t, lang, dir } = useLang();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(!LIVE);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const msgsRef = useRef<Msg[]>([]);
  const topicRef = useRef<Topic>(undefined);
  msgsRef.current = msgs;

  const scrollDown = () => requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight }));

  const ask = useCallback(
    async (question: string) => {
      const q = question.trim().slice(0, 1000);
      if (!q || busy) return;
      setInput('');
      const history: Msg[] = [...msgsRef.current, { role: 'user', content: q }];
      setMsgs([...history, { role: 'assistant', content: '' }]);
      setBusy(true);
      scrollDown();

      const setReply = (content: string) =>
        setMsgs((m) => {
          const copy = m.slice();
          copy[copy.length - 1] = { role: 'assistant', content };
          return copy;
        });

      const fallback = () => {
        setOffline(true);
        const reply = answer(q, lang, topicRef.current);
        topicRef.current = reply.topic;
        setReply(reply.text);
      };

      if (offline) {
        // Small delay so the reply doesn't feel like a jump-cut.
        await new Promise((r) => setTimeout(r, 250));
        fallback();
      } else {
        const ctrl = new AbortController();
        abortRef.current = ctrl;
        try {
          const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: history, lang }),
            signal: ctrl.signal,
          });
          const type = res.headers.get('content-type') ?? '';
          if (!res.ok || !res.body || !type.startsWith('text/plain')) throw new Error(`status ${res.status}`);
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let text = '';
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            text += decoder.decode(value, { stream: true });
            if (text.includes('\u0000ERROR')) throw new Error('stream error');
            setReply(text);
            scrollDown();
          }
          if (!text.trim()) throw new Error('empty');
        } catch (err) {
          if ((err as Error).name === 'AbortError') return;
          fallback();
        } finally {
          abortRef.current = null;
        }
      }
      setBusy(false);
      scrollDown();
    },
    [busy, lang, offline],
  );

  // Open from anywhere on the page (hero button, etc.).
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) void ask(q);
      else setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener(ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(ASSISTANT_EVENT, onOpen);
  }, [ask]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    inputRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // The label shows over the intro; further down it folds to the icon so it never covers a card.
  const [folded, setFolded] = useState(false);
  useEffect(() => {
    const onScroll = () => setFolded(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const reset = () => {
    abortRef.current?.abort();
    setMsgs([]);
    topicRef.current = undefined;
    setBusy(false);
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  const closeIfSmall = () => {
    if (window.innerWidth < 640) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        className={`fixed bottom-4 end-4 z-40 flex items-center gap-2 rounded-full bg-ink p-3.5 sm:bottom-5 sm:end-5 ${folded ? '' : 'sm:py-3 sm:pe-5 sm:ps-4'} text-sm font-medium text-paper shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] transition-all duration-300 hover:bg-accent hover:text-accentInk ${
          open ? 'pointer-events-none translate-y-4 opacity-0' : ''
        }`}
      >
        <Sparkles size={folded ? 20 : 16} />
        <span className={folded ? 'sr-only' : 'sr-only sm:not-sr-only'}>{t('ai.open')}</span>
      </button>

      <section
        id="assistant-panel"
        role="dialog"
        aria-label={t('ai.title')}
        aria-hidden={!open}
        dir={dir}
        className={`fixed inset-x-3 bottom-3 z-50 flex max-h-[min(40rem,calc(100dvh-1.5rem))] flex-col overflow-hidden border hairline bg-paper shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:inset-x-auto sm:bottom-5 sm:end-5 sm:w-[25rem] ${
          open
            ? 'visible translate-y-0 opacity-100 [transition:opacity_.3s,transform_.3s,visibility_0s]'
            : 'pointer-events-none invisible translate-y-6 opacity-0 [transition:opacity_.3s,transform_.3s,visibility_0s_.3s]'
        }`}
      >
        <header className="flex items-center gap-3 border-b hairline px-4 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">
            <Sparkles size={14} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium leading-tight">{t('ai.title')}</p>
            <p className="truncate text-xs text-muted">{offline && LIVE ? t('ai.offline') : t('ai.sub')}</p>
          </div>
          {msgs.length > 0 && (
            <button type="button" onClick={reset} aria-label={t('ai.reset')} title={t('ai.reset')} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-paper2 hover:text-ink">
              <RotateCcw size={15} />
            </button>
          )}
          <button type="button" onClick={() => setOpen(false)} aria-label={t('ai.close')} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-paper2 hover:text-ink">
            <X size={17} />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 text-[14.5px] leading-relaxed" aria-live="polite">
          <div className="text-ink2">{t('ai.hello')}</div>

          {msgs.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((k) => (
                <button key={k} type="button" onClick={() => void ask(t(k))} className="chip text-start hover:border-ink hover:text-ink">
                  {t(k)}
                </button>
              ))}
            </div>
          )}

          {msgs.map((m, i) =>
            m.role === 'user' ? (
              <div key={i} className="flex justify-end">
                <p dir="auto" className="max-w-[85%] whitespace-pre-wrap bg-ink px-3.5 py-2 text-paper">{m.content}</p>
              </div>
            ) : (
              <div key={i} className={`text-ink2 ${busy && i === msgs.length - 1 && !m.content ? 'caret' : ''}`}>
                {m.content ? <Markdown text={m.content} onNavigate={closeIfSmall} /> : null}
              </div>
            ),
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t hairline p-3">
          <div className="flex items-end gap-2">
            <label className="sr-only" htmlFor="assistant-input">{t('ai.placeholder')}</label>
            <textarea
              id="assistant-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={1000}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void ask(input);
                }
              }}
              placeholder={t('ai.placeholder')}
              className="max-h-32 min-h-[2.5rem] flex-1 resize-none border-0 bg-paper2 px-3 py-2.5 text-[14.5px] text-ink placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label={t('ai.send')}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-accent disabled:opacity-30"
            >
              <ArrowUp size={17} />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-muted">{t('ai.disclaimer')}</p>
        </form>
      </section>
    </>
  );
}

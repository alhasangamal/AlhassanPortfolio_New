import { useState, type CSSProperties, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { useLang, type UIKey } from '../i18n';
import { contact } from '../data/profile';
import Section from './Section';

// Messages are delivered as a normal email by FormSubmit (no account or API key needed).
// The very first message triggers a one-time "Activate form" email to the inbox below.
const INBOX = import.meta.env.VITE_CONTACT_EMAIL || contact.email;
const ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`;

const topics: UIKey[] = ['topic.role', 'topic.project', 'topic.consult', 'topic.training', 'topic.other'];

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'invalid';

export default function Contact() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot: bots fill hidden fields
    const valid = data.name?.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '') && data.message?.trim();
    if (!valid) return setStatus('invalid');

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(), // FormSubmit uses this as the reply-to address
          topic: data.subject,
          message: data.message.trim(),
          _subject: `Portfolio: ${data.subject} — ${data.name.trim()}`,
          _template: 'box',
          _captcha: 'false',
        }),
      });
      const out = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(out.success) !== 'true') throw new Error('send failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const channels = [
    { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
    { icon: Mail, label: contact.email2, href: `mailto:${contact.email2}` },
    ...contact.phones.map((p) => ({ icon: Phone, label: p.display, href: `tel:${p.tel}` })),
    { icon: MessageCircle, label: 'WhatsApp', href: contact.whatsapp },
    { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
    { icon: Github, label: 'GitHub', href: contact.github },
  ];

  return (
    <Section id="contact" num="07" kicker={t('contact.kicker')} title={t('contact.title')} aside={<p>{t('contact.lead')}</p>}>
      <div className="grid items-start gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <p className="hand mb-5 text-2xl">{t('contact.direct')}</p>
          <div className="mb-8 flex items-center gap-2">
            <a href={`mailto:${contact.email}`} className="whitespace-nowrap text-lg font-extrabold leading-tight text-ink hover:text-accent sm:text-xl" dir="ltr">
              {contact.email}
            </a>
            <button type="button" onClick={copyEmail} className="roundbtn !h-9 !w-9" aria-label={copied ? t('contact.copied') : t('contact.copy')}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
          <ul className="stagger flex flex-wrap gap-3">
            {channels.slice(1).map(({ icon: Icon, label, href }, i) => (
              <li key={href} style={{ '--i': i, rotate: `${[-1.5, 1, -0.5, 1.4, -1][i % 5]}deg` } as CSSProperties}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="tag"
                >
                  <Icon size={15} />
                  <span dir="ltr">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The form is one big paper ticket */}
        <div className="hang lg:col-span-8" data-reveal style={{ '--d': '150ms', rotate: '-0.4deg' } as CSSProperties}>
          <form onSubmit={onSubmit} noValidate className="ticket space-y-7 !p-8 sm:!p-12">
            <h3 className="anton text-[2.4rem] sm:text-6xl">{lang === 'ar' ? 'لنناقش مشروعك' : 'Discuss a project'}</h3>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-7 sm:grid-cols-2">
              <label className="block">
                <span className="label">{t('contact.name')}</span>
                <input name="name" required autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="label">{t('contact.email')}</span>
                <input name="email" type="email" required autoComplete="email" className="field" dir="ltr" />
              </label>
            </div>
            <fieldset>
              <legend className="label mb-3">{t('contact.topic')}</legend>
              <div className="flex flex-wrap gap-2.5">
                {topics.map((k, i) => (
                  <label key={k} className="cursor-pointer">
                    <input type="radio" name="subject" value={t(k)} defaultChecked={i === 0} className="peer sr-only" />
                    <span className="tag tag-sm !bg-[#eef4ff] peer-checked:!bg-[var(--green-800)] peer-checked:!text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--green-800)]">
                      {t(k)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="label">{t('contact.message')}</span>
              <textarea name="message" required rows={4} placeholder={t('contact.messagePh')} className="field resize-y" />
            </label>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button type="submit" disabled={status === 'sending'} className="group inline-flex items-center gap-3 font-bold disabled:opacity-60">
                <span className="roundbtn dark solid">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="flip-rtl">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                {status === 'sending' ? t('contact.sending') : t('contact.send')}
              </button>
              <p role="status" aria-live="polite" className={`text-sm font-semibold ${status === 'sent' ? 'text-[#1f8c5e]' : 'text-[#a23b2a]'}`}>
                {status === 'sent' && t('contact.sent')}
                {status === 'invalid' && t('contact.invalid')}
                {status === 'failed' && (
                  <>
                    {t('contact.failed')}{' '}
                    <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>
                  </>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}

import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { useLang } from '../i18n';
import type { Project } from '../data/profile';

export default function ProjectLinks({ p, compact = false }: { p: Project; compact?: boolean }) {
  const { t, pick } = useLang();
  const items = [
    p.links.live && { href: p.links.live, label: t('work.live'), icon: ArrowUpRight },
    p.links.code && { href: p.links.code, label: t('work.code'), icon: Github },
    p.links.download && { href: p.links.download, label: t('work.download'), icon: Download },
    p.links.post && { href: p.links.post, label: t('work.post'), icon: Linkedin },
  ].filter(Boolean) as { href: string; label: string; icon: typeof ArrowUpRight }[];

  if (!items.length) return compact ? <span className="text-xs text-muted">—</span> : <p className="text-sm text-muted">{t('work.internal')}</p>;

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {items.map(({ href, label, icon: Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={compact ? `${label} — ${pick(p.title)}` : undefined}
          title={compact ? label : undefined}
          className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent [@media(pointer:coarse)]:min-h-[40px]"
        >
          <Icon size={15} className={Icon === ArrowUpRight ? 'rtl:-scale-x-100' : ''} />
          {compact ? null : <span className="link-u">{label}</span>}
        </a>
      ))}
    </div>
  );
}

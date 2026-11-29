import type { ReactNode } from 'react';

type Props = {
  id: string;
  num: string;
  kicker: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Section header: a numbered pill, a large gradient wordmark and the section's one-line promise.
 */
export default function Section({ id, num, kicker, title, aside, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="wrap">
        <header className="relative mb-14 sm:mb-20" data-reveal>
          <span className="tag tag-sm drop-in">
            <span className="text-[rgb(29_78_216)]">{num}</span>
            <span aria-hidden>·</span>
            {kicker}
          </span>
          <h2 id={`${id}-title`} className="wm-type wm-rise mt-5 text-[clamp(2.8rem,9vw,7.5rem)]">
            {kicker}
          </h2>
          <p className="hand write-on relative z-[1] mt-4 block max-w-4xl text-[clamp(1.5rem,3.2vw,2.6rem)]">
            {title}
          </p>
          {aside && <div className="mt-6 max-w-2xl text-lg text-ink2">{aside}</div>}
        </header>
        {children}
      </div>
    </section>
  );
}

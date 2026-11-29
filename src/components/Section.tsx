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
 * Section header in the hero's language: a white number tag, a giant wordmark
 * that melts into the green, and the section's sentence written by hand across it.
 */
export default function Section({ id, num, kicker, title, aside, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="wrap">
        <header className="relative mb-14 sm:mb-20" data-reveal>
          <span className="tag tag-sm drop-in -rotate-2">
            <span className="text-[rgb(29_78_216)]">{num}</span>
            <span aria-hidden>·</span>
            {kicker}
          </span>
          <h2 id={`${id}-title`} className="wm-type wm-rise mt-5 text-[clamp(3.1rem,11.5vw,9.5rem)]">
            {kicker}
          </h2>
          <p className="hand write-on relative z-[1] -mt-[0.35em] ms-[4%] rtl:!mt-3 inline-block -rotate-[4deg] text-[clamp(1.9rem,5.2vw,4.1rem)] text-ink">
            {title}
          </p>
          {aside && <div className="mt-6 max-w-2xl text-lg text-ink2">{aside}</div>}
        </header>
        {children}
      </div>
    </section>
  );
}

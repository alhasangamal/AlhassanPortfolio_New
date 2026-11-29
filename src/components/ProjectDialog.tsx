import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLang } from '../i18n';
import { categories, type Project } from '../data/profile';
import ProjectLinks from './ProjectLinks';

export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t, pick } = useLang();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.body.style.overflow = 'hidden';
    }
    if (!project && d.open) d.close();
  }, [project]);

  const handleClose = () => {
    document.body.style.overflow = '';
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="project-dialog-title"
      className="paper-sheet m-auto max-h-[92vh] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto rounded-[28px] p-0 shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      {project && (
        <article>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b hairline bg-paper/95 px-6 py-3 backdrop-blur sm:px-10">
            <p className="label">{pick(categories[project.category])}</p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t('nav.close')}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-paper2"
            >
              <X size={18} />
            </button>
          </div>

          {project.image && (
            <img src={project.image} alt="" className="max-h-[26rem] w-full border-b hairline bg-paper2 object-cover object-top" />
          )}

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {project.context && <p className="label">{pick(project.context)}</p>}
            <h2 id="project-dialog-title" className="anton mt-2 text-4xl sm:text-5xl">
              {pick(project.title)}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-ink2">{pick(project.summary)}</p>

            {project.caseStudy && (
              <dl className="mt-10 grid gap-8 border-t hairline pt-8 sm:grid-cols-3">
                {(
                  [
                    ['work.problem', project.caseStudy.problem],
                    ['work.approach', project.caseStudy.approach],
                    ['work.outcome', project.caseStudy.outcome],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-accent">{t(k)}</dt>
                    <dd className="mt-3 text-[15px] leading-relaxed">{pick(v)}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.sections?.map((sec) => (
              <section key={sec.title.en} className="mt-10 border-t hairline pt-8">
                <h3 className="label text-accent">{pick(sec.title)}</h3>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {sec.items.map((it) => (
                    <li key={it.en} className="relative ps-4 text-[15px] leading-relaxed before:absolute before:start-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent">
                      {pick(it)}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {project.team && (
              <section className="mt-10 border-t hairline pt-8">
                <h3 className="label text-accent">{t('work.team')}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.team.map((m) => (
                    <li key={m.name.en} className="rounded-2xl bg-paper2 px-4 py-3">
                      <p className="font-bold">{pick(m.name)}</p>
                      <p className="text-sm text-ink2">{pick(m.role)}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.gallery && (
              <section className="mt-10 border-t hairline pt-8">
                <h3 className="label text-accent">{t('work.photos')}</h3>
                <div className="mt-4 columns-1 gap-4 sm:columns-2">
                  {project.gallery.filter((g) => g.src !== project.image).map((g) => (
                    <figure key={g.src} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-paper2">
                      <a href={g.src} target="_blank" rel="noopener noreferrer">
                        <img src={g.src} alt={pick(g.caption)} loading="lazy" className="w-full transition-transform duration-500 hover:scale-[1.03]" />
                      </a>
                      <figcaption className="px-4 py-2.5 text-sm text-ink2">{pick(g.caption)}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10 flex flex-col gap-6 border-t hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-2" aria-label={t('work.stack')}>
                {project.stack.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
              <ProjectLinks p={project} />
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
}

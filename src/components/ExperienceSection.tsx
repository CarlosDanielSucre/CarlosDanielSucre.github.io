import { Briefcase } from 'lucide-react';
import { EXPERIENCES, Language, UI_COPY } from '../data/portfolio';

interface ExperienceSectionProps {
  lang: Language;
}

/**
 * Chronological professional experience timeline focused on enterprise systems ownership.
 */
export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const copy = UI_COPY.experience;

  return (
    <section id="experience" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            {copy.eyebrow[lang]}
          </p>
          <h2
            className="mt-2 text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.title[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.subtitle[lang]}
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3.5 before:w-px before:bg-white/10 sm:before:left-5">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative pl-10 sm:pl-14">
              <span
                className={`absolute top-6 left-1.5 flex h-4 w-4 items-center justify-center rounded-full border sm:left-3 ${
                  exp.current
                    ? 'border-cyan-400 bg-cyan-400/20 shadow-[0_0_12px_rgba(34,211,238,0.45)]'
                    : 'border-white/25 bg-[#090B10]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    exp.current ? 'bg-cyan-300' : 'bg-slate-500'
                  }`}
                />
              </span>

              <div className="panel-surface panel-surface-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold text-slate-100">{exp.role[lang]}</h3>
                      {exp.current && (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          {copy.presentBadge[lang]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-cyan-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span className="font-medium">{exp.company}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-400">{exp.product[lang]}</span>
                    </p>
                  </div>

                  <span className="rounded-md border border-white/10 bg-[#090B10] px-2.5 py-1 font-mono text-xs text-slate-300">
                    {exp.period[lang]}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{exp.summary[lang]}</p>

                <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                  {exp.highlights.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/8 bg-[#090B10] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

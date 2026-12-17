import { Globe2 } from 'lucide-react';
import { Language, PROFILE, STACK_CATEGORIES, UI_COPY } from '../data/portfolio';

interface StackSectionProps {
  lang: Language;
}

/**
 * Technical capabilities grouped by architectural layer plus spoken languages.
 */
export function StackSection({ lang }: StackSectionProps) {
  const copy = UI_COPY.stack;

  return (
    <section id="stack" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="panel-surface rounded-2xl p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                // {category.title[lang]}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-[#090B10] px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    <span>{item.name}</span>
                    {item.note && (
                      <span className="font-mono text-[10px] text-emerald-300">
                        · {item.note[lang]}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="panel-surface rounded-2xl p-5">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{copy.languagesCardTitle[lang]}</span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PROFILE.spokenLanguages.map((spoken) => (
                <li
                  key={spoken.name.en}
                  className="flex items-center justify-between rounded-lg border border-white/8 bg-[#090B10] px-3 py-2 text-xs"
                >
                  <span className="font-medium text-slate-200">{spoken.name[lang]}</span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {spoken.level[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

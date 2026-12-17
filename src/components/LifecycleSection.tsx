import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { Language, LIFECYCLE_STAGES, UI_COPY } from '../data/portfolio';

interface LifecycleSectionProps {
  lang: Language;
}

/**
 * Interactive 4-stage pipeline demonstrating end-to-end solution ownership.
 */
export function LifecycleSection({ lang }: LifecycleSectionProps) {
  const [activeId, setActiveId] = useState(LIFECYCLE_STAGES[0].id);
  const activeStage = LIFECYCLE_STAGES.find((stage) => stage.id === activeId) ?? LIFECYCLE_STAGES[0];
  const copy = UI_COPY.lifecycle;

  return (
    <section id="approach" className="border-t border-white/8 py-20">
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

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LIFECYCLE_STAGES.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-cyan-400/50 bg-cyan-400/10 shadow-lg shadow-cyan-950/20'
                    : 'border-white/8 bg-[#0F131B]/70 hover:border-white/20 hover:bg-[#141924]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className={isActive ? 'text-cyan-300' : 'text-slate-500'}>
                    STAGE {stage.step}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-cyan-400' : 'bg-slate-700'
                    }`}
                  />
                </div>
                <h3 className="mt-2.5 text-base font-semibold text-slate-100">
                  {stage.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{stage.subtitle[lang]}</p>
              </button>
            );
          })}
        </div>

        <div className="panel-surface mt-5 rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {activeStage.step} // {activeStage.title[lang]}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeStage.description[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeStage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/10 bg-[#090B10] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-white/8 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                {copy.deliverablesLabel[lang]}
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeStage.deliverables.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-lg border border-white/8 bg-[#090B10]/80 px-3.5 py-2.5 font-mono text-xs">
                <span className="text-slate-500">{copy.proofLabel[lang]}: </span>
                <span className="text-cyan-300">{activeStage.proofProject}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

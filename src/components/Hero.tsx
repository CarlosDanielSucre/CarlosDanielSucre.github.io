import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/portfolio';

interface HeroProps {
  lang: Language;
}

/**
 * Hero section presenting Carlos and what he is currently building, without salesy framing.
 */
export function Hero({ lang }: HeroProps) {
  const copy = UI_COPY.hero;

  return (
    <section id="top" className="relative pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="mb-5 flex items-center gap-3.5">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-14 w-14 rounded-xl border border-white/15 object-cover"
            />
            <div>
              <p className="font-mono text-xs text-cyan-300">// {copy.greeting[lang]}</p>
              <p className="mt-0.5 text-sm font-medium text-slate-200">{PROFILE.name}</p>
            </div>
          </div>

          <h1
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.headline[lang]}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
            {copy.summary[lang]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0F131B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0F131B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
            >
              <span>{copy.ctaProjects[lang]}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400/80" />
              {PROFILE.location[lang]}
            </span>
            <span>·</span>
            <span className="font-mono">{PROFILE.handle}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="panel-surface rounded-2xl p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-cyan-400">
              // {copy.nowTitle[lang]}
            </p>

            <div className="space-y-3">
              {copy.nowItems.map((item) => (
                <div
                  key={item.title.en}
                  className="rounded-xl border border-white/8 bg-[#090B10]/85 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-100">{item.title[lang]}</h2>
                    <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                      {item.tag[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

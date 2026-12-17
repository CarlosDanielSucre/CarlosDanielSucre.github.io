import { ArrowRight, Check, Copy, Github, Linkedin, MapPin } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/portfolio';

interface HeroProps {
  lang: Language;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

/**
 * Hero section emphasizing end-to-end engineering philosophy and core profile metadata.
 */
export function Hero({ lang, copiedEmail, onCopyEmail }: HeroProps) {
  const copy = UI_COPY.hero;

  return (
    <section id="top" className="relative pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>{copy.status[lang]}</span>
          </div>

          <h1
            className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {copy.headlinePrefix[lang]}{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
              {copy.headlineAccent[lang]}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {copy.subheadline[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <span>{copy.ctaProjects[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0F131B] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Github className="h-4 w-4" />
              <span>{copy.ctaGithub[lang]}</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-transparent px-4 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:bg-white/5"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">{copy.copiedEmail[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>{copy.ctaCopyEmail[lang]}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              {PROFILE.location[lang]}
            </span>
            <span className="font-mono text-slate-500">•</span>
            <span>{PROFILE.origin[lang]}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="panel-surface relative overflow-hidden rounded-2xl p-6 shadow-2xl shadow-black/40">
            <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-14 w-14 rounded-xl border border-cyan-400/30 object-cover"
                />
                <div>
                  <h2 className="text-base font-semibold text-slate-100">{PROFILE.shortName}</h2>
                  <p className="font-mono text-xs text-cyan-300">{PROFILE.handle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-slate-500">
              // {copy.systemCardTitle[lang]}
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[0.02] px-3.5 py-2.5">
                <dt className="text-slate-400">{copy.metricDomainLabel[lang]}</dt>
                <dd className="font-mono text-xs font-medium text-slate-100">
                  {copy.metricDomainValue[lang]}
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[0.02] px-3.5 py-2.5">
                <dt className="text-slate-400">{copy.metricFocusLabel[lang]}</dt>
                <dd className="font-mono text-xs font-medium text-cyan-300">
                  {copy.metricFocusValue[lang]}
                </dd>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[0.02] px-3.5 py-2.5">
                <dt className="text-slate-400">{copy.metricReposLabel[lang]}</dt>
                <dd className="font-mono text-xs font-medium text-emerald-300">23</dd>
              </div>
              <div className="rounded-lg border border-white/6 bg-white/[0.02] px-3.5 py-2.5">
                <dt className="mb-1.5 text-slate-400">{copy.metricLanguagesLabel[lang]}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {PROFILE.spokenLanguages.map((item) => (
                    <span
                      key={item.name.en}
                      className="rounded border border-white/10 bg-[#090B10] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {item.name[lang]} · {item.level[lang].split(' ')[0]}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/portfolio';

interface ContactFooterProps {
  lang: Language;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

/**
 * Contact call-to-action and minimal engineering footer.
 */
export function ContactFooter({ lang, copiedEmail, onCopyEmail }: ContactFooterProps) {
  const copy = UI_COPY.contact;

  return (
    <footer id="contact" className="border-t border-white/8 pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="panel-surface relative overflow-hidden rounded-2xl p-8 sm:p-10">
          <div className="max-w-2xl">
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

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <Mail className="h-4 w-4" />
              <span>{copy.sendEmailBtn[lang]}</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#090B10] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/40"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">{UI_COPY.hero.copiedEmail[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/6 pt-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>{copy.footerNote[lang]}</span>
        </div>
      </div>
    </footer>
  );
}

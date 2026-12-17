import { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { Language, UI_COPY } from '../data/portfolio';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

const NAV_LINKS = [
  { id: 'approach', key: 'approach' },
  { id: 'experience', key: 'experience' },
  { id: 'projects', key: 'projects' },
  { id: 'stack', key: 'stack' },
  { id: 'contact', key: 'contact' },
] as const;

/**
 * Sticky minimalist top navigation bar with PT/EN language switcher.
 */
export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#090B10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-400/35 bg-cyan-400/10 font-mono text-xs text-cyan-300 transition-colors group-hover:border-cyan-300/60 group-hover:bg-cyan-400/20">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono tracking-wider text-slate-100">
            carlos.sucre<span className="text-cyan-400">()</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-slate-400 transition-colors hover:text-slate-100"
            >
              {UI_COPY.nav[link.key][lang]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="inline-flex items-center rounded-lg border border-white/10 bg-[#0F131B] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === 'pt'
                  ? 'bg-cyan-400/15 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-cyan-400/15 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0F131B] text-slate-300 hover:border-white/20 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-white/8 bg-[#090B10]/95 px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-cyan-300"
              >
                {UI_COPY.nav[link.key][lang]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

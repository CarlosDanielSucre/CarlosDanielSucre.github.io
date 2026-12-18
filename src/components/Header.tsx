import { ArrowLeft } from 'lucide-react';
import { Language, PROFILE } from '../data/siteData';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  route: string;
  onNavigate: (path: string) => void;
}

/**
 * Minimalist top header inspired by anandchowdhary.com with signature wordmark and PT/EN toggle.
 */
export function Header({ lang, onToggleLang, route, onNavigate }: HeaderProps) {
  const isHome = route === '/' || route === '';

  return (
    <header className="relative mx-auto flex max-w-5xl items-center justify-between">
      <div className="w-24">
        {!isHome && (
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 rounded font-mono text-xs text-neutral-400 transition-colors hover:text-neutral-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>/home</span>
          </button>
        )}
      </div>

      <a
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="group flex flex-col items-center rounded px-2 py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
        aria-label={`${PROFILE.name} — Home`}
      >
        <span className="font-mono text-base font-semibold tracking-tight text-neutral-100 transition-colors group-hover:text-neutral-300 sm:text-lg">
          carlos sucre
        </span>
        <span className="mt-0.5 h-px w-8 bg-neutral-700 transition-all group-hover:w-14 group-hover:bg-neutral-400" />
      </a>

      <div className="flex w-24 justify-end">
        <div
          className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900/80 p-0.5 font-mono text-[11px]"
          role="group"
          aria-label="Language switcher"
        >
          <button
            type="button"
            onClick={() => onToggleLang('pt')}
            className={`rounded px-2 py-0.5 transition-colors ${
              lang === 'pt' ? 'bg-neutral-800 text-neutral-100' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            PT
          </button>
          <button
            type="button"
            onClick={() => onToggleLang('en')}
            className={`rounded px-2 py-0.5 transition-colors ${
              lang === 'en' ? 'bg-neutral-800 text-neutral-100' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}

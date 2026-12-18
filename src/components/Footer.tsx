import { ARCHIVE_YEARS, Language, PROFILE } from '../data/siteData';

interface FooterProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: { pt: 'Home', en: 'Home' }, path: '/' },
  { label: { pt: 'About', en: 'About' }, path: '/about' },
  { label: { pt: 'Archive', en: 'Archive' }, path: '/archive' },
  { label: { pt: 'Life', en: 'Life' }, path: '/life' },
  { label: { pt: 'Blog', en: 'Blog' }, path: '/blog' },
  { label: { pt: 'Open source', en: 'Open source' }, path: '/open-source' },
  { label: { pt: 'Projects', en: 'Projects' }, path: '/projects' },
  { label: { pt: 'Books', en: 'Books' }, path: '/books' },
  { label: { pt: 'Location', en: 'Location' }, path: '/location' },
];

/**
 * Anand-inspired centered footer with personal summary, section navigation, and clickable year links.
 */
export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="mx-auto max-w-5xl space-y-8 pt-8 text-center">
      <div className="mx-auto h-16 w-px bg-neutral-800" />

      <div className="mx-auto w-fit">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-mono text-sm font-semibold tracking-tight text-neutral-200 transition-colors hover:text-neutral-400"
        >
          carlos sucre
        </a>
      </div>

      <p className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-500">
        {PROFILE.originNote[lang]}
      </p>

      <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-400">
        {PROFILE.footerBio[lang]}
      </p>

      <nav
        aria-label="Footer navigation"
        className="mx-auto flex max-w-xl flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-neutral-300"
      >
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.path}
            href={`#${link.path}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(link.path);
            }}
            className="transition-colors hover:text-neutral-400"
          >
            {link.label[lang]}
          </a>
        ))}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-neutral-400"
        >
          GitHub
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-neutral-400"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="transition-colors hover:text-neutral-400"
        >
          Email
        </a>
      </nav>

      <div
        aria-label="Archive years"
        className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-mono text-xs text-neutral-500"
      >
        {ARCHIVE_YEARS.map((year) => (
          <a
            key={year}
            href={`#/archive/${year}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/archive/${year}`);
            }}
            className="transition-colors hover:text-neutral-200"
          >
            {year}
          </a>
        ))}
      </div>
    </footer>
  );
}

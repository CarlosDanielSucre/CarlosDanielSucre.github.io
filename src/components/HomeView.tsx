import { ReactNode } from 'react';
import {
  ABOUT_SKILLS,
  ARCHIVE_ENTRIES,
  BLOG_POSTS,
  BOOKS,
  LIFE_METRICS,
  LOCATION_STOPS,
  Language,
  NOW_BULLETS,
  OPEN_SOURCE_REPOS,
  PROJECTS,
} from '../data/siteData';

interface HomeViewProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

interface BentoCardProps {
  slug: string;
  caption: string;
  goToLabel: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

function BentoCard({ slug, caption, goToLabel, onNavigate, children }: BentoCardProps) {
  return (
    <section
      onClick={() => onNavigate(slug)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate(slug);
        }
      }}
      role="link"
      tabIndex={0}
      className="group relative cursor-pointer space-y-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
    >
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-xl bg-neutral-900/90 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <h2 className="font-mono text-xs font-medium tracking-wider text-neutral-500">
        <a
          href={`#${slug}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onNavigate(slug);
          }}
          className="transition-colors hover:text-neutral-200"
        >
          {slug}
        </a>
      </h2>

      {children}

      <p className="text-xs text-neutral-500 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
        {caption}{' '}
        <strong className="font-medium text-neutral-200">
          {goToLabel} {slug} ▸
        </strong>
      </p>
    </section>
  );
}

/**
 * Anand-inspired home layout: /now introduction, /life metrics, and modular /section grid.
 */
export function HomeView({ lang, onNavigate }: HomeViewProps) {
  const goToLabel = lang === 'pt' ? 'Ir para' : 'Go to';

  return (
    <div className="space-y-24">
      {/* /now */}
      <section className="mx-auto max-w-5xl space-y-4">
        <h2 className="font-mono text-xs font-medium tracking-wider text-neutral-500">/now</h2>
        <ul className="max-w-3xl list-disc space-y-4 pl-5 text-base leading-relaxed text-neutral-200 marker:text-neutral-500">
          {NOW_BULLETS.map((item) => (
            <li key={item.id}>{item.text[lang]}</li>
          ))}
        </ul>
      </section>

      {/* /life */}
      <section className="mx-auto max-w-5xl space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs font-medium tracking-wider text-neutral-500">
            <a
              href="#/life"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/life');
              }}
              className="transition-colors hover:text-neutral-200"
            >
              /life
            </a>
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-6 text-xs sm:grid-cols-2 lg:grid-cols-4 lg:text-sm">
          {LIFE_METRICS.map((metric) => (
            <li key={metric.primary.en} className="flex items-start gap-2.5">
              <span className="mt-0.5 shrink-0 text-sm" aria-hidden="true">
                {metric.emoji}
              </span>
              <div className="min-w-0 space-y-0.5 tabular-nums">
                <div className="truncate font-medium text-neutral-200">{metric.primary[lang]}</div>
                <div className="truncate text-neutral-500">{metric.secondary[lang]}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Editorial Grid inspired by anandchowdhary.com */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-16 gap-y-20 md:grid-cols-2 xl:grid-cols-3">
        {/* /blog */}
        <BentoCard
          slug="/blog"
          caption={
            lang === 'pt'
              ? 'Notas técnicas sobre sistemas, arquitetura e aprendizado contínuo.'
              : 'Technical notes on systems, architecture, and continuous learning.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="list-disc space-y-4 pl-4 marker:text-neutral-500">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <div className="truncate text-sm font-medium text-neutral-200">
                  {post.title[lang]}
                </div>
                <div className="fade-mask-right overflow-hidden whitespace-nowrap text-xs text-neutral-500">
                  {post.date[lang]}
                </div>
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* /open-source */}
        <BentoCard
          slug="/open-source"
          caption={
            lang === 'pt'
              ? 'Projetos públicos no GitHub construídos em Java, SQL e web.'
              : 'Public GitHub repositories built with Java, SQL, and web tech.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="list-disc space-y-4 pl-4 marker:text-neutral-500">
            {OPEN_SOURCE_REPOS.slice(0, 3).map((repo) => (
              <li key={repo.name}>
                <div className="truncate text-sm font-medium text-neutral-200">
                  {repo.name}
                  {repo.stars > 0 ? (
                    <span className="font-normal text-neutral-500">
                      {' '}
                      · {repo.stars} {repo.stars === 1 ? 'star' : 'stars'}
                    </span>
                  ) : (
                    <span className="font-normal text-neutral-500"> · {repo.language}</span>
                  )}
                </div>
                <div className="fade-mask-right overflow-hidden whitespace-nowrap text-xs text-neutral-500">
                  {repo.description[lang]}
                </div>
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* /about */}
        <BentoCard
          slug="/about"
          caption={
            lang === 'pt'
              ? 'Sou desenvolvedor de software construindo soluções de ponta a ponta.'
              : 'I am a software developer building end-to-end software solutions.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="grid grid-cols-4 gap-2.5">
            {ABOUT_SKILLS.map((skill) => (
              <li
                key={skill.label}
                className="flex aspect-square items-center justify-center rounded-xl font-mono text-[11px] font-semibold text-white shadow-xs"
                style={{ backgroundColor: skill.color }}
              >
                {skill.label}
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* /location */}
        <BentoCard
          slug="/location"
          caption={
            lang === 'pt'
              ? 'Minha trajetória entre Venezuela e Brasil.'
              : 'My journey between Venezuela and Brazil.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <div className="space-y-4">
            <ul className="flex items-center gap-3">
              {LOCATION_STOPS.map((stop) => (
                <li key={stop.code} className="flex items-center gap-2.5">
                  <img
                    src={stop.flagUrl}
                    alt={stop.country[lang]}
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-neutral-800"
                  />
                  <div className="text-xs">
                    <div className="font-medium text-neutral-200">{stop.country[lang]}</div>
                    <div className="text-neutral-500">{stop.role[lang]}</div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-neutral-500">
              {lang === 'pt'
                ? 'Nascido na Venezuela, atualmente vivendo e trabalhando no Brasil.'
                : 'Born in Venezuela, currently living and working in Brazil.'}
            </p>
          </div>
        </BentoCard>

        {/* /projects */}
        <BentoCard
          slug="/projects"
          caption={
            lang === 'pt'
              ? 'Do sistema fiscal e Field Service ao Between Planets e emulação.'
              : 'From fiscal systems and Field Service to Between Planets and emulation.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="list-disc space-y-4 pl-4 marker:text-neutral-500">
            {PROJECTS.slice(0, 3).map((project) => (
              <li key={project.id}>
                <div className="truncate text-sm font-medium text-neutral-200">
                  {project.name}
                </div>
                <div className="fade-mask-right overflow-hidden whitespace-nowrap text-xs text-neutral-500">
                  {project.tagline[lang]}
                </div>
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* /books */}
        <BentoCard
          slug="/books"
          caption={
            lang === 'pt'
              ? 'Referências técnicas de arquitetura, dados, Java e design de jogos.'
              : 'Technical references on architecture, data systems, Java, and game design.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="grid grid-cols-5 gap-2">
            {BOOKS.map((book) => (
              <li
                key={book.id}
                title={`${book.title} — ${book.author}`}
                className="flex aspect-[2/3] flex-col justify-between rounded-sm border border-white/10 p-1.5 text-[9px] leading-tight text-white/90 shadow-sm"
                style={{ backgroundColor: book.accent }}
              >
                <span className="line-clamp-3 font-semibold">{book.title}</span>
                <span className="truncate font-mono text-[8px] text-white/70">
                  {book.author.split(' ').slice(-1)[0]}
                </span>
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* /archive */}
        <BentoCard
          slug="/archive"
          caption={
            lang === 'pt'
              ? 'Registro cronológico do que fui construindo ao longo dos anos.'
              : 'Chronological record of things built and milestones across the years.'
          }
          goToLabel={goToLabel}
          onNavigate={onNavigate}
        >
          <ul className="space-y-3.5 text-sm">
            {ARCHIVE_ENTRIES.slice(0, 4).map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3">
                <span className="truncate text-neutral-200">{entry.title[lang]}</span>
                <span className="shrink-0 font-mono text-xs text-neutral-500">
                  {entry.dateLabel[lang]}
                </span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </div>
  );
}

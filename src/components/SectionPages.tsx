import { ArrowUpRight, ExternalLink, Github, Star } from 'lucide-react';
import {
  ABOUT_EXPERIENCE,
  ABOUT_SKILLS,
  ARCHIVE_ENTRIES,
  ARCHIVE_YEARS,
  BLOG_POSTS,
  BOOKS,
  LIFE_METRICS,
  LOCATION_STOPS,
  Language,
  OPEN_SOURCE_REPOS,
  PROFILE,
  PROJECTS,
} from '../data/siteData';

interface SectionPagesProps {
  route: string;
  lang: Language;
  onNavigate: (path: string) => void;
}

function PageShell({
  slug,
  title,
  subtitle,
  children,
}: {
  slug: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <div className="space-y-3 border-b border-neutral-800/80 pb-8">
        <p className="font-mono text-xs tracking-wider text-neutral-500">{slug}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-100 sm:text-4xl">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

/**
 * Dedicated views for /life, /blog, /open-source, /about, /projects, /books, /location, and /archive(/year).
 */
export function SectionPages({ route, lang, onNavigate }: SectionPagesProps) {
  if (route === '/life') {
    return (
      <PageShell
        slug="/life"
        title={lang === 'pt' ? 'Vida & Rotina Atual' : 'Life & Snapshot'}
        subtitle={
          lang === 'pt'
            ? 'Um retrato direto do que estou vivendo, trabalhando e construindo atualmente.'
            : 'A straightforward snapshot of what I am living, working on, and building right now.'
        }
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {LIFE_METRICS.map((metric) => (
            <li
              key={metric.primary.en}
              className="flex items-start gap-3.5 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4"
            >
              <span className="text-xl" aria-hidden="true">
                {metric.emoji}
              </span>
              <div>
                <div className="text-sm font-medium text-neutral-100">{metric.primary[lang]}</div>
                <div className="mt-0.5 text-xs text-neutral-400">{metric.secondary[lang]}</div>
              </div>
            </li>
          ))}
        </ul>
      </PageShell>
    );
  }

  if (route.startsWith('/blog')) {
    const slug = route.replace('/blog/', '').replace('/blog', '');
    const selectedPost = slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined;

    if (selectedPost) {
      return (
        <article className="mx-auto max-w-2xl space-y-8">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="font-mono text-xs text-neutral-500 transition-colors hover:text-neutral-200"
          >
            ← /blog
          </button>
          <header className="space-y-3 border-b border-neutral-800 pb-6">
            <p className="font-mono text-xs text-neutral-500">{selectedPost.date[lang]}</p>
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl">
              {selectedPost.title[lang]}
            </h1>
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 font-mono text-[11px] text-neutral-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>
          <div className="space-y-5 text-base leading-relaxed text-neutral-300">
            {selectedPost.paragraphs.map((p) => (
              <p key={p.en}>{p[lang]}</p>
            ))}
          </div>
        </article>
      );
    }

    return (
      <PageShell
        slug="/blog"
        title="Blog"
        subtitle={
          lang === 'pt'
            ? 'Notas e reflexões sobre desenvolvimento de ponta a ponta, regras de negócio e sistemas.'
            : 'Notes and essays on end-to-end engineering, business rules, and systems.'
        }
      >
        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => onNavigate(`/blog/${post.slug}`)}
              className="block w-full rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5 text-left transition-colors hover:border-neutral-700 hover:bg-neutral-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-medium text-neutral-100">{post.title[lang]}</h2>
                <span className="font-mono text-xs text-neutral-500">{post.date[lang]}</span>
              </div>
              <p className="mt-2 text-sm text-neutral-400">{post.summary[lang]}</p>
            </button>
          ))}
        </div>
      </PageShell>
    );
  }

  if (route === '/open-source') {
    return (
      <PageShell
        slug="/open-source"
        title="Open Source"
        subtitle={
          lang === 'pt'
            ? 'Repositórios públicos no GitHub explorando Java, SQL, emulação e ferramentas CLI.'
            : 'Public GitHub repositories exploring Java, SQL, emulation, and CLI tools.'
        }
      >
        <div className="space-y-4">
          {OPEN_SOURCE_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-sm font-medium text-neutral-100 group-hover:underline">
                    {repo.name}
                  </span>
                  <span className="rounded border border-neutral-800 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    {repo.language}
                  </span>
                </div>
                <p className="text-sm text-neutral-400">{repo.description[lang]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-neutral-400">
                {repo.stars > 0 && (
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-300" />
                    {repo.stars}
                  </span>
                )}
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </a>
          ))}
        </div>
        <div className="pt-2">
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 hover:text-neutral-100"
          >
            <Github className="h-4 w-4" />
            <span>
              {lang === 'pt'
                ? 'Ver todos os 23 repositórios no GitHub ▸'
                : 'View all 23 repositories on GitHub ▸'}
            </span>
          </a>
        </div>
      </PageShell>
    );
  }

  if (route === '/about') {
    return (
      <PageShell
        slug="/about"
        title={lang === 'pt' ? 'Sobre mim' : 'About'}
        subtitle={PROFILE.footerBio[lang]}
      >
        <div className="space-y-10">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-16 w-16 rounded-full border border-neutral-800 object-cover"
            />
            <div>
              <h2 className="text-lg font-medium text-neutral-100">{PROFILE.name}</h2>
              <p className="font-mono text-xs text-neutral-500">{PROFILE.handle}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              {lang === 'pt' ? 'Experiência' : 'Experience'}
            </h3>
            <div className="space-y-4">
              {ABOUT_EXPERIENCE.map((exp) => (
                <div
                  key={exp.period.en}
                  className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-medium text-neutral-100">
                      {exp.role[lang]} · <span className="text-neutral-400">{exp.company}</span>
                    </div>
                    <span className="font-mono text-xs text-neutral-500">{exp.period[lang]}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                    {exp.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              {lang === 'pt' ? 'Tecnologias principais' : 'Core Technologies'}
            </h3>
            <ul className="grid grid-cols-4 gap-3 sm:grid-cols-8">
              {ABOUT_SKILLS.map((skill) => (
                <li
                  key={skill.label}
                  className="flex aspect-square items-center justify-center rounded-xl font-mono text-xs font-semibold text-white"
                  style={{ backgroundColor: skill.color }}
                >
                  {skill.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageShell>
    );
  }

  if (route === '/projects') {
    return (
      <PageShell
        slug="/projects"
        title={lang === 'pt' ? 'Projetos' : 'Projects'}
        subtitle={
          lang === 'pt'
            ? 'Projetos em andamento e sistemas construídos de ponta a ponta.'
            : 'Ongoing builds and end-to-end systems.'
        }
      >
        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="space-y-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-neutral-100">{project.name}</h2>
                <span className="rounded border border-neutral-800 bg-neutral-950 px-2.5 py-0.5 font-mono text-[11px] text-neutral-400">
                  {project.status[lang]}
                </span>
              </div>
              <p className="text-sm text-neutral-300">{project.tagline[lang]}</p>
              <p className="text-sm leading-relaxed text-neutral-400">
                {project.description[lang]}
              </p>

              {project.previewImage && (
                <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
                  <img
                    src={project.previewImage}
                    alt={`${project.name} preview`}
                    className="max-h-60 w-full object-contain"
                  />
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                {project.components.map((comp) => (
                  <div
                    key={comp.layer}
                    className="rounded-lg border border-neutral-800/70 bg-neutral-950 p-3"
                  >
                    <div className="font-mono text-xs text-neutral-200">{comp.layer}</div>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                      {comp.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-neutral-800 bg-neutral-950 px-2 py-0.5 font-mono text-[11px] text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-200 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 hover:text-neutral-100"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageShell>
    );
  }

  if (route === '/books') {
    return (
      <PageShell
        slug="/books"
        title={lang === 'pt' ? 'Livros & Referências' : 'Books & References'}
        subtitle={
          lang === 'pt'
            ? 'Estante de referências técnicas em sistemas de dados, arquitetura, Java e design de jogos.'
            : 'Shelf of technical references across data systems, architecture, Java, and game design.'
        }
      >
        <div className="space-y-4">
          {BOOKS.map((book) => (
            <div
              key={book.id}
              className="flex items-start gap-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4"
            >
              <div
                className="flex h-20 w-14 shrink-0 items-end rounded-sm border border-white/10 p-1.5 font-mono text-[9px] text-white/80"
                style={{ backgroundColor: book.accent }}
              >
                {book.author.split(' ').slice(-1)[0]}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold text-neutral-100">{book.title}</h2>
                  <span className="rounded border border-neutral-800 px-2 py-0.5 font-mono text-[10px] text-neutral-400">
                    {book.category[lang]}
                  </span>
                </div>
                <p className="font-mono text-xs text-neutral-500">{book.author}</p>
                <p className="pt-1 text-sm text-neutral-400">{book.note[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </PageShell>
    );
  }

  if (route === '/location') {
    return (
      <PageShell
        slug="/location"
        title={lang === 'pt' ? 'Localização' : 'Location'}
        subtitle={
          lang === 'pt'
            ? 'De minhas raízes na Venezuela à minha vida e trabalho no Brasil.'
            : 'From my roots in Venezuela to living and building software in Brazil.'
        }
      >
        <div className="space-y-4">
          {LOCATION_STOPS.map((stop) => (
            <div
              key={stop.code}
              className="flex items-start gap-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5"
            >
              <img
                src={stop.flagUrl}
                alt={stop.country[lang]}
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-neutral-800"
              />
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-medium text-neutral-100">{stop.country[lang]}</h2>
                  <span className="font-mono text-xs text-neutral-500">{stop.role[lang]}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                  {stop.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </PageShell>
    );
  }

  // /archive or /archive/:year
  const yearMatch = route.match(/^\/archive\/(\d{4})$/);
  const activeYear = yearMatch ? Number(yearMatch[1]) : null;
  const filteredEntries = activeYear
    ? ARCHIVE_ENTRIES.filter((entry) => entry.year === activeYear)
    : ARCHIVE_ENTRIES;

  return (
    <PageShell
      slug={activeYear ? `/archive/${activeYear}` : '/archive'}
      title={
        activeYear
          ? `${lang === 'pt' ? 'Arquivo' : 'Archive'} · ${activeYear}`
          : lang === 'pt'
            ? 'Arquivo por Anos'
            : 'Archive'
      }
      subtitle={
        lang === 'pt'
          ? 'Linha do tempo cronológica com projetos, estudos e marcos profissionais ao longo dos anos.'
          : 'Reverse-chronological timeline of projects, studies, and work milestones across the years.'
      }
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onNavigate('/archive')}
          className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
            activeYear === null
              ? 'border-neutral-600 bg-neutral-800 text-neutral-100'
              : 'border-neutral-800 text-neutral-400 hover:text-neutral-200'
          }`}
        >
          {lang === 'pt' ? 'Todos' : 'All'}
        </button>
        {[...ARCHIVE_YEARS].reverse().map((year) => (
          <button
            key={year}
            type="button"
            onClick={() => onNavigate(`/archive/${year}`)}
            className={`rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
              activeYear === year
                ? 'border-neutral-600 bg-neutral-800 text-neutral-100'
                : 'border-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-neutral-800/70">
        {filteredEntries.map((entry) => (
          <li key={entry.id} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-start">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-neutral-100 hover:underline"
                  >
                    <span>{entry.title[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                  </a>
                ) : (
                  <span className="text-sm font-medium text-neutral-100">{entry.title[lang]}</span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-neutral-400">{entry.detail[lang]}</p>
            </div>
            <span className="shrink-0 font-mono text-xs text-neutral-500">
              {entry.dateLabel[lang]}
            </span>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

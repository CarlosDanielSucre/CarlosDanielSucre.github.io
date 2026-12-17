import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Star,
  X,
} from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  Language,
  MORE_REPOS,
  PROFILE,
  ProjectCategory,
  UI_COPY,
} from '../data/portfolio';

interface ProjectsSectionProps {
  lang: Language;
}

const FILTER_OPTIONS: ProjectCategory[] = ['all', 'backend', 'systems', 'fullstack', 'cli'];

/**
 * Filterable showcase of flagship projects with an interactive architecture blueprint modal.
 */
export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const copy = UI_COPY.projects;

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const visibleFeatured =
    filter === 'all'
      ? FEATURED_PROJECTS
      : filter === 'cli'
        ? []
        : FEATURED_PROJECTS.filter((project) => project.category === filter);

  const showMoreRepos = filter === 'all' || filter === 'cli';

  return (
    <section id="projects" className="border-t border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          <div
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0F131B] p-1"
            role="tablist"
            aria-label="Project categories"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-cyan-400/15 text-cyan-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {copy.filters[option][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {visibleFeatured.length > 0 && (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {visibleFeatured.map((project) => (
              <article
                key={project.id}
                className="panel-surface panel-surface-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      <Cpu className="h-3 w-3" />
                      {project.badge[lang]}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          LIVE
                        </span>
                      )}
                    </div>
                  </div>

                  <h3
                    className="mt-4 text-xl font-bold text-slate-100"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-300">
                    {project.tagline[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description[lang]}
                  </p>

                  {project.previewImage && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#090B10]">
                      <img
                        src={project.previewImage}
                        alt={`${project.name} preview`}
                        loading="lazy"
                        className="h-44 w-full object-cover object-center opacity-90 transition-opacity hover:opacity-100"
                      />
                    </div>
                  )}

                  <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                    {project.highlights.map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/8 bg-[#090B10] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/8 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs text-cyan-300 transition-colors hover:bg-cyan-400/20"
                    >
                      <Box className="h-3.5 w-3.5" />
                      <span>{copy.inspectArch[lang]}</span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{copy.sourceCode[lang]}</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs text-emerald-300 transition-colors hover:bg-emerald-400/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{copy.liveDemo[lang]}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {showMoreRepos && (
          <div className={visibleFeatured.length > 0 ? 'mt-14' : 'mt-10'}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                <FolderGit2 className="h-4 w-4 text-cyan-400" />
                <span>{copy.moreReposTitle[lang]}</span>
              </h3>

              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200"
              >
                <span>{copy.viewAllGithub[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="panel-surface panel-surface-hover group flex flex-col justify-between rounded-xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-slate-100 group-hover:text-cyan-300">
                        {repo.name}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                        {typeof repo.stars === 'number' && repo.stars > 0 && (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            <Star className="h-3 w-3 fill-amber-300" />
                            {repo.stars}
                          </span>
                        )}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      {repo.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/6 pt-3">
                    <span className="font-mono text-[11px] text-cyan-300">{repo.language}</span>
                    <div className="flex flex-wrap gap-1">
                      {repo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="panel-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-cyan-400/30 bg-[#0B0F17] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  // {copy.modalTitle[lang]}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1 text-2xl font-bold text-slate-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={copy.closeModal[lang]}
                className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.architectureNote[lang]}
            </p>

            {selectedProject.previewImage && (
              <div className="mt-5">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                  {copy.modalPreview[lang]}
                </p>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#090B10]">
                  <img
                    src={selectedProject.previewImage}
                    alt={`${selectedProject.name} runtime preview`}
                    className="max-h-64 w-full object-contain"
                  />
                </div>
              </div>
            )}

            <div className="mt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">
                {copy.modalComponents[lang]}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {selectedProject.components.map((component) => (
                  <div
                    key={component.layer}
                    className="rounded-xl border border-white/8 bg-[#090B10] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-cyan-300">
                      {component.layer}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {component.responsibility[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-slate-500">
                {copy.modalHighlights[lang]}
              </p>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 font-mono text-xs text-emerald-300 hover:bg-emerald-400/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{copy.liveDemo[lang]}</span>
                </a>
              )}
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-cyan-300"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{copy.sourceCode[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

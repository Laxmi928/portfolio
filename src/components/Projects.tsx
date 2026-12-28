import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Maximize2, Plus, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';

type FilterGroup = 'all' | 'ai-fullstack' | 'react' | 'frontend';

function ProjectImageFrame({
  project,
  onExpand,
  className = '',
}: {
  project: ProjectItem;
  onExpand: () => void;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onExpand}
      aria-label={`Inspect ${project.title} details`}
      className={`group relative block w-full overflow-hidden rounded-xl border border-white/[0.08] text-left cursor-pointer ${
        project.imageFit === 'contain' ? 'bg-[#0d1117]' : 'bg-[#0c0c14]'
      } ${className}`}
    >
      {!failed ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            project.imageFit === 'contain'
              ? 'object-contain object-center group-hover:scale-[1.015]'
              : 'object-cover object-center group-hover:scale-[1.03]'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161229] via-[#0c0c14] to-[#0e1729] p-6 text-center">
          <span className="font-mono text-xs text-violet-300/80">{project.index}</span>
          <span className="mt-2 font-display text-lg font-medium text-white">
            {project.shortTitle}
          </span>
        </div>
      )}

      {/* Subtle hover scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080c]/70 via-transparent to-transparent transition-opacity duration-300 ${
          project.imageFit === 'contain'
            ? 'opacity-0 group-hover:opacity-45'
            : 'opacity-60 group-hover:opacity-85'
        }`}
      />

      <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0a0a12]/80 px-2.5 py-1.5 text-[11.5px] font-medium text-zinc-100 backdrop-blur-md opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Maximize2 className="h-3 w-3 text-violet-300" aria-hidden="true" />
        <span>Details</span>
      </span>
    </button>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterGroup === filter);

  const featuredProject =
    filter === 'all' ? filtered.find((p) => p.featured) : undefined;
  const gridProjects = featuredProject
    ? filtered.filter((p) => p.id !== featuredProject.id)
    : filtered;

  return (
    <section id="projects" className="relative border-t border-white/[0.06] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              03 · Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Featured Work
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              Selected software applications built across AI integrations, full-stack systems, React interfaces, and digital wellness.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap self-start rounded-lg border border-white/10 bg-[#0e0e16] p-1"
          >
            {(
              [
                { id: 'all', label: 'All Projects' },
                { id: 'ai-fullstack', label: 'AI & Full-Stack' },
                { id: 'react', label: 'React' },
                { id: 'frontend', label: 'Wellness' },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project 01 - Full-width split showcase */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel mt-12 overflow-hidden rounded-2xl p-6 lg:p-8"
          >
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ProjectImageFrame
                  project={featuredProject}
                  onExpand={() => setActiveProject(featuredProject)}
                  className="aspect-[16/10] lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono text-violet-300 tabular-nums">
                      {featuredProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-3.5 text-[14.5px] leading-[1.7] text-zinc-300">
                    {featuredProject.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-[13.5px] text-zinc-300">
                    {featuredProject.features.slice(0, 5).map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-xs leading-relaxed text-zinc-400">
                    {featuredProject.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredProject)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Features</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {featuredProject.githubUrl ? (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-zinc-200 transition-colors hover:border-violet-400/45 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2 text-[12.5px] text-zinc-400 whitespace-nowrap shrink-0">
                      <FaGithub className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>{featuredProject.githubLabel || 'Repository Coming Soon'}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid + Expandable Slot */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl p-6"
            >
              <ProjectImageFrame
                project={project}
                onExpand={() => setActiveProject(project)}
                className="aspect-[16/10]"
              />

              <div className="mt-6 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono text-violet-300 tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-zinc-300">
                    {project.description}
                  </p>

                  <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-[13px] font-medium text-violet-300 transition-colors hover:text-violet-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Key Features</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-[12.5px] font-medium text-zinc-200 transition-colors hover:border-violet-400/45 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-violet-500 whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Project 04: Clean expandable slot for future additions (no invented projects) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-white/[0.14] bg-white/[0.015] p-6 sm:flex-row sm:items-center lg:px-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-violet-300">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base font-medium text-white">
                More Projects in Progress
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">
                This showcase is structured to grow easily as new builds and hackathon experiments are published on GitHub.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/50 hover:text-white"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            <span>View GitHub</span>
          </a>
        </motion.div>
      </div>

      {/* Fullscreen Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0f0f17] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-12">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono text-violet-300 tabular-nums">
                    {activeProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d1117]">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`max-h-[420px] w-full ${
                    activeProject.imageFit === 'contain'
                      ? 'object-contain object-center'
                      : 'object-cover object-center'
                  }`}
                />
              </div>

              <p className="mt-6 text-[15px] leading-[1.72] text-zinc-300">
                {activeProject.description}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="text-xs font-medium tracking-[0.14em] text-violet-300 uppercase">
                  Key Features
                </h4>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 text-[14px] text-zinc-200 sm:grid-cols-2">
                  {activeProject.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                  Technology Stack
                </h4>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-200">
                  {activeProject.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:text-white cursor-pointer"
                >
                  Close
                </button>
                {activeProject.githubUrl ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-violet-500"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    <span>Open on GitHub</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-zinc-400">
                    <FaGithub className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    <span>{activeProject.githubLabel || 'Repository Link Coming Soon'}</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

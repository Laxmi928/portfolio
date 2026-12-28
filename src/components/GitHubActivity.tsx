import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, GitBranch } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROFILE } from '../data/portfolio';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

const VERIFIED_STATIC_REPOS = [
  {
    name: 'employee-management',
    description:
      'Role-based Employee Management System with Admin and Employee dashboards using React, Context API, Tailwind CSS, and LocalStorage.',
    url: 'https://github.com/Laxmi928/employee-management',
    language: 'React.js · Tailwind CSS',
  },
  {
    name: 'invictus',
    description:
      'Responsive digital wellness web application featuring interactive sound therapy, animated breathing mandalas, and journaling.',
    url: 'https://github.com/Laxmi928/invictus',
    language: 'HTML · CSS · JavaScript',
  },
];

export function GitHubActivity() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'live' | 'fallback'>('loading');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=6`,
            { signal: controller.signal }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        if (!active) return;

        setUser(userData);
        setRepos(Array.isArray(reposData) ? reposData.slice(0, 6) : []);
        setStatus('live');
      } catch {
        if (active) {
          setStatus('fallback');
        }
      }
    }

    loadGitHub();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const hasLiveRepos = status === 'live' && repos.length > 0;

  return (
    <section
      id="github"
      className="relative border-t border-white/[0.06] bg-white/[0.01] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              06 · Open Source &amp; Code
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Building, Learning &amp; Contributing
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              Explore public repositories, experiments, and project codebases directly on GitHub.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg bg-violet-600 px-5 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-4">
                {status === 'live' && user?.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={`${user.name || user.login} GitHub avatar`}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-xl border border-white/15 object-cover"
                  />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-100">
                    <FaGithub className="h-7 w-7" aria-hidden="true" />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-semibold text-white">
                    {user?.name || PROFILE.fullName}
                  </h3>
                  <p className="truncate font-mono text-xs text-violet-300">
                    @{PROFILE.githubUsername}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-zinc-300">
                {user?.bio ||
                  'Electronics & Communication Engineering undergraduate building web interfaces, React applications, and hackathon projects.'}
              </p>

              {/* Show numeric counts ONLY when fetched live from GitHub API */}
              {status === 'live' && user && (
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                  <div>
                    <dt className="text-xs text-zinc-400">Public Repos</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                      {user.public_repos}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-400">Followers</dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">
                      {user.followers}
                    </dd>
                  </div>
                </dl>
              )}

              <div className="mt-6 border-t border-white/[0.08] pt-5 text-xs leading-relaxed text-zinc-400">
                JavaScript · React.js · Python · TypeScript · Tailwind CSS · HTML &amp; CSS
              </div>
            </div>

            <div className="mt-6 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-zinc-100 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <span>View Contribution Activity on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Repository Showcase */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between pb-4">
              <h3 className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                <GitBranch className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                <span>
                  {hasLiveRepos ? 'Recently Updated Repositories' : 'Verified Public Repositories'}
                </span>
              </h3>
              <span className="text-xs text-zinc-500">
                {status === 'loading'
                  ? 'Checking GitHub...'
                  : hasLiveRepos
                    ? 'From GitHub'
                    : 'Direct Links'}
              </span>
            </div>

            {status === 'loading' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[0, 1].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="glass-panel h-36 animate-pulse rounded-xl p-5"
                  />
                ))}
              </div>
            ) : hasLiveRepos ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="flex items-center gap-2 truncate font-mono text-[14px] font-medium text-white group-hover:text-violet-300">
                          <BookOpen className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                          <span className="truncate">{repo.name}</span>
                        </h4>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-zinc-400">
                        {repo.description || 'Public repository hosted on GitHub.'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                      <span>{repo.language || 'Codebase'}</span>
                      <span className="tabular-nums">
                        Updated {new Date(repo.updated_at).toLocaleDateString('en-US', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {VERIFIED_STATIC_REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-xl p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="flex items-center gap-2 truncate font-mono text-[14px] font-medium text-white group-hover:text-violet-300">
                          <BookOpen className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                          <span className="truncate">{repo.name}</span>
                        </h4>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-zinc-400">
                        {repo.description}
                      </p>
                    </div>
                    <p className="mt-4 text-xs text-zinc-500">{repo.language}</p>
                  </a>
                ))}
              </div>
            )}

            {/* Honest contribution calendar note */}
            <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.015] p-5">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-[13.5px] leading-relaxed text-zinc-400">
                  Live commit history and contribution graphs are viewable directly on GitHub to keep every activity metric accurate.
                </p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 whitespace-nowrap shrink-0 transition-colors hover:text-violet-200"
                >
                  <span>github.com/{PROFILE.githubUsername}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

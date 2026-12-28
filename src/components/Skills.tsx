import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  SiC,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiPlotly,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWhatsapp,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { Cpu, Database, HardDrive, Layers, Sparkles, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

function renderSkillIcon(iconKey: string, color: string): ReactNode {
  const props = { className: 'h-4 w-4 shrink-0', style: { color }, 'aria-hidden': true as const };

  switch (iconKey) {
    case 'javascript':
      return <SiJavascript {...props} />;
    case 'python':
      return <SiPython {...props} />;
    case 'java':
      return <FaJava {...props} />;
    case 'c':
      return <SiC {...props} />;
    case 'html':
      return <SiHtml5 {...props} />;
    case 'css':
      return <SiCss {...props} />;
    case 'react':
      return <SiReact {...props} />;
    case 'numpy':
      return <SiNumpy {...props} />;
    case 'plotly':
      return <SiPlotly {...props} />;
    case 'mongodb':
      return <SiMongodb {...props} />;
    case 'postgresql':
      return <SiPostgresql {...props} />;
    case 'nodejs':
      return <SiNodedotjs {...props} />;
    case 'express':
      return <SiExpress {...props} />;
    case 'typescript':
      return <SiTypescript {...props} />;
    case 'supabase':
      return <SiSupabase {...props} />;
    case 'tailwind':
      return <SiTailwindcss {...props} />;
    case 'context':
      return <Layers {...props} />;
    case 'storage':
      return <HardDrive {...props} />;
    case 'vscode':
      return <Terminal {...props} />;
    case 'git':
      return <SiGit {...props} />;
    case 'github':
      return <SiGithub {...props} />;
    case 'vite':
      return <SiVite {...props} />;
    case 'lucide':
      return <Sparkles {...props} />;
    case 'gemini':
      return <SiGooglegemini {...props} />;
    case 'groq':
      return <Cpu {...props} />;
    case 'whatsapp':
      return <SiWhatsapp {...props} />;
    default:
      return <Database {...props} />;
  }
}

type SkillFilter = 'all' | 'core' | 'project';

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.tier === filter);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-white/[0.01] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              02 · Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Technical Stack &amp; Tools
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              Organized cleanly between core foundations and technologies applied inside individual projects.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="group"
            aria-label="Filter skill categories"
            className="inline-flex self-start rounded-lg border border-white/10 bg-[#0e0e16] p-1"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'core', label: 'Core Skills' },
                { id: 'project', label: 'Project Stack' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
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

        {/* Categorized responsive grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const isWide =
              category.id === 'languages' || category.id === 'backend-project';
            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`glass-panel glass-panel-hover flex flex-col rounded-2xl p-6 ${
                  isWide && filter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                  <div>
                    <h3 className="font-display text-lg font-medium text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">
                      {category.description}
                    </p>
                  </div>
                  <span className="text-[11.5px] font-medium text-violet-300/85 whitespace-nowrap shrink-0">
                    {category.tierLabel}
                  </span>
                </div>

                {/* Clean unboxed icon + label grid (zero pills, zero progress bars) */}
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:grid-cols-3">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-2.5 text-[14px] text-zinc-200 transition-colors hover:text-white"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/[0.04] transition-transform duration-200 group-hover:scale-105">
                        {renderSkillIcon(skill.iconKey, skill.accentColor)}
                      </span>
                      <span className="truncate font-medium" title={skill.name}>
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

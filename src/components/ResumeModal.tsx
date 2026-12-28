import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0f0f17] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-2xl font-semibold text-white"
                >
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {PROFILE.education} · {PROFILE.institution}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {PROFILE.location} · {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume summary"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-zinc-300">
              <div>
                <h4 className="text-xs font-medium tracking-[0.14em] text-violet-300 uppercase">
                  Technical Skills
                </h4>
                <div className="mt-2.5 space-y-1.5">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="leading-relaxed">
                      <span className="font-medium text-zinc-100">{cat.title}: </span>
                      <span className="text-zinc-400">
                        {cat.items.map((i) => i.name).join(', ')}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-medium tracking-[0.14em] text-violet-300 uppercase">
                  Featured Projects
                </h4>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-medium text-zinc-100">
                        {project.title}{' '}
                        <span className="font-normal text-zinc-500">
                          — {project.category}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-medium tracking-[0.14em] text-violet-300 uppercase">
                  Achievements
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-[13.5px]">
                  {ACHIEVEMENTS.map((a) => (
                    <li key={a.id} className="text-zinc-300">
                      <span className="font-medium text-zinc-100">{a.rank}: </span>
                      {a.title} ({a.subtitle})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-medium tracking-[0.14em] text-violet-300 uppercase">
                  Positions of Responsibility
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-[13.5px]">
                  {LEADERSHIP.map((l) => (
                    <li key={l.id} className="text-zinc-300">
                      <span className="font-medium text-zinc-100">{l.role}</span> —{' '}
                      {l.organization}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5 print:hidden">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-violet-500 cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print Summary</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

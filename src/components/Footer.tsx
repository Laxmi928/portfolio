import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.07] bg-[#060609]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-medium text-zinc-200">
            Designed &amp; Developed by {PROFILE.fullName}.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            &copy; {year} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-violet-400/45 hover:text-white"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-violet-400/45 hover:text-white"
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-violet-400/45 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/45 hover:text-white cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

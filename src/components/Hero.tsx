import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HERO_IMAGE, PROFILE } from '../data/portfolio';

const MARQUEE_ITEMS = [
  'Web Development',
  'Full-Stack Projects',
  'AI-Powered Applications',
  'React & TypeScript',
  'Hackathon Builder',
  'ECE Undergraduate',
  'BPIT Delhi',
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-20"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_68%_55%_at_50%_30%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-violet-600/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] left-[-12%] h-[420px] w-[420px] rounded-full bg-blue-500/8 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid w-full grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="font-sans text-sm font-medium tracking-[0.14em] text-violet-300 uppercase">
              {PROFILE.kicker}
            </p>

            <h1
              className="mt-3 font-display font-semibold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.65rem, 5vw, 4.1rem)', lineHeight: 1.06 }}
            >
              {PROFILE.heroName}
            </h1>

            <div className="mt-4 flex h-9 items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-gradient-to-r from-violet-300 via-purple-200 to-blue-300 bg-clip-text font-display text-xl font-medium text-transparent sm:text-2xl"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="mt-6 max-w-xl text-[15.5px] leading-[1.7] text-zinc-300">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-violet-500 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:border-violet-400/45 hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex items-center gap-5">
              <span className="text-xs font-medium tracking-wide text-zinc-500">
                Find me on
              </span>
              <span className="h-px w-8 bg-white/10" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-200 hover:border-violet-400/45 hover:text-white"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-200 hover:border-violet-400/45 hover:text-white"
                >
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send an email to Laxmi"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-zinc-300 transition-all duration-200 hover:border-violet-400/45 hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Portrait visual + clean code card below */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center gap-4 lg:col-span-6 lg:pl-6"
          >
            {/* Architectural portrait frame with soft ambient border */}
            <div className="relative mx-auto w-full max-w-[410px] overflow-hidden rounded-2xl border border-violet-300/20 bg-[#0b0b12] shadow-2xl shadow-black/50 lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                {!imageError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Portrait of Laxmi Kumari"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[50%_40%]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#131024] via-[#0b0b12] to-[#0d1729]" />
                )}

                {/* Subtle bottom vignette to blend portrait into dark palette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080c]/60 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* Compact glass code editor card positioned cleanly below the portrait */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel mx-auto w-full max-w-[410px] overflow-hidden rounded-xl shadow-xl shadow-black/40 lg:ml-auto lg:mr-0"
            >
              {/* Minimal editor chrome */}
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[11.5px] text-zinc-400">
                  profile.ts
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  TS
                </span>
              </div>

              {/* Code snippet (strictly verified facts) */}
              <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-[1.6] text-zinc-300 sm:px-5">
                <code>
                  <span className="text-violet-300">const</span>{' '}
                  <span className="text-blue-200">developer</span>{' '}
                  <span className="text-zinc-500">=</span>{' '}
                  <span className="text-zinc-400">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-zinc-400">name:</span>{' '}
                  <span className="text-emerald-200/90">&quot;Laxmi Singh&quot;</span>
                  <span className="text-zinc-500">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-zinc-400">degree:</span>{' '}
                  <span className="text-emerald-200/90">&quot;B.Tech ECE · BPIT Delhi&quot;</span>
                  <span className="text-zinc-500">,</span>
                  {'\n'}
                  {'  '}
                  <span className="text-zinc-400">focus:</span>{' '}
                  <span className="text-zinc-400">[</span>
                  <span className="text-emerald-200/90">&quot;React&quot;</span>
                  <span className="text-zinc-500">, </span>
                  <span className="text-emerald-200/90">&quot;Full-Stack&quot;</span>
                  <span className="text-zinc-500">, </span>
                  <span className="text-emerald-200/90">&quot;AI&quot;</span>
                  <span className="text-zinc-400">]</span>
                  <span className="text-zinc-500">,</span>
                  {'\n'}
                  <span className="text-zinc-400">{'};'}</span>
                </code>
              </pre>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator + subtle editorial marquee divider */}
      <div className="relative">
        <div className="mx-auto flex max-w-6xl justify-center pb-5 px-6 lg:justify-start lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-violet-300 cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
          </button>
        </div>

        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3"
        >
          <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-10 text-xs font-medium tracking-[0.14em] text-zinc-500 uppercase"
                >
                  <span>{item}</span>
                  <span className="text-violet-400/50">·</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

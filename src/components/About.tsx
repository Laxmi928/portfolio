import { motion } from 'framer-motion';
import { ABOUT_CARDS, ABOUT_PARAGRAPHS, CURRENTLY_EXPLORING } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Narrative heading & story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              01 · About
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              A Little About Me
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-zinc-300">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Right: Four information cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 self-start sm:grid-cols-2 lg:col-span-6"
          >
            {ABOUT_CARDS.map((card) => (
              <div
                key={card.label}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-xl p-6"
              >
                <span className="text-xs font-medium tracking-[0.12em] text-violet-300/90 uppercase">
                  {card.label}
                </span>
                <p className="mt-3 font-display text-[17px] font-medium leading-snug text-zinc-100">
                  {card.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Currently Exploring clean horizontal band */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 border-t border-white/[0.08] pt-8"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <h3 className="text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase whitespace-nowrap shrink-0">
              Currently Exploring
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-zinc-200">
              {CURRENTLY_EXPLORING.map((topic, idx) => (
                <span key={topic} className="inline-flex items-center gap-5">
                  <span className="transition-colors hover:text-violet-300">{topic}</span>
                  {idx < CURRENTLY_EXPLORING.length - 1 && (
                    <span aria-hidden="true" className="text-violet-400/50">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

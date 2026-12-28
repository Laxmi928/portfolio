import { motion } from 'framer-motion';
import { Award, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';

function AchievementIcon({ id }: { id: string }) {
  if (id === 'girls-hackdays') {
    return <Trophy className="h-5 w-5 text-violet-300" aria-hidden="true" />;
  }
  if (id === 'invictus-dtu') {
    return <Medal className="h-5 w-5 text-blue-300" aria-hidden="true" />;
  }
  return <Award className="h-5 w-5 text-zinc-300" aria-hidden="true" />;
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/[0.06] bg-white/[0.01] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
            04 · Recognition
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Milestones &amp; Achievements
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
            Hackathon wins and finalist appearances earned through collaborative engineering and product thinking.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative overflow-hidden rounded-2xl border p-7 transition-all duration-200 ${
                item.featured
                  ? 'border-violet-400/25 bg-gradient-to-br from-violet-500/[0.08] via-[#101018] to-[#0d0d14] hover:border-violet-400/45'
                  : 'glass-panel glass-panel-hover'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold tracking-[0.14em] text-violet-300 uppercase">
                    {item.rank}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <AchievementIcon id={item.id} />
                </span>
              </div>

              <p className="mt-3.5 text-[15px] leading-relaxed text-zinc-300">
                {item.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.07] pt-4 text-[13.5px] text-zinc-400">
                {item.details.map((detail, detailIdx) => (
                  <span key={detail} className="inline-flex items-center gap-3">
                    <span>{detail}</span>
                    {detailIdx < item.details.length - 1 && (
                      <span aria-hidden="true" className="text-violet-400/50">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

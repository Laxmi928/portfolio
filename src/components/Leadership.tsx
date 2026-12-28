import { motion } from 'framer-motion';
import { LEADERSHIP, LEADERSHIP_HIGHLIGHTS } from '../data/portfolio';

export function Leadership() {
  return (
    <section id="leadership" className="relative border-t border-white/[0.06] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Heading and themes */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
              05 · Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Beyond Development
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-zinc-300">
              Active involvement in technical communities and student ambassador programs alongside engineering coursework.
            </p>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <h3 className="text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                Key Focus Areas
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-zinc-300">
                {LEADERSHIP_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-violet-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Clean vertical editorial timeline */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {LEADERSHIP.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col gap-3 py-7 transition-colors sm:flex-row sm:items-start sm:gap-8"
                >
                  <span className="font-mono text-sm font-medium text-violet-300 tabular-nums shrink-0 sm:pt-1">
                    {item.index}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-violet-200">
                        {item.role}
                      </h3>
                      <span aria-hidden="true" className="text-zinc-600">
                        —
                      </span>
                      <span className="text-[15px] font-medium text-zinc-300">
                        {item.organization}
                      </span>
                    </div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-400">
                      {item.focus}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section id="stack" className="border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c687]">
            03 / Technical Skills
          </span>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-medium tracking-tight text-zinc-50 sm:text-4xl">
              Data analysis to{' '}
              <span className="font-serif italic font-normal text-zinc-300">
                production APIs
              </span>
            </h2>
            <p className="max-w-md text-sm text-zinc-400">
              End-to-end toolkit spanning exploratory analysis, machine learning models, BI
              dashboards, and web backends.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 65} className="h-full bg-[#0d0d10]">
              <div className="flex h-full flex-col justify-between p-6 transition-colors hover:bg-[#121216]">
                <div>
                  <h3 className="text-base font-medium text-zinc-100">{group.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{group.subtitle}</p>

                  <ul className="mt-6 space-y-4">
                    {group.items.map((item) => (
                      <li key={item.name} className="border-t border-white/[0.05] pt-3">
                        <div className="font-mono text-xs font-medium text-zinc-200">
                          {item.name}
                        </div>
                        <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {item.detail}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

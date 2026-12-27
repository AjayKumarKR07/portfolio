import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c687]">
                02 / Experience &amp; Education
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-zinc-50 sm:text-4xl">
                Applied training &amp;{' '}
                <span className="font-serif italic font-normal text-zinc-300">
                  academic foundation
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Combining Information Science and Engineering fundamentals at HKBK College of
                Engineering with hands-on internship delivery at Infosys Springboard 7.0.
              </p>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {EXPERIENCE.map((item, idx) => {
              const isOpen = expandedId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 70}>
                  <div
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-white/[0.16] bg-[#111114]'
                        : 'border-white/[0.07] bg-white/[0.015] hover:border-white/[0.14]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-500">
                          <span className="text-[#e5c687]">{item.period}</span>
                          <span>·</span>
                          <span>{item.subtitle}</span>
                        </div>
                        <h3 className="text-lg font-medium text-zinc-100 sm:text-xl">
                          {item.role}{' '}
                          <span className="font-normal text-zinc-400">· {item.organization}</span>
                        </h3>
                        <p className="pt-1 text-sm leading-relaxed text-zinc-400">
                          {item.summary}
                        </p>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-zinc-100' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/[0.06] px-6 pt-5 pb-6">
                        <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-300">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e5c687]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

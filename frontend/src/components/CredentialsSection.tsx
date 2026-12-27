import { Award, BadgeCheck } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

export function CredentialsSection() {
  return (
    <section id="achievements" className="border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c687]">
            04 / Achievements &amp; Certifications
          </span>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-zinc-50 sm:text-4xl">
            Hackathon wins &amp;{' '}
            <span className="font-serif italic font-normal text-zinc-300">
              verified learning
            </span>
          </h2>
        </Reveal>

        <div className="perspective-container mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <TiltCard
                maxTilt={5}
                className="group h-full rounded-2xl border border-white/[0.08] bg-[#111114]/90 p-6 backdrop-blur-sm transition-colors hover:border-white/[0.2]"
              >
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
                      <span className="inline-flex items-center gap-1.5 rounded border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 text-[#e5c687]">
                        <Award className="h-3 w-3" />
                        Hackathon
                      </span>
                      <span>{item.year}</span>
                    </div>

                    <h3 className="mt-5 text-lg font-medium leading-snug tracking-tight text-zinc-100 transition-transform duration-300 group-hover:[transform:translateZ(14px)]">
                      {item.award}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-zinc-400">{item.event}</p>
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-4 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-center">
              <h3 className="text-base font-medium text-zinc-100">Certifications</h3>
              <span className="font-mono text-xs text-zinc-500">
                NPTEL · Oracle · IBM Cognitive Class · Simplilearn
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-[#e5c687]">
                    <BadgeCheck className="h-4 w-4 shrink-0" />
                    <span className="font-mono uppercase tracking-wider">{cert.issuer}</span>
                  </div>
                  <div className="mt-3 text-sm font-medium text-zinc-200">{cert.title}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

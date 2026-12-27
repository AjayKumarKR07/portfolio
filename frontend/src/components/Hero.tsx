import { ArrowDownRight, ArrowUpRight, Github, Instagram, Linkedin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { XIcon } from './SocialIcons';

interface HeroProps {
  onOpenConnect: () => void;
}

export function Hero({ onOpenConnect }: HeroProps) {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {PROFILE.availability}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {PROFILE.role} · {PROFILE.location} · {PROFILE.timezoneLabel}
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="max-w-3xl text-4xl font-medium tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
                {PROFILE.headlineLeading}{' '}
                <span className="font-serif text-[1.08em] font-normal italic text-[#e5c687]">
                  {PROFILE.headlineAccentOne}
                </span>{' '}
                {PROFILE.headlineMiddle}{' '}
                <span className="font-serif text-[1.08em] font-normal italic text-[#e5c687]">
                  {PROFILE.headlineAccentTwo}
                </span>{' '}
                products.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {PROFILE.bio}
              </p>
            </Reveal>

            <Reveal delay={230}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-medium text-zinc-950 transition-all hover:bg-white"
                >
                  <span>Selected Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <span>Connect</span>
                </button>

                <div className="ml-0 flex items-center gap-2 sm:ml-4">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <XIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={180}>
              <div className="mx-auto w-full max-w-[290px] sm:max-w-[320px] lg:max-w-none">
                <div className="group rounded-2xl border border-white/[0.12] bg-[#111114] p-2.5 shadow-2xl transition-colors duration-300 hover:border-white/[0.22]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-200">
                    <img
                      src={profilePhoto}
                      alt={`${PROFILE.name} — ${PROFILE.role}`}
                      className="h-full w-full object-cover object-top brightness-[0.95] contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between px-1 pb-0.5 font-mono text-[11px]">
                    <div>
                      <div className="text-zinc-200">{PROFILE.name}</div>
                      <div className="text-[10px] text-zinc-500">{PROFILE.role}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e5c687]" />
                      Bengaluru
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={300}>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
            {PROFILE.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  {item.label}
                </span>
                <span className="text-sm font-medium text-zinc-200">{item.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={350}>
          <div className="mt-8 flex items-center justify-between border-t border-white/[0.04] pt-4 text-xs text-zinc-500">
            <span className="font-mono">DATA ANALYTICS · MACHINE LEARNING · FULL-STACK</span>
            <a
              href="#achievements"
              className="inline-flex items-center gap-1 font-mono text-zinc-400 transition-colors hover:text-[#e5c687]"
            >
              <span>Hackathons &amp; Credentials</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

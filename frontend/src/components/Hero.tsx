import { ArrowDownRight, ArrowUpRight, Github, Instagram, Linkedin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { XIcon } from './SocialIcons';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onOpenConnect: () => void;
}

export function Hero({ onOpenConnect }: HeroProps) {
  return (
    <section id="top" className="relative pt-28 pb-20 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Centered circular portrait with 3D perspective tilt & orbital halo */}
          <Reveal>
            <div className="perspective-container relative mb-7">
              <div
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -inset-6 -z-10 rounded-full bg-radial from-[#e5c687]/18 via-transparent to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="animate-orbit-spin pointer-events-none -inset-3 absolute -z-10 rounded-full border border-[#e5c687]/25"
              />

              <TiltCard
                maxTilt={10}
                className="group rounded-full border border-white/[0.15] bg-[#111114]/90 p-1.5 shadow-2xl backdrop-blur-sm transition-colors duration-300 hover:border-[#e5c687]/45"
              >
                <div className="relative h-36 w-36 overflow-hidden rounded-full border border-white/[0.12] bg-zinc-200 transition-transform duration-300 group-hover:[transform:translateZ(18px)] sm:h-44 sm:w-44">
                  <img
                    src={profilePhoto}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                    className="h-full w-full scale-[1.06] object-cover object-[50%_14%] brightness-[0.96] contrast-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.11]"
                  />
                </div>
              </TiltCard>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mb-6 flex flex-col items-center gap-2.5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-[11px] text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                {PROFILE.name} · {PROFILE.role} · {PROFILE.location} · {PROFILE.timezoneLabel}
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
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

          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.bio}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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

              <div className="flex items-center gap-2">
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

        <Reveal delay={300}>
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 text-center sm:grid-cols-3">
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
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.04] pt-4 text-xs text-zinc-500">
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

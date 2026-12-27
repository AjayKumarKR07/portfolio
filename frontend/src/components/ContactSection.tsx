import { ArrowUpRight, Github, Instagram, Linkedin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { XIcon } from './SocialIcons';
import { TiltCard } from './TiltCard';

const SOCIAL_CARDS = [
  {
    label: 'X / Twitter',
    handle: '@ajaykumarkr2005',
    href: PROFILE.socials.x,
    description: 'Updates, hackathon notes, and tech thoughts.',
    icon: <XIcon className="h-4 w-4" />,
  },
  {
    label: 'Instagram',
    handle: '@allu_ajay_0_7',
    href: PROFILE.socials.instagram,
    description: 'Connect directly and follow along.',
    icon: <Instagram className="h-4 w-4" />,
  },
  {
    label: 'GitHub',
    handle: 'Repositories',
    href: PROFILE.socials.github,
    description: 'Source code for data, ML, and web builds.',
    icon: <Github className="h-4 w-4" />,
  },
  {
    label: 'LinkedIn',
    handle: 'Profile',
    href: PROFILE.socials.linkedin,
    description: 'Experience, credentials, and career updates.',
    icon: <Linkedin className="h-4 w-4" />,
  },
];

interface ContactSectionProps {
  onOpenConnect: () => void;
}

export function ContactSection({ onOpenConnect }: ContactSectionProps) {
  return (
    <section id="contact" className="border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c687]">
                05 / Connect
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.08]">
                Open to{' '}
                <span className="font-serif italic font-normal text-[#e5c687]">
                  data science &amp; engineering
                </span>{' '}
                roles.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
                Seeking data science internships, data analyst roles, or full-stack engineering
                opportunities in Bengaluru or remote. Connect on any channel or leave your details.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  <Send className="h-4 w-4" />
                  <span>Connect</span>
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="perspective-container grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SOCIAL_CARDS.map((card, idx) => (
                <Reveal key={card.label} delay={idx * 65}>
                  <TiltCard
                    maxTilt={6}
                    className="group h-full rounded-2xl border border-white/[0.08] bg-[#111114]/90 backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.22]"
                  >
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 flex h-full flex-col justify-between p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-200 transition-all duration-300 group-hover:[transform:translateZ(20px)] group-hover:border-[#e5c687]/40 group-hover:text-[#e5c687]">
                          {card.icon}
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
                      </div>

                      <div className="mt-6 transition-transform duration-300 group-hover:[transform:translateZ(12px)]">
                        <div className="text-base font-medium text-zinc-100">{card.label}</div>
                        <div className="mt-0.5 font-mono text-xs text-[#e5c687]">{card.handle}</div>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                          {card.description}
                        </p>
                      </div>
                    </a>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

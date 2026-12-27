import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Data & ML', 'AI & Full-Stack'];

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5c687]">
                01 / Selected Work
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-zinc-50 sm:text-4xl">
                Data-driven systems &amp;{' '}
                <span className="font-serif italic font-normal text-zinc-300">
                  applied AI builds
                </span>
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] p-1"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="perspective-container mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((project, idx) => {
            const isFeatured = filtered.length === 3 && idx === 0;
            return (
              <Reveal key={project.id} delay={idx * 70} className={isFeatured ? 'lg:col-span-2' : ''}>
                <TiltCard
                  maxTilt={isFeatured ? 3 : 4.5}
                  className="group h-full rounded-2xl border border-white/[0.08] bg-[#111114]/90 backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.2]"
                >
                  <article
                    className={`relative z-10 flex h-full flex-col justify-between p-6 ${
                      isFeatured ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
                    }`}
                  >
                    <div className={`${isFeatured ? 'lg:col-span-6' : ''}`}>
                      <div className="mb-5 flex items-center justify-between font-mono text-xs text-zinc-500">
                        <span className="flex items-center gap-2">
                          <span className="text-[#e5c687]">{project.index}</span>
                          <span>/</span>
                          <span>{project.category}</span>
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full text-left transition-transform duration-300 group-hover:[transform:translateZ(18px)] focus:outline-none"
                        aria-label={`Open case study for ${project.title}`}
                      >
                        <ProjectPreview variant={project.previewVariant} />
                      </button>
                    </div>

                    <div
                      className={`flex flex-col justify-between ${
                        isFeatured ? 'mt-6 lg:col-span-6 lg:mt-0' : 'mt-6 flex-1'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-xl font-medium tracking-tight text-zinc-50 sm:text-2xl">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[11px] text-zinc-500">
                            {project.context}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#e5c687]/90">{project.tagline}</p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/[0.07] pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-100 transition-colors hover:text-[#e5c687]"
                          >
                            <span>Project Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>

                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

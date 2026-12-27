import { Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useModalBehavior(Boolean(project), onClose);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#111114] p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#e5c687]">
              {project.index} / {project.category} · {project.year}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-medium tracking-tight text-zinc-50 sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectPreview variant={project.previewVariant} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:grid-cols-3">
          {project.highlights.map((item) => (
            <div key={item.label}>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {item.label}
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-100">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-7 space-y-5 text-sm leading-relaxed text-zinc-300">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Problem Context
            </h4>
            <p className="mt-1.5 text-zinc-300">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Implementation &amp; Architecture
            </h4>
            <p className="mt-1.5 text-zinc-300">{project.architecture}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Key Deliverables
            </h4>
            <ul className="mt-2 space-y-2 text-zinc-300">
              {project.deliverables.map((bullet) => (
                <li key={bullet} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e5c687]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 border-t border-white/[0.08] pt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

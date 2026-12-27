import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <div className="font-mono">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript &amp; Tailwind
        </div>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollProgress } from '../hooks/useScrollProgress';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#stack' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenConnect: () => void;
}

export function Navbar({ onOpenConnect }: NavbarProps) {
  const { progress, scrolled } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#09090b]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="h-[1.5px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-[#e5c687]/80 transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] font-mono text-[11px] text-[#e5c687] transition-colors group-hover:border-[#e5c687]/50">
            {PROFILE.monogram}
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenConnect}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.07] hover:text-white sm:inline-flex"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#e5c687]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090b]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConnect();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs text-zinc-200"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#e5c687]" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

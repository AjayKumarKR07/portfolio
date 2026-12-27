import type { PreviewVariant } from '../data/portfolio';

interface ProjectPreviewProps {
  variant: PreviewVariant;
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  if (variant === 'analytics') {
    const bars = [
      { sprint: 'S1', height: 48 },
      { sprint: 'S2', height: 62 },
      { sprint: 'S3', height: 55 },
      { sprint: 'S4', height: 76 },
      { sprint: 'S5', height: 84 },
      { sprint: 'S6', height: 92 },
    ];
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c0c0f] p-4 font-mono text-[11px]">
        <div className="flex items-center justify-between text-zinc-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            sprint:defect-analytics
          </span>
          <span className="text-[#e5c687]">Gemini AI Active</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-[10px]">
          <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
            <div className="text-zinc-500">RESOLUTION</div>
            <div className="mt-0.5 text-xs text-zinc-200">Tracked</div>
          </div>
          <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
            <div className="text-zinc-500">AVG TIME</div>
            <div className="mt-0.5 text-xs text-zinc-200">Sprint Live</div>
          </div>
          <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
            <div className="text-zinc-500">WORKLOAD</div>
            <div className="mt-0.5 text-xs text-emerald-400">Balanced</div>
          </div>
        </div>

        <div className="mt-4 flex h-14 items-end gap-2">
          {bars.map((bar, idx) => (
            <div key={bar.sprint} className="flex flex-1 flex-col items-center gap-1">
              <div
                style={{ height: `${bar.height}%` }}
                className={`w-full rounded-t-sm transition-all duration-500 group-hover:scale-y-105 ${
                  idx >= 4 ? 'bg-[#e5c687]/80 group-hover:bg-[#e5c687]' : 'bg-white/15 group-hover:bg-white/25'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'prediction') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c0c0f] p-4 font-mono text-[11px]">
        <div className="flex items-center justify-between text-zinc-500">
          <span>mandi-forecast · random_forest</span>
          <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-[10px] text-emerald-400">
            Data.gov.in + Agmarknet
          </span>
        </div>

        <div className="mt-3">
          <svg
            viewBox="0 0 280 76"
            className="h-20 w-full overflow-visible"
            aria-hidden="true"
          >
            <line x1="0" y1="64" x2="280" y2="64" stroke="rgba(255,255,255,0.08)" />
            <line x1="0" y1="36" x2="280" y2="36" stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
            <polyline
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
              points="4,56 44,48 84,52 124,38 164,41 196,28"
            />
            <polyline
              fill="none"
              stroke="#e5c687"
              strokeWidth="2"
              strokeDasharray="4 3"
              className="animate-dash-flow"
              points="196,28 232,20 272,14"
            />
            <circle cx="196" cy="28" r="3" fill="#e5c687" />
            <circle cx="272" cy="14" r="5" fill="rgba(52,211,153,0.22)" className="animate-ping" />
            <circle cx="272" cy="14" r="3" fill="#34d399" />
          </svg>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[10px] text-zinc-400">
          <span>Weather Signals</span>
          <span>Crop Disease Check</span>
          <span className="text-[#e5c687]">Marketplace</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c0c0f] p-4 font-mono text-[11px]">
      <div className="flex items-center justify-between text-zinc-500">
        <span>rankmetric · audit.pdf</span>
        <span className="text-emerald-400">Core Web Vitals</span>
      </div>

      <div className="mt-4 space-y-2 text-[10.5px]">
        <div className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5">
          <span className="text-zinc-300">Keyword Rank History</span>
          <span className="text-[#e5c687]">Tracked</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5">
          <span className="text-zinc-300">Competitor Benchmark</span>
          <span className="text-zinc-400">AI Insights</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5">
          <span className="text-zinc-300">Automated PDF Export</span>
          <span className="text-emerald-400">MongoDB History</span>
        </div>
      </div>
    </div>
  );
}

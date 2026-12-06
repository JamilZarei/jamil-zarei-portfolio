"use client";

interface ProjectVisualProps {
  projectId: string;
  compact?: boolean;
}

export function ProjectVisual({ projectId, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? "h-40 sm:h-44" : "h-48 sm:h-56";

  return (
    <div
      aria-hidden="true"
      dir="ltr"
      style={{ direction: "ltr" }}
      className={`relative w-full overflow-hidden border-b border-white/10 bg-[#060c1b] ${heightClass}`}
    >
      {/* Subtle engineering dot-grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:16px_16px]" />

      {renderGraphic(projectId)}

      {/* Soft bottom fade into card body */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#081022] to-transparent" />
    </div>
  );
}

function renderGraphic(id: string) {
  switch (id) {
    case "flash-calculation-python-vba":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="flashFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {/* Axes */}
          <path d="M46 24 V146 H382" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" fill="none" />
          {/* Two-phase envelope */}
          <path
            d="M72 145 C95 88, 155 40, 224 46 C295 52, 326 95, 314 145 Z"
            fill="url(#flashFill)"
          />
          {/* Bubble point curve */}
          <path
            d="M72 145 C95 88, 155 40, 224 46"
            stroke="#22d3ee"
            strokeWidth="2.4"
            fill="none"
          />
          {/* Dew point curve */}
          <path
            d="M224 46 C295 52, 326 95, 314 145"
            stroke="#f59e0b"
            strokeWidth="2.4"
            fill="none"
          />
          {/* Quality iso-lines inside 2-phase */}
          <path
            d="M112 145 C135 102, 175 68, 224 46"
            stroke="rgba(56,189,248,0.4)"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M168 145 C185 110, 204 78, 224 46"
            stroke="rgba(251,191,36,0.4)"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />
          {/* Critical Point */}
          <circle cx="224" cy="46" r="10" fill="rgba(34,211,238,0.22)" />
          <circle cx="224" cy="46" r="4.5" fill="#22d3ee" />
          {/* Labels */}
          <text x="56" y="34" fill="#94a3b8" fontSize="10" fontFamily="monospace">P (psia)</text>
          <text x="342" y="162" fill="#94a3b8" fontSize="10" fontFamily="monospace">T (°F)</text>
          <text x="236" y="42" fill="#e0f2fe" fontSize="10" fontFamily="monospace">Critical Pt</text>
          <text x="155" y="116" fill="#67e8f9" fontSize="10" fontFamily="monospace">V + L Flash</text>
          <rect x="284" y="16" width="114" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(34,211,238,0.35)" />
          <text x="295" y="30" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">xlwings · Thermo</text>
        </svg>
      );

    case "carbonate-acidizing-simulator":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Wellbore vertical column */}
          <rect x="52" y="18" width="22" height="144" rx="4" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" strokeWidth="1.2" />
          {/* 4 Carbonate Layers with acid penetration */}
          {[
            { y: 24, h: 28, w: 235, label: "Zone 1 · k=85mD", color: "#f59e0b" },
            { y: 58, h: 28, w: 162, label: "Zone 2 · k=42mD", color: "#22d3ee" },
            { y: 92, h: 28, w: 288, label: "Zone 3 · k=140mD", color: "#fbbf24" },
            { y: 126, h: 28, w: 128, label: "Zone 4 · k=26mD", color: "#818cf8" },
          ].map((z) => (
            <g key={z.y}>
              <rect x="78" y={z.y} width="318" height={z.h} rx="4" fill="rgba(15,23,42,0.7)" stroke="rgba(148,163,184,0.16)" />
              <rect x="78" y={z.y + 4} width={z.w} height={z.h - 8} rx="3" fill={z.color} fillOpacity="0.28" stroke={z.color} strokeOpacity="0.7" />
              <text x={88} y={z.y + 18} fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">
                {z.label}
              </text>
            </g>
          ))}
          <text x="56" y="96" fill="#67e8f9" fontSize="9" fontFamily="monospace" transform="rotate(-90 63 96)">
            WELLBORE
          </text>
        </svg>
      );

    case "dfit-test-analysis":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <path d="M46 22 V148 H386" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" fill="none" />
          {/* Pressure decline P(G) */}
          <path
            d="M52 38 C110 50, 170 72, 238 96 C295 114, 342 126, 378 134"
            stroke="#22d3ee"
            strokeWidth="2.4"
            fill="none"
          />
          {/* G * dP/dG derivative hump */}
          <path
            d="M52 144 C112 132, 168 92, 214 66 C244 50, 272 78, 308 112 C338 134, 360 140, 378 142"
            stroke="#f59e0b"
            strokeWidth="2.2"
            fill="none"
          />
          {/* Tangent straight line to closure */}
          <line x1="52" y1="144" x2="252" y2="46" stroke="rgba(251,191,36,0.5)" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Closure pressure vertical guide */}
          <line x1="214" y1="24" x2="214" y2="148" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="214" cy="66" r="8" fill="rgba(251,191,36,0.25)" />
          <circle cx="214" cy="66" r="3.8" fill="#fbbf24" />
          <circle cx="214" cy="87" r="3.8" fill="#22d3ee" />
          <text x="222" y="36" fill="#fde68a" fontSize="10" fontFamily="monospace">Closure (Pc)</text>
          <text x="56" y="34" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">P(G)</text>
          <text x="292" y="96" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">G·dP/dG</text>
          <text x="330" y="163" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">G-Function</text>
        </svg>
      );

    case "mozdouran-water-production":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="resGlow" cx="48%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#22d3ee" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="210" cy="92" rx="165" ry="72" fill="url(#resGlow)" />
          {/* Topographic reservoir structure contours */}
          <ellipse cx="210" cy="92" rx="154" ry="64" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.2" />
          <ellipse cx="210" cy="92" rx="118" ry="48" fill="none" stroke="rgba(34,211,238,0.42)" strokeWidth="1.3" />
          <ellipse cx="210" cy="92" rx="82" ry="33" fill="none" stroke="rgba(251,191,36,0.52)" strokeWidth="1.4" />
          <ellipse cx="210" cy="92" rx="44" ry="18" fill="none" stroke="rgba(251,191,36,0.75)" strokeWidth="1.5" />
          {/* Gas-Water Contact dashed arc */}
          <path d="M58 124 Q210 154 362 118" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="5 4" fill="none" />
          {/* Wellhead markers */}
          {[
            { cx: 185, cy: 84, label: "MZ-12", color: "#fbbf24" },
            { cx: 238, cy: 96, label: "MZ-19", color: "#fbbf24" },
            { cx: 146, cy: 112, label: "MZ-07", color: "#22d3ee" },
            { cx: 288, cy: 110, label: "MZ-24", color: "#22d3ee" },
          ].map((w) => (
            <g key={w.label}>
              <circle cx={w.cx} cy={w.cy} r="7" fill={w.color} fillOpacity="0.22" />
              <circle cx={w.cx} cy={w.cy} r="3" fill={w.color} />
              <text x={w.cx + 7} y={w.cy - 4} fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                {w.label}
              </text>
            </g>
          ))}
          <text x="278" y="152" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">GWC Horizon</text>
        </svg>
      );

    case "sharif-reactive-flow-thesis":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="cfdCore" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
              <stop offset="45%" stopColor="#6366f1" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {/* Carbonate Core Cross-Section */}
          <rect x="44" y="34" width="332" height="110" rx="12" fill="url(#cfdCore)" stroke="rgba(56,189,248,0.35)" strokeWidth="1.4" />
          {/* Wormhole dissolution branches */}
          <path
            d="M44 89 C88 89, 114 78, 152 84 C192 90, 224 72, 272 78 C306 82, 330 74, 358 76"
            stroke="#22d3ee"
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M118 82 C144 64, 174 56, 212 52"
            stroke="#67e8f9"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M168 86 C198 106, 232 118, 280 122"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M232 76 C256 62, 278 56, 304 54"
            stroke="#38bdf8"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <text x="52" y="25" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">OpenFOAM · Pore-to-Core Reactive Flow</text>
          <text x="278" y="160" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">Porosity ε(x,t)</text>
        </svg>
      );

    case "ham-madar-crm":
      return (
        <div className="flex h-full items-center justify-center p-4">
          <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-indigo-400/30 bg-[#091124]/95 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <span dir="ltr" className="font-mono text-[9px] text-indigo-300">
                ham-madar · CRM Pipeline
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 p-3">
              {[
                { title: "Lead", color: "bg-cyan-400/25 border-cyan-400/40", w1: "w-4/5", w2: "w-3/5" },
                { title: "Active", color: "bg-indigo-400/25 border-indigo-400/40", w1: "w-full", w2: "w-2/3" },
                { title: "Won", color: "bg-emerald-400/25 border-emerald-400/40", w1: "w-3/4", w2: "w-1/2" },
              ].map((col) => (
                <div key={col.title} className="rounded-lg border border-white/10 bg-white/[0.02] p-2">
                  <div className="font-mono text-[8.5px] text-slate-400">{col.title}</div>
                  <div className={`mt-1.5 h-5 rounded border ${col.color}`} />
                  <div className={`mt-1.5 h-1.5 rounded bg-slate-600/60 ${col.w1}`} />
                  <div className={`mt-1 h-1.5 rounded bg-slate-700/60 ${col.w2}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "kolbe-booking-platform":
      return (
        <div className="flex h-full items-center justify-center p-4">
          <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-cyan-400/30 bg-[#091124]/95 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <span dir="ltr" className="font-mono text-[9px] text-cyan-300">
                kolbe-ir.vercel.app
              </span>
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                <span className="h-2 w-24 rounded bg-slate-500/60" />
                <span className="rounded bg-cyan-400/80 px-2 py-0.5 font-mono text-[8px] font-bold text-slate-950">
                  BOOK
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((idx) => (
                  <div key={idx} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                    <div
                      className={`h-9 ${
                        idx === 0
                          ? "bg-gradient-to-br from-cyan-500/35 to-indigo-500/25"
                          : idx === 1
                            ? "bg-gradient-to-br from-amber-500/30 to-cyan-500/20"
                            : "bg-gradient-to-br from-indigo-500/35 to-cyan-500/20"
                      }`}
                    />
                    <div className="space-y-1 p-1.5">
                      <div className="h-1.5 w-4/5 rounded bg-slate-500/70" />
                      <div className="h-1.5 w-1/2 rounded bg-cyan-400/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "sarvaragh-library":
    default:
      return (
        <div className="flex h-full items-center justify-center p-4">
          <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-indigo-400/30 bg-[#091124]/95 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <span dir="ltr" className="font-mono text-[9px] text-indigo-300">
                sarvaragh.vercel.app
              </span>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
                <span className="h-2 w-32 rounded bg-slate-500/60" />
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {[
                  "from-indigo-500/40 to-cyan-500/20",
                  "from-amber-500/35 to-rose-500/20",
                  "from-cyan-500/40 to-emerald-500/20",
                  "from-violet-500/40 to-indigo-500/20",
                ].map((grad, idx) => (
                  <div
                    key={idx}
                    className={`h-14 rounded-md border border-white/15 bg-gradient-to-b p-1.5 ${grad}`}
                  >
                    <div className="h-1 w-3/4 rounded bg-white/40" />
                    <div className="mt-1 h-1 w-1/2 rounded bg-white/25" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
  }
}

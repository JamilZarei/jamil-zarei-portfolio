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
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="crmHub" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Co-orbital CRM rings inspired by the name Ham-Madar */}
          <circle cx="164" cy="92" r="68" fill="url(#crmHub)" />
          <circle cx="164" cy="92" r="62" fill="none" stroke="rgba(129,140,248,0.32)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="164" cy="92" r="40" fill="none" stroke="rgba(34,211,238,0.45)" strokeWidth="1.3" />
          <circle cx="164" cy="92" r="18" fill="rgba(129,140,248,0.2)" stroke="#818cf8" strokeWidth="1.6" />
          <circle cx="164" cy="92" r="5" fill="#e0e7ff" />
          {/* Orbiting customer/deal nodes */}
          {[
            { cx: 164, cy: 30, color: "#22d3ee" },
            { cx: 218, cy: 62, color: "#fbbf24" },
            { cx: 198, cy: 132, color: "#34d399" },
            { cx: 112, cy: 118, color: "#818cf8" },
            { cx: 126, cy: 52, color: "#38bdf8" },
          ].map((node, idx) => (
            <g key={idx}>
              <line x1="164" y1="92" x2={node.cx} y2={node.cy} stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
              <circle cx={node.cx} cy={node.cy} r="7" fill={node.color} fillOpacity="0.2" />
              <circle cx={node.cx} cy={node.cy} r="3.4" fill={node.color} />
            </g>
          ))}
          {/* Minimal sales conversion sparkline on the right */}
          <path d="M258 134 H382" stroke="rgba(148,163,184,0.28)" strokeWidth="1" />
          <path
            d="M262 126 C284 122, 296 102, 318 96 C340 90, 354 66, 378 52"
            stroke="#22d3ee"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="378" cy="52" r="7" fill="rgba(34,211,238,0.22)" />
          <circle cx="378" cy="52" r="3.4" fill="#22d3ee" />
          <rect x="262" y="20" width="118" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(129,140,248,0.4)" />
          <text x="275" y="34" fill="#c7d2fe" fontSize="9.5" fontFamily="monospace">Sales Pipeline</text>
          <text x="266" y="150" fill="#94a3b8" fontSize="9" fontFamily="monospace">Lead → Deal → Won</text>
        </svg>
      );

    case "kolbe-booking-platform":
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="mountainGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="cabinWindow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Serene layered mountain contours */}
          <path
            d="M24 148 L112 72 L182 118 L266 56 L354 114 L396 86 V154 H24 Z"
            fill="url(#mountainGlow)"
          />
          <path
            d="M24 148 L112 72 L182 118 L266 56 L354 114 L396 86"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="1.5"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="M42 152 Q145 124 210 134 T384 144"
            stroke="rgba(34,211,238,0.3)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            fill="none"
          />
          {/* Minimalist A-frame Kolbe cabin */}
          <circle cx="210" cy="110" r="32" fill="url(#cabinWindow)" opacity="0.45" />
          <path
            d="M168 142 L210 74 L252 142 Z"
            fill="#0b152b"
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M182 142 L210 96 L238 142" stroke="rgba(103,232,249,0.45)" strokeWidth="1.2" fill="none" />
          {/* Warm glowing cabin window & doorway */}
          <polygon points="210,104 201,119 219,119" fill="#fbbf24" fillOpacity="0.85" />
          <rect x="203" y="125" width="14" height="17" rx="2" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" strokeWidth="1.2" />
          {/* Minimal map pin + subtle stars */}
          <circle cx="96" cy="40" r="2" fill="#fbbf24" opacity="0.8" />
          <circle cx="146" cy="30" r="1.5" fill="#67e8f9" opacity="0.7" />
          <circle cx="316" cy="36" r="1.8" fill="#67e8f9" opacity="0.7" />
          <rect x="266" y="16" width="128" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(34,211,238,0.38)" />
          <text x="276" y="30" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">kolbe-ir.vercel.app</text>
          <text x="44" y="34" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Next.js · FastAPI</text>
        </svg>
      );

    case "sarvaragh-library":
    default:
      return (
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="bookAura" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.3" />
              <stop offset="65%" stopColor="#22d3ee" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#060c1b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="210" cy="98" rx="145" ry="62" fill="url(#bookAura)" />
          {/* Minimalist open book with layered luminous pages */}
          {/* Outer back cover */}
          <path
            d="M116 132 Q162 118 210 132 Q258 118 304 132 L296 72 Q254 58 210 74 Q166 58 124 72 Z"
            fill="#0b152b"
            stroke="rgba(129,140,248,0.55)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Left rising page */}
          <path
            d="M210 132 Q168 112 128 122 L134 64 Q172 52 210 74 Z"
            fill="rgba(34,211,238,0.1)"
            stroke="#22d3ee"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Right rising page */}
          <path
            d="M210 132 Q252 112 292 122 L286 64 Q248 52 210 74 Z"
            fill="rgba(129,140,248,0.12)"
            stroke="#818cf8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Center spine & golden bookmark ribbon */}
          <line x1="210" y1="74" x2="210" y2="132" stroke="#e2e8f0" strokeWidth="1.4" />
          <path d="M236 62 V94 L242 88 L248 94 V64" fill="rgba(251,191,36,0.32)" stroke="#fbbf24" strokeWidth="1.3" />
          {/* Delicate text lines on left page */}
          <path d="M148 80 Q174 74 196 84" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" fill="none" />
          <path d="M146 93 Q174 87 196 97" stroke="rgba(148,163,184,0.35)" strokeWidth="1.2" fill="none" />
          <path d="M144 106 Q172 100 194 110" stroke="rgba(148,163,184,0.28)" strokeWidth="1.2" fill="none" />
          {/* Subtle discovery orbit arc above book */}
          <path d="M140 52 Q210 22 280 52" stroke="rgba(56,189,248,0.4)" strokeWidth="1.2" strokeDasharray="4 4" fill="none" />
          <circle cx="210" cy="36" r="4" fill="#fbbf24" />
          <rect x="258" y="14" width="136" height="22" rx="6" fill="rgba(15,23,42,0.85)" stroke="rgba(129,140,248,0.4)" />
          <text x="268" y="28" fill="#c7d2fe" fontSize="9.5" fontFamily="monospace">sarvaragh.vercel.app</text>
          <text x="38" y="30" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Open Library API</text>
        </svg>
      );
  }
}

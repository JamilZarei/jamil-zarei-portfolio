"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Activity, Terminal } from "lucide-react";
import type { Locale } from "@/lib/locale";

export function HeroInteractiveCard({ locale }: { locale: Locale }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });

  const rotateY = useTransform(smoothX, [0, 1], [-9, 9]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);

  const glareX = useTransform(smoothX, [0, 1], [15, 85]);
  const glareY = useTransform(smoothY, [0, 1], [15, 85]);
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(34, 211, 238, 0.16), transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Both curves pass mathematically through the exact intersection point (198, 64)
  const iprPath = "M34 24 Q122 28, 198 64 Q264 95, 314 126";
  const iprFillPath = "M34 24 Q122 28, 198 64 Q264 95, 314 126 L34 126 Z";
  const vlpPath = "M42 106 Q124 92, 198 64 Q268 38, 336 20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.12 }}
      className="relative h-full w-full"
      style={{ perspective: 1100 }}
    >
      {/* Subtle ambient glow behind the 3D card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(245,158,11,0.12),transparent_55%)] blur-2xl"
      />

      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="glass-surface relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
      >
        {/* Interactive cursor specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top Instrumentation Header */}
        <div
          dir="ltr"
          className="relative flex items-center justify-between border-b border-white/10 pb-3.5"
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              className="ms-2 text-[11px] text-slate-300"
            >
              nodal_solver.py
            </span>
          </div>

          <span
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-medium text-cyan-200"
          >
            <Activity className="h-3 w-3 text-cyan-300" />
            <span>IPR · VLP</span>
          </span>
        </div>

        {/* Panel 1: Live Nodal Analysis (IPR / VLP) Engineering Plot */}
        <div
          dir="ltr"
          className="relative mt-4 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#050a18]/85 p-3.5"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-300">
              {locale === "fa"
                ? "تحلیل گره‌ای و عملکرد چاه"
                : "Nodal & Well Performance"}
            </span>
            <div
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              className="flex items-center gap-3 text-[10px]"
            >
              <span className="inline-flex items-center gap-1 text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                IPR
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                VLP
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 360 148"
            className="h-36 w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="iprArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="vlpGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
            </defs>

            {/* Engineering Grid */}
            {[30, 62, 94, 126].map((y) => (
              <line
                key={y}
                x1="34"
                y1={y}
                x2="342"
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeWidth="1"
              />
            ))}
            {[34, 111, 188, 265, 342].map((x) => (
              <line
                key={x}
                x1={x}
                y1="14"
                x2={x}
                y2="126"
                stroke="rgba(148,163,184,0.1)"
                strokeWidth="1"
              />
            ))}

            {/* Axes */}
            <path
              d="M34 14 V126 H342"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="1.2"
              fill="none"
            />

            {/* IPR Shaded Area & Animated Curve */}
            <path d={iprFillPath} fill="url(#iprArea)" />
            <motion.path
              d={iprPath}
              stroke="#22d3ee"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />

            {/* VLP Curve */}
            <motion.path
              d={vlpPath}
              stroke="url(#vlpGlow)"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
            />

            {/* Exact Operating Point Dashed Guides at (198, 64) */}
            <line
              x1="198"
              y1="64"
              x2="198"
              y2="126"
              stroke="rgba(56,189,248,0.5)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="34"
              y1="64"
              x2="198"
              y2="64"
              stroke="rgba(251,191,36,0.45)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Pulsing Operating Point Node — exact intersection (198, 64) */}
            <motion.circle
              cx="198"
              cy="64"
              r="11"
              fill="rgba(34,211,238,0.24)"
              animate={{ r: [9, 14, 9], opacity: [0.48, 0.16, 0.48] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle
              cx="198"
              cy="64"
              r="4.2"
              fill="#f8fafc"
              stroke="#22d3ee"
              strokeWidth="2"
            />

            {/* Crisp Monospace Labels */}
            <text
              x="40"
              y="22"
              fill="#94a3b8"
              fontSize="9"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              Pwf (psia)
            </text>
            <text
              x="294"
              y="141"
              fill="#94a3b8"
              fontSize="9"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              Flow Rate Q
            </text>
            <text
              x="198"
              y="47"
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize="9.5"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              Q_opt
            </text>
          </svg>
        </div>

        {/* Panel 2: Compact Engineering & Software Code Block */}
        <div
          dir="ltr"
          className="relative mt-3.5 rounded-2xl border border-white/10 bg-[#050a18]/85 p-3.5"
        >
          <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-amber-400" />
              <span style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                workflow.ts
              </span>
            </span>
            <span
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              className="text-[10px] text-slate-500"
            >
              Python · Next.js · FastAPI
            </span>
          </div>

          <pre
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            className="whitespace-pre-wrap break-words text-[10px] leading-5 text-slate-300 sm:text-[11px]"
          >
            <code>
              <span className="text-indigo-300">const</span>{" "}
              <span className="text-cyan-300">domain</span>{" "}
              <span className="text-slate-500">=</span>{" "}
              <span className="text-amber-200">&quot;Reservoir &amp; Production&quot;</span>;
              {"\n"}
              <span className="text-indigo-300">const</span>{" "}
              <span className="text-cyan-300">solvers</span>{" "}
              <span className="text-slate-500">=</span> [
              <span className="text-emerald-300">&quot;Petrel&quot;</span>,{" "}
              <span className="text-emerald-300">&quot;Pipesim&quot;</span>,{" "}
              <span className="text-emerald-300">&quot;OpenFOAM&quot;</span>];
              {"\n"}
              <span className="text-indigo-300">const</span>{" "}
              <span className="text-cyan-300">stack</span>{" "}
              <span className="text-slate-500">=</span> [
              <span className="text-sky-300">&quot;Python&quot;</span>,{" "}
              <span className="text-sky-300">&quot;FastAPI&quot;</span>,{" "}
              <span className="text-sky-300">&quot;Next.js&quot;</span>];
            </code>
          </pre>
        </div>
      </motion.div>
    </motion.div>
  );
}

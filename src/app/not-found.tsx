import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050811] px-4 py-16 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(34,211,238,0.14),transparent_45%),radial-gradient(circle_at_70%_65%,rgba(245,158,11,0.1),transparent_45%)]"
      />
      <div className="glass-surface relative z-10 max-w-md rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/10 font-mono text-sm font-bold text-cyan-300">
          404
        </div>
        <h1 className="mt-5 text-2xl font-bold text-white">
          صفحه مورد نظر پیدا نشد
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          آدرسی که وارد کرده‌اید وجود ندارد یا جابه‌جا شده است.
        </p>
        <p dir="ltr" className="mt-1 text-xs text-slate-400">
          The page you are looking for does not exist.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/fa"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <span>بازگشت به صفحه اصلی</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link
            href="/en"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            English Home
          </Link>
        </div>
      </div>
    </main>
  );
}

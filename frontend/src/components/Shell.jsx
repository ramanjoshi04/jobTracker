import React from "react";

export default function Shell({ children, title, subtitle, right }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-30" />
      <div className="mx-auto max-w-6xl px-4 py-8 relative">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            {/* ✅ More neutral badge text (less "template-y") */}
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 px-3 py-1 text-xs text-slate-300 shadow-glow">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Application Tracker
            </div>

            <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">
              {title}
            </h1>

            {subtitle ? (
              <p className="mt-2 text-slate-300 max-w-2xl">{subtitle}</p>
            ) : null}
          </div>

          {right}
        </header>

        <main className="mt-8">{children}</main>
      </div>
    </div>
  );
}

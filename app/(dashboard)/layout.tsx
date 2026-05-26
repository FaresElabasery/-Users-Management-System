import React from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen flex flex-col font-sans"
      style={{
        background: 'linear-gradient(150deg, #f0fdf4 0%, #F8FAFC 45%, #ede9fe 100%)',
      }}
    >
      {/* ─── Premium Navigation Header ─────────────────────── */}
      <header
        className="sticky top-0 z-40 w-full border-b border-white/70"
        style={{
          background: 'rgba(255,255,255,0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="mx-auto max-w-5xl px-5 py-3 flex items-center justify-between">
          {/* Brand Logo + Name */}
          <div className="flex items-center gap-3">
            <div
              className="h-9 w-9 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md shrink-0"
              style={{ background: 'linear-gradient(135deg, #4a9767 0%, #0e6a32 100%)' }}
            >
              U
            </div>
            <div className="leading-none">
              <span className="block text-sm font-bold tracking-tight text-slate-900">
                Users Management
              </span>
              <span className="block text-xs text-slate-400 font-medium mt-0.5">
                System Dashboard
              </span>
            </div>
          </div>

          {/* Phase Badge */}
          <div className="flex items-center gap-2">
            <span
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border"
              style={{
                background: '#e3f8e7',
                color: '#0e6a32',
                borderColor: '#b5e8bd',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ background: '#15803d' }}
              />
              Phase 1 Active
            </span>
          </div>
        </div>
      </header>

      {/* ─── Main Content ───────────────────────────────────── */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      {/* ─── Footer ─────────────────────────────────────────── */}
      <footer className="w-full py-4 text-center border-t border-white/60 bg-white/40 text-xs text-slate-400">
        © {new Date().getFullYear()} Users Management System — Built with Next.js 16
      </footer>
    </div>
  );
}

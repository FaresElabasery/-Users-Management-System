import React from 'react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans">
      {/* Mini top navigation header */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-neutral-100/80 shadow-xs">
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
          <span className="text-body-lg font-bold tracking-tight text-neutral-900 flex items-center gap-2">
            <span className="h-6 w-6 rounded-md bg-brand-500 flex items-center justify-center text-white text-caption font-black">U</span>
            Users Management System
          </span>
          
          <span className="text-caption font-semibold text-brand-500 bg-brand-50 px-2.5 py-1 rounded-full border border-brand-100">
            Phase 1: Form System Active
          </span>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12 flex flex-col justify-start">
        {children}
      </main>

      {/* Simple Footer */}
      <footer className="w-full bg-white border-t border-neutral-100 py-4 text-center mt-auto text-caption text-neutral-400">
        &copy; {new Date().getFullYear()} Users Management System. All rights reserved.
      </footer>
    </div>
  );
}

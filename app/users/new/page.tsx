import type { Metadata } from 'next';
import { UserForm } from '@/components/organisms/UserForm';

export const metadata: Metadata = {
  title: 'Create User — Users Management System',
  description: 'Add a new member to the system by filling out their details across a secure multi-step workflow.',
};

export default function NewUserPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* ── Minimal header ──────────────────────────────────────── */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold text-slate-900 tracking-tight">
            <span
              className="h-7 w-7 rounded-lg flex items-center justify-center text-white text-xs font-black shadow-sm"
              style={{ background: '#15803d' }}
            >
              U
            </span>
            Users Management System
          </span>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full border"
            style={{ background: '#e3f8e7', color: '#15803d', borderColor: '#b5e8bd' }}
          >
            Phase 1: Form System
          </span>
        </div>
      </header>

      {/* ── Form area ───────────────────────────────────────────── */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
        <UserForm />
      </main>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="w-full py-4 text-center text-xs text-slate-400 border-t border-slate-100 bg-white">
        © {new Date().getFullYear()} Users Management System. All rights reserved.
      </footer>
    </div>
  );
}

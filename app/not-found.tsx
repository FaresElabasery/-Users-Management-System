import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found - Users Management System',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 font-sans text-slate-900">
      <section className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center text-center">
        <span className="mb-4 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-caption font-semibold text-primary-700">
          404
        </span>
        <h1 className="text-h1">Page not found</h1>
        <p className="mt-3 max-w-lg text-body text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Back to form
        </Link>
      </section>
    </main>
  );
}

'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 font-sans text-slate-900">
      <section className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center text-center">
        <span className="mb-4 rounded-full border border-accent-200 bg-accent-100 px-3 py-1 text-caption font-semibold text-accent-700">
          Error
        </span>
        <h1 className="text-h1">Something went wrong</h1>
        <p className="mt-3 max-w-lg text-body text-slate-600">
          We could not render this page. Try again, or go back to the form.
        </p>
        {error.digest && (
          <p className="mt-4 rounded-lg bg-white px-3 py-2 text-caption text-slate-500 ring-1 ring-slate-200">
            Error reference: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => unstable_retry()}
            className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border-2 border-primary-500 bg-transparent px-5 py-2.5 text-sm font-semibold text-primary-600 transition-all duration-200 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            Back to form
          </Link>
        </div>
      </section>
    </main>
  );
}

'use client';

import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/');
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <main className="page-container flex min-h-[70vh] items-center">
      <div className="max-w-xl">
        <p className="numeric-index">404</p>
        <h1 className="heading-section mt-6">Page not found.</h1>
        <p className="body-large mt-6 text-muted">
          The page you are looking for does not exist. Let&apos;s get you back.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleGoBack}
            className="metadata border border-line px-5 py-3 text-foreground hover:border-signal"
          >
            Go Back
          </button>

          <button
            type="button"
            onClick={handleGoHome}
            className="metadata border border-signal bg-signal px-5 py-3 text-background"
          >
            Back to Home
          </button>
        </div>
      </div>
    </main>
  );
}

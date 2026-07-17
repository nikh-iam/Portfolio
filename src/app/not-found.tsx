import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="page-container flex min-h-[70vh] items-center">
      <div className="max-w-xl">
        <p className="numeric-index">404</p>
        <h1 className="heading-section mt-6">
          System
          <br />
          not found.
        </h1>
        <p className="body-large mt-6 text-muted">
          The route does not map to a public system, archive entry, or contact surface.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/#work"
            className="metadata border border-line px-5 py-3 text-foreground no-underline hover:border-signal"
          >
            Return to index
          </Link>
          <Link
            href="/archive"
            className="metadata border border-signal bg-signal px-5 py-3 text-background no-underline hover:bg-foreground"
          >
            View archive
          </Link>
        </div>
      </div>
    </main>
  );
}

import Link from 'next/link';
import ActiveHeaderNav from './ActiveHeaderNav';
import LocalStatus from './LocalStatus';
import MobileMenu from './MobileMenu';

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b border-line bg-background">
      <div className="page-container grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Link
          href="/#hero"
          className="metadata text-foreground no-underline hover:text-signal"
          data-cursor="default"
        >
          <span className="md:hidden">Nikhil</span>
          <span className="hidden md:inline">Nikhil / Software Engineer</span>
        </Link>

        <ActiveHeaderNav />

        <div className="hidden justify-self-end md:block">
          <LocalStatus activeQuery="(min-width: 768px)" />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

import Link from 'next/link';
import ActiveHeaderNav from './ActiveHeaderNav';
import LocalStatus from './LocalStatus';
import MobileMenu from './MobileMenu';

export default function SiteHeader() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 h-[var(--header-height)]">
      <div className="site-header__inner page-container flex h-full items-center justify-between gap-6">
        <Link
          href="/#hero"
          className="site-brand metadata"
          data-cursor="link"
        >
          <span className="site-brand__mark" aria-hidden="true" />
          <span className="hidden sm:inline">Nikhil A Mathew</span>
          <span className="sm:hidden">Nikhil</span>
        </Link>

        <ActiveHeaderNav />

        <div className="hidden shrink-0 justify-self-end lg:block">
          <LocalStatus activeQuery="(min-width: 768px)" />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

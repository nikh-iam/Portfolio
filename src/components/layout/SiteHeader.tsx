import Link from 'next/link';
import { profile } from '@/data/profile';
import ActiveHeaderNav from './ActiveHeaderNav';
import MobileMenu from './MobileMenu';

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b border-line bg-background">
      <div className="page-container grid h-full grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/#hero"
          className="metadata text-foreground no-underline hover:text-signal"
          data-cursor="default"
        >
          Nikhil / Software Engineer
        </Link>

        <ActiveHeaderNav />

        <div className="hidden justify-self-end text-right md:block">
          <p className="metadata text-foreground">Kerala / {profile.timezoneLabel}</p>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

import Link from 'next/link';
import { profile } from '@/data/profile';
import ActiveHeaderNav from './ActiveHeaderNav';
import MobileMenu from './MobileMenu';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/94">
      <div className="page-container grid min-h-14 grid-cols-[1fr_auto] items-center gap-4 py-2 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/#hero" className="metadata text-foreground no-underline hover:text-signal">
          Nikhil / Systems Engineer
        </Link>

        <ActiveHeaderNav />

        <div className="hidden justify-self-end text-right md:block">
          <p className="metadata text-foreground">Trivandrum / {profile.timezoneLabel}</p>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

import Link from 'next/link';
import { profile } from '@/data/profile';
import MobileMenu from './MobileMenu';

const links = [
  { label: 'Index', href: '/#hero' },
  { label: 'Work', href: '/#work' },
  { label: 'Profile', href: '/#profile' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/94">
      <div className="page-container grid min-h-14 grid-cols-[1fr_auto] items-center gap-4 py-2 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/#hero" className="metadata text-foreground no-underline hover:text-signal">
          Nikhil / Systems Engineer
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="metadata text-muted no-underline transition-colors duration-200 hover:text-signal focus-visible:text-signal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden justify-self-end text-right md:block">
          <p className="metadata text-foreground">Trivandrum / {profile.timezoneLabel}</p>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

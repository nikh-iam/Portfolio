import Link from 'next/link';
import { profile } from '@/data/profile';
import MobileMenu from './MobileMenu';

const links = [
  { label: 'Index', href: '/' },
  { label: 'Work', href: '/#work' },
  { label: 'Profile', href: '/#profile' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/92 backdrop-blur-sm">
      <div className="page-container grid min-h-16 grid-cols-[1fr_auto] items-center gap-4 py-3 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="metadata text-foreground no-underline">
          Nikhil / Systems Engineer
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="metadata text-muted no-underline transition-colors duration-200 hover:text-signal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden justify-self-end text-right md:block">
          <p className="metadata text-foreground">{profile.location}</p>
          <p className="metadata text-muted">{profile.timezoneLabel}</p>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

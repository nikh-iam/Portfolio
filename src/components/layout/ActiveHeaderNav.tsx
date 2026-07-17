'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Index', href: '/#hero', id: 'hero' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Profile', href: '/#profile', id: 'profile' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

export default function ActiveHeaderNav() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    if (pathname !== '/') {
      if (pathname === '/archive' || pathname.startsWith('/work/')) {
        setActiveId('work');
      } else if (pathname === '/contact') {
        setActiveId('contact');
      } else {
        setActiveId('hero');
      }
      return undefined;
    }

    const sectionGroups = [
      { active: 'hero', ids: ['hero'] },
      { active: 'work', ids: ['work'] },
      {
        active: 'profile',
        ids: ['profile', 'capabilities', 'experience', 'principles'],
      },
      { active: 'contact', ids: ['contact'] },
    ];

    const sections = sectionGroups
      .flatMap((group) =>
        group.ids.map((id) => {
          const element = document.getElementById(id);
          return element ? { element, active: group.active } : null;
        })
      )
      .filter((section): section is { element: HTMLElement; active: string } => Boolean(section));

    const resolveActive = () => {
      const headerHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height')
      );
      const probe = window.scrollY + (Number.isFinite(headerHeight) ? headerHeight : 56) + 96;
      const current = sections.filter((section) => section.element.offsetTop <= probe).at(-1);

      setActiveId(current?.active ?? 'hero');
    };

    const handleHash = () => {
      window.setTimeout(resolveActive, 80);
      window.setTimeout(resolveActive, 360);
    };

    resolveActive();
    window.addEventListener('scroll', resolveActive, { passive: true });
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.removeEventListener('scroll', resolveActive);
      window.removeEventListener('hashchange', handleHash);
    };
  }, [pathname]);

  return (
    <nav className="hidden md:block" aria-label="Primary navigation">
      <ul className="flex items-center gap-6">
        {links.map((link) => {
          const active = activeId === link.id;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                data-cursor="default"
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'metadata no-underline transition-colors duration-200 focus-visible:text-signal',
                  active
                    ? "text-foreground before:mr-2 before:inline-block before:size-1.5 before:bg-signal before:align-middle before:content-['']"
                    : 'text-muted hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

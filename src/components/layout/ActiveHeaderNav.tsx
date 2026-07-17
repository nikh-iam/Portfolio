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
        ids: ['profile', 'capabilities', 'system-map', 'experience', 'principles'],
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

    const activeByElement = new Map(sections.map((section) => [section.element, section.active]));
    const elements = sections
      .map((section) => section.element)
      .filter((section): section is HTMLElement => Boolean(section));

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target instanceof HTMLElement) {
          setActiveId(activeByElement.get(visible.target) ?? 'hero');
        }
      },
      {
        rootMargin: '-20% 0px -58% 0px',
        threshold: [0.12, 0.28, 0.5],
      }
    );

    elements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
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
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'metadata border-b pb-1 no-underline transition-colors duration-200 focus-visible:text-signal',
                  active
                    ? "border-signal text-foreground before:mr-2 before:inline-block before:size-1.5 before:bg-signal before:align-middle before:content-['']"
                    : 'border-transparent text-muted hover:border-line-strong hover:text-foreground'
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

'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Index', href: '/#hero', id: 'hero' },
  { label: 'Work', href: '/#work', id: 'work' },
  { label: 'Profile', href: '/#profile', id: 'profile' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

export default function ActiveHeaderNav() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -58% 0px',
        threshold: [0.12, 0.28, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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
                    ? 'border-signal text-signal'
                    : 'border-transparent text-muted hover:border-line-strong hover:text-signal'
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

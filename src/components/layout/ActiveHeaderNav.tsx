'use client';

import Link from 'next/link';
import { sectionGroups, useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

const links = sectionGroups.map((group) => ({
  label: group.label,
  href: `/#${group.ids[0]}`,
  id: group.active,
}));

export default function ActiveHeaderNav() {
  const { activeId } = useActiveSection();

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
                className={cn('site-nav-track metadata', active && 'is-active')}
              >
                <span className="site-nav-track__label">{link.label}</span>
                <span className="site-nav-track__rail" aria-hidden="true">
                  <span className="site-nav-track__fill" />
                  <span className="site-nav-track__node" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

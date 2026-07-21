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
    <nav className="site-nav-links hidden md:flex" aria-label="Primary navigation">
      <ul className="site-nav-list">
        {links.map((link) => {
          const active = activeId === link.id;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                data-cursor="link"
                aria-current={active ? 'page' : undefined}
                className={cn('site-nav-track metadata', active && 'is-active')}
              >
                <span className="site-nav-track__marker" aria-hidden="true" />
                <span className="site-nav-track__label">{link.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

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

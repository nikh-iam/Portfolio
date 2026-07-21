'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

export const sectionGroups = [
  { active: 'work', ids: ['work'], label: 'Work' },
  { active: 'practice', ids: ['profile'], label: 'Practice' },
  {
    active: 'stack',
    ids: ['capabilities'],
    label: 'Stack',
  },
  {
    active: 'experience',
    ids: ['experience'],
    label: 'Experience',
  },
  { active: 'contact', ids: ['contact'], label: 'Contact' },
] as const;

export const orderedSectionIds: string[] = sectionGroups.flatMap((group) => [...group.ids]);

export type ActiveSectionId = (typeof sectionGroups)[number]['active'];

function getRouteActiveSection(pathname: string): ActiveSectionId {
  if (pathname === '/archive' || pathname.startsWith('/work/')) return 'work';
  if (pathname === '/contact') return 'contact';
  return 'work';
}

export function useActiveSection() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<ActiveSectionId>(() =>
    pathname === '/' ? 'work' : getRouteActiveSection(pathname)
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const sections = useMemo(() => {
    return sectionGroups.flatMap((group) =>
      group.ids.map((id) => ({
        id,
        active: group.active,
      }))
    );
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      const routeActive = getRouteActiveSection(pathname);
      setActiveId(routeActive);
      setActiveIndex(orderedSectionIds.findIndex((id) => id === routeActive));
      return undefined;
    }

    const resolveActive = () => {
      const sectionElements: Array<{
        id: string;
        active: ActiveSectionId;
        element: HTMLElement;
      }> = [];

      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) sectionElements.push({ ...section, element });
      });

      const headerHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-height')
      );
      const probe = window.scrollY + (Number.isFinite(headerHeight) ? headerHeight : 56) + 96;
      const current = sectionElements
        .filter((section) => section.element.offsetTop <= probe)
        .at(-1);
      const nextId = current?.active ?? 'work';
      const nextIndex = current ? orderedSectionIds.indexOf(current.id) : 0;

      setActiveId(nextId);
      setActiveIndex(nextIndex >= 0 ? nextIndex : 0);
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
  }, [pathname, sections]);

  return {
    activeId,
    activeIndex,
    sectionCount: orderedSectionIds.length,
    orderedSectionIds,
  };
}

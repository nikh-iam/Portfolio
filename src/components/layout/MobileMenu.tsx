'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import LocalStatus from './LocalStatus';

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Practice', href: '/#profile' },
  { label: 'Stack', href: '/#capabilities' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        className="metadata min-h-11 border border-line px-3 py-2 text-foreground"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <div
        ref={menuRef}
        id="mobile-menu"
        tabIndex={-1}
        className={cn(
          'mobile-menu fixed inset-0 z-40 bg-background px-4 pb-8 pt-20 transition-opacity duration-200',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
        data-open={open ? 'true' : 'false'}
        data-lenis-prevent
        aria-hidden={!open}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            closeMenu();
          }
        }}
      >
        <button
          type="button"
          className="metadata absolute right-4 top-4 min-h-11 border border-line px-3 py-2 text-foreground"
          onClick={closeMenu}
        >
          Close
        </button>
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-4">
            {links.map((link, index) => (
              <li key={link.href} style={{ transitionDelay: open ? `${index * 60}ms` : '0ms' }}>
                <Link
                  href={link.href}
                  className="display-lg block min-h-20 border-t border-line pt-4 text-foreground no-underline"
                  onClick={closeMenu}
                >
                  <span className="numeric-index mr-3">0{index + 1}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {open ? <LocalStatus compact className="mt-10 text-foreground" enabled={open} /> : null}
      </div>
    </div>
  );
}

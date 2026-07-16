import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border py-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 100%, color-mix(in srgb, var(--primary) 6%, transparent) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <p className="text-sm font-mono text-muted-foreground">
          2026 <span className="font-semibold text-foreground">Nikhil A Mathew</span>
        </p>
        <div className="flex items-center gap-1">
          <span className="glow-dot" />
          <span className="ml-2 text-xs font-mono text-muted-foreground">
            Open to opportunities
          </span>
          <Link
            href="/contact"
            className="ml-3 text-xs font-semibold font-mono text-primary underline underline-offset-2 transition-colors hover:text-accent"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </footer>
  );
}

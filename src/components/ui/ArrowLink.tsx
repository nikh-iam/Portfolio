import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'metadata inline-flex items-center gap-2 text-foreground decoration-signal underline-offset-4 hover:text-signal',
        className
      )}
      data-cursor="link"
    >
      {children}
      <span aria-hidden="true">-&gt;</span>
    </Link>
  );
}

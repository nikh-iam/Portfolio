import type { AnchorHTMLAttributes, ReactNode } from 'react';

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
};

export default function MagneticLink({ children, ...props }: MagneticLinkProps) {
  return <a {...props}>{children}</a>;
}

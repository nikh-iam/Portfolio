'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import Magnet from '@/components/ui/Magnet';

export default function ReportBugButton() {
  const pathname = usePathname();

  if (pathname.startsWith('/analytics') || pathname.startsWith('/undefined')) return null;

  return (
    <div className="quick-fab-stack" aria-label="System utilities">
      <Magnet padding={48} magnetStrength={22} maxPull={8} wrapperClassName="quick-fab-magnet">
        <a
          className="report-fab"
          href="mailto:mathewnikhil432@gmail.com"
          aria-label="Send email to Nikhil A Mathew"
        >
          <Icon name="EnvelopeIcon" size={18} />
          <span>Email</span>
        </a>
      </Magnet>
      <Magnet padding={48} magnetStrength={22} maxPull={8} wrapperClassName="quick-fab-magnet">
        <a
          className="report-fab"
          href="https://linkedin.com/in/nikhil-a-mathew"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Nikhil A Mathew on LinkedIn"
        >
          <Icon name="UserIcon" size={18} />
          <span>LinkedIn</span>
        </a>
      </Magnet>
      <Magnet padding={48} magnetStrength={22} maxPull={8} wrapperClassName="quick-fab-magnet">
        <a
          className="report-fab"
          href="https://github.com/nikh-iam"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Nikhil A Mathew on GitHub"
        >
          <Icon name="CodeBracketIcon" size={18} />
          <span>GitHub</span>
        </a>
      </Magnet>
      <Magnet padding={48} magnetStrength={22} maxPull={8} wrapperClassName="quick-fab-magnet">
        <Link className="report-fab" href="/?tab=works" aria-label="View system archive">
          <Icon name="CpuChipIcon" size={18} />
          <span>Systems</span>
        </Link>
      </Magnet>
    </div>
  );
}

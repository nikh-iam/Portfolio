import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function SocialLinks() {
  return (
    <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Left column: email + LinkedIn */}
      <div className="flex flex-col gap-4">
        {/* Email card */}
        <div
          className="social-card reveal-soft flex items-center gap-4 p-5"
          style={{ animationDelay: '80ms' }}
        >
          <a
            href="mailto:mathewnikhil432@gmail.com"
            className="social-pill"
            aria-label="Send email to Nikhil A Mathew"
          >
            <Icon name="EnvelopeIcon" size={16} className="text-primary" />
            mathewnikhil432@gmail.com
          </a>
        </div>

        {/* LinkedIn card */}
        <div
          className="social-card reveal-soft flex items-center gap-4 p-5"
          style={{ animationDelay: '160ms' }}
        >
          <a
            href="https://linkedin.com/in/nikhil-a-mathew"
            target="_blank"
            rel="noopener noreferrer"
            className="social-pill"
            aria-label="Connect with Nikhil A Mathew on LinkedIn"
          >
            <Icon name="UserIcon" size={16} className="text-primary" />
            <span className="font-bold">LinkedIn</span>
            <span className="text-muted-foreground font-normal text-xs">Connect with me</span>
          </a>
        </div>
      </div>

      {/* Right column: GitHub */}
      <div
        className="social-card reveal-soft flex items-center p-5"
        style={{ animationDelay: '120ms' }}
      >
        <a
          href="https://github.com/nikh-iam"
          target="_blank"
          rel="noopener noreferrer"
          className="social-pill"
          aria-label="View Nikhil A Mathew's projects on GitHub"
        >
          <Icon name="CodeBracketIcon" size={16} className="text-primary" />
          <span className="font-bold">Github</span>
          <span className="text-muted-foreground font-normal text-xs">Look at my projects</span>
        </a>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { usePortfolioSettings } from '@/components/SettingsProvider';
import Magnet from '@/components/ui/Magnet';

export default function FloatingMusicButton() {
  const pathname = usePathname();
  const { musicOn, toggleMusic } = usePortfolioSettings();

  if (pathname.startsWith('/analytics')) return null;

  return (
    <div
      className={`music-fab-wrap${pathname.startsWith('/undefined') ? ' music-fab-wrap-visible' : ''}`}
    >
      <Magnet padding={48} magnetStrength={28} maxPull={10} wrapperClassName="music-fab-magnet">
        <button
          type="button"
          className="report-fab music-fab"
          data-active={musicOn}
          onClick={toggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Turn music off' : 'Turn music on'}
          title={musicOn ? 'Playing' : 'Music off'}
        >
          <span className="music-fab-visual" aria-hidden="true">
            <svg
              className={`music-wave-svg ${musicOn ? 'active' : ''}`}
              viewBox="0 0 240 40"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="wave-gradient-1"
                  x1="0"
                  y1="0"
                  x2="240"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="45%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>

                <linearGradient
                  id="wave-gradient-2"
                  x1="0"
                  y1="0"
                  x2="240"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--accent)" />
                  <stop offset="55%" stopColor="var(--secondary)" />
                  <stop offset="100%" stopColor="var(--primary)" />
                </linearGradient>
              </defs>

              <g className="wave-track wave-track-1">
                <path
                  className="wave-line wave-line-1"
                  d="
                    M0 20
                    C10 5 20 5 30 20
                    S50 35 60 20
                    S80 5 90 20
                    S110 35 120 20
                    C130 5 140 5 150 20
                    S170 35 180 20
                    S200 5 210 20
                    S230 35 240 20
                  "
                />
              </g>

              <g className="wave-track wave-track-2">
                <path
                  className="wave-line wave-line-2"
                  d="
                    M0 20
                    C10 35 20 35 30 20
                    S50 5 60 20
                    S80 35 90 20
                    S110 5 120 20
                    C130 35 140 35 150 20
                    S170 5 180 20
                    S200 35 210 20
                    S230 5 240 20
                  "
                />
              </g>
            </svg>
          </span>
          <span className="music-fab-icon">
            <Icon name={musicOn ? 'SpeakerWaveIcon' : 'SpeakerXMarkIcon'} size={19} />
          </span>
        </button>
      </Magnet>
    </div>
  );
}

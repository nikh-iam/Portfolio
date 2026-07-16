"use client";

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { COBEOptions } from 'cobe';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
const Globe = dynamic(() => import('@/components/ui/globe').then((m) => m.Globe), {
  ssr: false,
  loading: () => null,
});
import { usePortfolioSettings } from '@/components/SettingsProvider';
import { SITE_CONFIG } from '@/config/site';
import { themes } from '@/config/theme';
import { workHistory, isOpenToWork, profile } from '@/data/data';
import CapabilityTopology from './CapabilityTopology';

const signalEntryStars = Array.from({ length: 48 }, (_, index) => {
  const seed = index + 1;
  const angle = ((seed * 137.508) % 360) * (Math.PI / 180);
  const distance = 54 + ((seed * 31) % 74);

  return {
    x: Math.round((Math.cos(angle) * distance) * 1000) / 1000,
    y: Math.round((Math.sin(angle) * distance * 0.68) * 1000) / 1000,
    size: Math.round((1 + ((seed * 7) % 20) / 10) * 1000) / 1000,
    delay: Math.round((-((seed * 0.17) % 4.4)) * 1000) / 1000,
    duration: Math.round((2.4 + ((seed * 11) % 26) / 10) * 1000) / 1000,
  };
});

function hexToRgbUnit(hex: string): [number, number, number] {
  const normalized = hex.replace('#', '');
  const value =
    normalized.length === 3
      ? normalized
          .split('')
          .map((character) => character + character)
          .join('')
      : normalized;

  return [
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
  ];
}

function WorkHistory({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'flex flex-col gap-4' : 'flex flex-col gap-6 sm:flex-row'}>
      {workHistory.map((item) => (
        <div
          className={compact ? 'min-w-0' : 'min-w-0 flex-1'}
          key={`${item.company}-${item.role}`}
        >
          <div className="edu-border">
            <p className="text-sm text-foreground">
              <span className="font-bold">{item.role}</span>
              <span className="text-muted-foreground"> at {item.company}</span>
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span className="shrink-0">{item.period}</span>
              {item.is_present && (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  <span className="relative inline-flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  Present
                </span>
              )}
            </p>
            <p className="mt-1 text-xs font-mono text-muted-foreground">{item.location}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const timeZoneFallbacks: Record<string, { label: string; location: [number, number] }> = {
  'Asia/Calcutta': { label: 'IST', location: [8.5241, 76.9366] },
  'Asia/Kolkata': { label: 'IST', location: [8.5241, 76.9366] },
  'America/New_York': { label: 'ET', location: [40.7128, -74.006] },
  'America/Chicago': { label: 'CT', location: [41.8781, -87.6298] },
  'America/Denver': { label: 'MT', location: [39.7392, -104.9903] },
  'America/Los_Angeles': { label: 'PT', location: [34.0522, -118.2437] },
  'Europe/London': { label: 'GMT', location: [51.5072, -0.1276] },
  'Europe/Berlin': { label: 'CET', location: [52.52, 13.405] },
  'Asia/Dubai': { label: 'GST', location: [25.2048, 55.2708] },
  'Asia/Singapore': { label: 'SGT', location: [1.3521, 103.8198] },
  'Asia/Tokyo': { label: 'JST', location: [35.6762, 139.6503] },
  'Australia/Sydney': { label: 'AET', location: [-33.8688, 151.2093] },
};

function getLocalTimeLabel(timeZone: string) {
  return (
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    })
      .formatToParts(new Date())
      .find((part) => part.type === 'timeZoneName')?.value ??
    timeZone.split('/').pop()?.replaceAll('_', ' ')
  );
}

function ThemedGlobeCard() {
  const { autoGrid, themeId } = usePortfolioSettings();
  const theme = themes[themeId];
  const isLightTheme = ['pearl', 'frost', 'latte', 'sakura', 'daylight'].includes(themeId);
  const [browserTimeZone, setBrowserTimeZone] = React.useState('UTC');
  const [localTimeLabel, setLocalTimeLabel] = React.useState<string | null>(null);

  const fallbackLocation = timeZoneFallbacks[browserTimeZone] ?? {
    label: localTimeLabel ?? browserTimeZone.split('/').pop()?.replaceAll('_', ' ') ?? 'LOCAL',
    location: [20, 0] as [number, number],
  };
  const [viewerLocation, setViewerLocation] = React.useState<[number, number]>(
    fallbackLocation.location
  );

  React.useEffect(() => {
    const detectedTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const detectedFallback = timeZoneFallbacks[detectedTimeZone];

    setBrowserTimeZone(detectedTimeZone);
    if (detectedFallback) setViewerLocation(detectedFallback.location);

    // Compute a short timezone label on the client only to avoid SSR/client mismatch
    try {
      const label = new Intl.DateTimeFormat('en-US', {
        timeZone: detectedTimeZone,
        timeZoneName: 'short',
      })
        .formatToParts(new Date())
        .find((part) => part.type === 'timeZoneName')?.value;

      setLocalTimeLabel(label ?? detectedTimeZone.split('/').pop()?.replaceAll('_', ' ') ?? 'LOCAL');
    } catch {
      setLocalTimeLabel(detectedTimeZone.split('/').pop()?.replaceAll('_', ' ') ?? 'LOCAL');
    }

    if (!navigator.geolocation) return undefined;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setViewerLocation([position.coords.latitude, position.coords.longitude]);
      },
      () => undefined,
      { enableHighAccuracy: false, maximumAge: 1000 * 60 * 60, timeout: 3500 }
    );

    return undefined;
  }, []);

  const globeConfig = React.useMemo<COBEOptions>(
    () => ({
      width: 800,
      height: 800,
      onRender: () => {},
      devicePixelRatio: 2,
      phi: 0,
      theta: 0.26,
      dark: isLightTheme ? 0 : 1,
      diffuse: isLightTheme ? 1.1 : 0.55,
      mapSamples: 16000,
      mapBrightness: isLightTheme ? 4.2 : 6,
      baseColor: hexToRgbUnit(theme.foreground),
      markerColor: hexToRgbUnit(theme.primary),
      glowColor: hexToRgbUnit(theme.accent),
      markers: [],
    }),
    [isLightTheme, theme.accent, theme.foreground, theme.primary]
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showGlobe, setShowGlobe] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShowGlobe(true);
        obs.disconnect();
      }
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[240px] w-full overflow-hidden bg-card"
      style={
        {
          '--globe-title-to': `color-mix(in srgb, ${theme.foreground} 22%, ${theme.background})`,
        } as React.CSSProperties
      }
    >
      {showGlobe ? (
        <Globe
          annotation={{
            label: fallbackLocation.label,
            location: viewerLocation,
            timeZone: browserTimeZone,
          }}
          autoRotate={autoGrid}
          className="top-8"
          config={globeConfig}
          focusOnView
          rotationSpeed={0.0085}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_200%,color-mix(in_srgb,var(--primary)_24%,transparent),transparent_68%)]" />
    </div>
  );
}

function SystemStatusStrip({ compact = false }: { compact?: boolean }) {
  const statuses = ['Systems online', 'Workflows linked', 'Interfaces responsive'];

  return (
    <div className={`system-status-strip ${compact ? 'mt-4' : 'mt-5'}`}>
      {statuses.map((status, index) => (
        <span
          key={status}
          className="system-status-chip"
          style={{ animationDelay: `${index * 160}ms` }}
        >
          <span className="system-status-pulse" />
          {status}
        </span>
      ))}
    </div>
  );
}

function FocusMonitor({ compact = false }: { compact?: boolean }) {
  const rows = [
    ['API', 'Designing realtime service contracts'],
    ['AI', 'Turning models into usable workflows'],
    ['Cloud', 'Shipping deployable, observable systems'],
  ];

  return (
    <div className={compact ? 'mt-5 space-y-3' : 'mt-4 space-y-2.5'}>
      {rows.map(([label, text], index) => (
        <div className="ops-feed-row" key={label} style={{ animationDelay: `${index * 130}ms` }}>
          <span className="ops-feed-code">{label}</span>
          <span className="ops-feed-text">{text}</span>
        </div>
      ))}
    </div>
  );
}

function SignalTile({
  className = '',
  style,
  compact = false,
}: {
  className?: string;
  style?: React.CSSProperties;
  compact?: boolean;
}) {
  const router = useRouter();
  const secretspaceEnabled = SITE_CONFIG.enableSecretspace;
  const tileRef = React.useRef<HTMLDivElement>(null);
  const [entering, setEntering] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    if (!entering) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.dataset.spaceEntry = 'true';

    return () => {
      document.body.style.overflow = previousOverflow;
      delete document.documentElement.dataset.spaceEntry;
    };
  }, [entering]);

  const enterPortal = (event?: React.MouseEvent<HTMLElement>) => {
    event?.preventDefault();
    if (!secretspaceEnabled || entering) return;

    setEntering(true);
    window.setTimeout(() => router.push('/undefined'), 5200);
  };

  // Canvas used for the signal entry warp stars (client-side draw)
  function SignalEntryCanvas() {
    const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

    React.useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return undefined;
      const ctx = canvas.getContext('2d');
      if (!ctx) return undefined;

      const DPR = Math.max(1, window.devicePixelRatio || 1);
      let w = canvas.clientWidth;
      let h = canvas.clientHeight;

      const resize = () => {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        canvas.width = Math.floor(w * DPR);
        canvas.height = Math.floor(h * DPR);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      const stars = signalEntryStars;
      let raf = 0;
      const start = performance.now();

      const draw = (t: number) => {
        ctx.clearRect(0, 0, w, h);
        const now = (t - start) / 1000;
        stars.forEach((s, i) => {
          const x = (s.x / 100) * w;
          const y = (s.y / 100) * h;
          const alpha = 0.5 + 0.5 * Math.sin(now * 1.2 + i);
          ctx.beginPath();
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
          ctx.arc(x, y, s.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        });
        raf = window.requestAnimationFrame(draw);
      };

      raf = window.requestAnimationFrame(draw);

      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
  }

  return (
    <>
      <div
        ref={tileRef}
        className={`bento-card dimension-tile group relative flex flex-col overflow-hidden ${compact ? 'min-h-[230px] p-5' : 'min-h-[250px] p-5'} ${className}`}
        data-entering={entering}
        data-hovered={hovered}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={style}
      >
        <div className="dimension-portal" aria-hidden="true">
          <span className="dimension-star dimension-star-one" />
          <span className="dimension-star dimension-star-two" />
          <span className="dimension-star dimension-star-three" />
          <div className="dimension-space-grid dimension-space-grid-tile" />
        </div>
        <div className="dimension-content relative z-10 flex flex-1 flex-col items-center justify-center px-3 py-5">
          <div className="mb-5 flex w-full max-w-[21rem] items-center justify-between">
            <span className="mono-label text-[10px] text-muted-foreground">Signal</span>
            {secretspaceEnabled && (
              <button
                type="button"
                onClick={enterPortal}
                className="mono-label text-[10px] transition-colors hover:text-primary"
              >
                Enter
              </button>
            )}
          </div>
          <blockquote
            className={`${compact ? 'text-lg max-w-[19rem]' : 'text-xl max-w-[21rem]'} mx-auto text-center font-display font-bold leading-snug text-foreground`}
          >
            &ldquo;Every reliable system has a hidden architecture.{' '}
            <span className="text-gradient">
              The
              <br />
              grid is the product.
            </span>
            &rdquo;
          </blockquote>
        </div>
      </div>
      {entering &&
        createPortal(
          <div className="dimension-entry" aria-live="polite">
            <div className="dimension-entry-stage">
              <div className="signal-entry-warp-stars" aria-hidden="true">
                <SignalEntryCanvas />
              </div>
              <div className="dimension-entry-quote">
                <blockquote>
                  &ldquo;Geometry existed before the Creation.&rdquo;
                  <cite>Johannes Kepler</cite>
                </blockquote>
              </div>
              <div className="dimension-entry-error">
                <span className="mono-label">Anomalies detected</span>
                <p>Secret space opening</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default function BentoGrid({ onSkills }: { onSkills?: () => void }) {
  return (
    <>
      <div className="mx-auto max-w-lg px-3 pb-6 pt-20 lg:hidden">
        <div className="flex flex-col gap-3">
          <div className="bento-card command-card reveal-soft p-5">
            {isOpenToWork && (
              <div className="mb-3 flex items-center gap-2">
                <span className="glow-dot" />
                <span className="mono-label">Available for work</span>
              </div>
            )}
            <div className="mb-3 flex items-center gap-3">
              <div className="avatar-ring h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
                <AppImage
                  src={profile.avatar}
                  alt={`Profile photo of ${profile.name}`}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{profile.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{profile.location}</p>
              </div>
            </div>
            <h2 className="mb-2 text-2xl font-bold leading-tight text-foreground">
              Scalable systems,
              <br />
              <span className="text-gradient">engineered behind the interface.</span>
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{profile.shortBio}</p>
            <SystemStatusStrip compact />
            <div className="mt-4 flex flex-wrap gap-2">
              {isOpenToWork && (
                <Link href="/contact" className="cta-btn text-sm">
                  <Icon name="EnvelopeIcon" size={14} />
                  Discuss Role
                </Link>
              )}
              <Link href="/works" className="cta-btn-outline text-sm">
                <Icon name="BriefcaseIcon" size={14} />
                View Systems
              </Link>
            </div>
          </div>

          <div className="bento-card ops-card reveal-soft flex flex-col p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label">Current Focus</span>
              <span className="rounded-full border border-primary/25 p-2 text-primary">
                <Icon name="CommandLineIcon" size={16} />
              </span>
            </div>
            <div className="mt-5">
              <p className="text-lg font-bold leading-tight text-foreground">
                Realtime platforms + intelligent workflows
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Designing backend workflows, AI-assisted systems, cloud deployments, and interfaces
                that make operational complexity easier to use.
              </p>
              <FocusMonitor compact />
            </div>
          </div>

          <div className="bento-card shimmer-card reveal-soft p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Capabilities</h3>
              <button
                type="button"
                onClick={onSkills}
                className="mono-label transition-colors hover:text-primary"
              >
                Details
              </button>
            </div>
            <CapabilityTopology />
          </div>

          <div className="bento-card shimmer-card reveal-soft p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="mono-label">Mission Log</span>
            </div>
            <WorkHistory compact />
          </div>

          <SignalTile className="reveal-soft" compact />
        </div>
      </div>

      <div className="mx-auto hidden max-w-5xl grid-cols-3 items-stretch gap-4 px-4 pb-12 pt-28 lg:grid">
        <div
          className="bento-card command-card bento-animate col-span-2 col-start-1 row-start-1 p-7"
          style={{ animationDelay: '80ms' }}
        >
          {isOpenToWork && (
            <div className="mb-3 flex items-center gap-2">
              <span className="glow-dot" />
              <span className="mono-label">Available for work</span>
            </div>
          )}
          <h2 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-tight text-foreground">
            Designing scalable systems,
            <span className="text-gradient"> realtime workflows,</span> and immersive digital
            platforms.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            I build backend infrastructure, intelligent product workflows, and polished interfaces
            across domains where architecture, performance, and usability all matter.
          </p>
          <SystemStatusStrip />
          <div className="mt-5 flex flex-wrap gap-3">
            {isOpenToWork && (
              <Link href="/contact" className="cta-btn text-sm">
                <Icon name="EnvelopeIcon" size={15} />
                Discuss Role
              </Link>
            )}
            <Link href="/works" className="cta-btn-outline text-sm">
              <Icon name="BriefcaseIcon" size={15} />
              View Systems
            </Link>
            <Link href="/?tab=skills" className="cta-btn-quiet text-sm">
              <Icon name="CpuChipIcon" size={15} />
              Capabilities
            </Link>
          </div>
        </div>

        <div
          className="bento-card bento-animate shimmer-card col-start-3 row-span-2 row-start-1 flex min-h-[420px] flex-col p-5"
          style={{ animationDelay: '180ms' }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground">Capabilities</h3>
            <button
              type="button"
              onClick={onSkills}
              className="mono-label text-[10px] transition-colors hover:text-primary"
            >
              Details
            </button>
          </div>
          <CapabilityTopology />
        </div>

        <div
          className="bento-card ops-card bento-animate col-start-1 row-start-2 flex flex-col px-5 py-4"
          style={{ animationDelay: '130ms' }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="mono-label text-[10px]">Current Focus</span>
            <span className="rounded-full border border-primary/25 p-2 text-primary">
              <Icon name="CommandLineIcon" size={16} />
            </span>
          </div>
          <div className="mt-3">
            <p className="text-lg font-bold leading-tight text-foreground">
              Realtime APIs + cloud workflows
            </p>
            <p className="mt-2 text-[13px] leading-5 text-muted-foreground">
              Mapping service boundaries, automation paths, AI workflows, and operational interfaces
              across product domains.
            </p>
            <FocusMonitor />
          </div>
        </div>

        <SignalTile
          className="bento-animate col-start-2 row-start-2 h-full self-stretch"
          style={{ animationDelay: '205ms' }}
        />

        <div
          className="bento-card bento-animate shimmer-card col-span-3 row-start-3 p-6"
          style={{ animationDelay: '230ms' }}
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="mono-label">Mission Log</span>
          </div>
          <WorkHistory />
        </div>

        <div
          className="bento-card bento-animate col-span-2 col-start-1 row-start-4 flex min-h-[150px] items-center justify-center gap-8 p-8"
          style={{ animationDelay: '280ms' }}
        >
          <div className="avatar-ring h-20 w-20 overflow-hidden rounded-full">
            <AppImage
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width={80}
              height={80}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-gradient font-display text-2xl font-bold italic tracking-tight">
              {profile.role}
            </span>
            <p className="text-lg font-bold text-foreground">{profile.name}</p>
            <p className="mt-1 text-sm font-mono text-muted-foreground">{profile.location}</p>
          </div>
        </div>

        <div
          className="bento-animate swirl-card col-start-3 row-start-4 min-h-[240px] overflow-hidden rounded-[var(--radius)]"
          style={{ animationDelay: '195ms' }}
        >
          <ThemedGlobeCard />
        </div>
      </div>
    </>
  );
}

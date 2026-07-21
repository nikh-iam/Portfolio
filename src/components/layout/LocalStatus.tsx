'use client';

import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

type LocalStatusProps = {
  activeQuery?: string;
  compact?: boolean;
  className?: string;
  enabled?: boolean;
};

const timeZone = 'Asia/Kolkata';

function createFormatter(compact: boolean) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: compact ? undefined : '2-digit',
    hour12: false,
  });
}

export default function LocalStatus({
  activeQuery,
  compact = false,
  className,
  enabled = true,
}: LocalStatusProps) {
  const formatter = useMemo(() => createFormatter(compact), [compact]);
  const [time, setTime] = useState('');

  useEffect(() => {
    let timer: number | undefined;
    const query = activeQuery ? window.matchMedia(activeQuery) : undefined;

    const update = () => {
      if (!enabled || (query && !query.matches)) return;
      if (document.visibilityState !== 'visible') return;
      setTime(formatter.format(new Date()));
    };

    const start = () => {
      update();
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(update, 1000);
    };

    const stop = () => {
      if (!timer) return;
      window.clearInterval(timer);
      timer = undefined;
    };

    const sync = () => {
      if (!enabled || (query && !query.matches)) {
        stop();
        setTime('');
        return;
      }
      start();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') sync();
      else stop();
    };

    sync();
    document.addEventListener('visibilitychange', handleVisibility);
    query?.addEventListener('change', sync);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
      query?.removeEventListener('change', sync);
    };
  }, [activeQuery, enabled, formatter]);

  const label = compact
    ? `Kerala - ${time || '--:--'} IST`
    : `Kerala, IN - ${time || '--:--:--'} IST`;

  return (
    <p className={cn('local-status metadata', className)} aria-label={`Local status: ${label}`}>
      <span className="local-status__dot" aria-hidden="true" />
      <span>{compact ? 'Kerala' : 'Kerala, IN'}</span>
      <span aria-hidden="true">-</span>
      <span className="local-status__time">{time || (compact ? '--:--' : '--:--:--')}</span>
      <span>IST</span>
    </p>
  );
}

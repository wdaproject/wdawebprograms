'use client';

import { useEffect, useState } from 'react';
import { useLocalState } from '@/lib/utils/useLocalState';

const DEFAULT_PREFS = {
  use24Hour: true,
  showSeconds: true,
  showDate: true,
};

/**
 * Digital Clock interactive program (JavaScript JSX).
 */
export default function DigitalClock() {
  const [prefs, setPrefs] = useLocalState('wda-prog-digital-clock', DEFAULT_PREFS);
  const [now, setNow] = useState(null);

  const use24Hour = Boolean(prefs?.use24Hour);
  const showSeconds = prefs?.showSeconds !== false;
  const showDate = prefs?.showDate !== false;

  useEffect(() => {
    const firstTick = window.setTimeout(() => setNow(new Date()), 0);
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 250);
    return () => {
      window.clearTimeout(firstTick);
      window.clearInterval(interval);
    };
  }, []);

  const timeString = now
    ? new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: showSeconds ? '2-digit' : undefined,
        hour12: !use24Hour,
      }).format(now)
    : '--:--:--';

  const dateString = now
    ? new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(now)
    : 'Loading local time...';

  const tzString = now
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : 'Local timezone';

  return (
    <div className="flex flex-col items-center justify-center py-8 sm:py-14">
      <div
        className="w-full max-w-3xl rounded-xl border px-4 py-10 text-center sm:px-10 sm:py-14"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
        }}
      >
        <p
          className="font-mono text-xs font-medium uppercase tracking-[0.14em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          {tzString}
        </p>

        <div
          className="mt-4 font-mono text-5xl font-bold tracking-tight tabular-nums sm:text-7xl lg:text-8xl"
          style={{ color: 'var(--ink)' }}
          aria-live="off"
        >
          {timeString}
        </div>

        {showDate && (
          <p
            className="mt-5 font-editorial text-lg font-medium sm:text-2xl"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {dateString}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setPrefs((p) => ({ ...p, use24Hour: !p.use24Hour }))}
          className={use24Hour ? 'wda-btn-primary' : 'wda-btn-secondary'}
          aria-pressed={use24Hour}
        >
          {use24Hour ? '24-Hour Format' : '12-Hour Format'}
        </button>

        <button
          type="button"
          onClick={() => setPrefs((p) => ({ ...p, showSeconds: !p.showSeconds }))}
          className={showSeconds ? 'wda-btn-primary' : 'wda-btn-secondary'}
          aria-pressed={showSeconds}
        >
          {showSeconds ? 'Seconds: On' : 'Seconds: Off'}
        </button>

        <button
          type="button"
          onClick={() => setPrefs((p) => ({ ...p, showDate: !p.showDate }))}
          className={showDate ? 'wda-btn-primary' : 'wda-btn-secondary'}
          aria-pressed={showDate}
        >
          {showDate ? 'Date: Shown' : 'Date: Hidden'}
        </button>
      </div>
    </div>
  );
}

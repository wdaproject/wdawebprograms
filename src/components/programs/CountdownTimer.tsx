'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { formatCountdown, playChime } from '@/lib/utils/formatters';

const PRESETS = [
  { label: '1 min', seconds: 60 },
  { label: '5 min', seconds: 300 },
  { label: '10 min', seconds: 600 },
  { label: '25 min', seconds: 1500 },
];

export default function CountdownTimer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);

  const [initialTotal, setInitialTotal] = useState(300);
  const [remaining, setRemaining] = useState(300);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          setFinished(true);
          if (soundEnabled) playChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, soundEnabled]);

  const applyDuration = (totalSecs: number) => {
    const safe = Math.max(0, Math.floor(totalSecs));
    setRunning(false);
    setFinished(false);
    setInitialTotal(safe);
    setRemaining(safe);
    setHours(Math.floor(safe / 3600));
    setMinutes(Math.floor((safe % 3600) / 60));
    setSeconds(safe % 60);
  };

  const handleInputChange = (h: number, m: number, s: number) => {
    const cleanH = Math.max(0, Math.min(99, Number.isFinite(h) ? h : 0));
    const cleanM = Math.max(0, Math.min(59, Number.isFinite(m) ? m : 0));
    const cleanS = Math.max(0, Math.min(59, Number.isFinite(s) ? s : 0));
    setHours(cleanH);
    setMinutes(cleanM);
    setSeconds(cleanS);
    const total = cleanH * 3600 + cleanM * 60 + cleanS;
    setRunning(false);
    setFinished(false);
    setInitialTotal(total);
    setRemaining(total);
  };

  const handleToggle = () => {
    if (remaining <= 0) return;
    setFinished(false);
    setRunning((v) => !v);
  };

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    setRemaining(initialTotal);
  };

  const progress = initialTotal > 0 ? remaining / initialTotal : 0;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center space-y-6 py-4">
      {/* Progress Ring */}
      <div className="relative flex items-center justify-center">
        <svg width="220" height="220" className="-rotate-90" aria-hidden="true">
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="var(--border)"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke={finished ? 'var(--wda-green)' : 'var(--wda-blue)'}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="absolute flex flex-col items-center text-center">
          <span
            className="font-mono text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
            style={{ color: finished ? 'var(--wda-green-text)' : 'var(--ink)' }}
          >
            {formatCountdown(remaining)}
          </span>
          {finished && (
            <span className="mt-1 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--wda-green-text)' }}>
              Time&apos;s up!
            </span>
          )}
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.seconds}
            type="button"
            onClick={() => applyDuration(preset.seconds)}
            className="rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Custom Inputs */}
      <div className="grid w-full max-w-sm grid-cols-3 gap-3">
        <div>
          <label htmlFor="cd-hours" className="mb-1 block text-center text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Hours
          </label>
          <input
            id="cd-hours"
            type="number"
            min={0}
            max={99}
            value={hours}
            disabled={running}
            onChange={(e) => handleInputChange(Number(e.target.value), minutes, seconds)}
            className="wda-input text-center font-mono tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="cd-minutes" className="mb-1 block text-center text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Minutes
          </label>
          <input
            id="cd-minutes"
            type="number"
            min={0}
            max={59}
            value={minutes}
            disabled={running}
            onChange={(e) => handleInputChange(hours, Number(e.target.value), seconds)}
            className="wda-input text-center font-mono tabular-nums"
          />
        </div>
        <div>
          <label htmlFor="cd-seconds" className="mb-1 block text-center text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            Seconds
          </label>
          <input
            id="cd-seconds"
            type="number"
            min={0}
            max={59}
            value={seconds}
            disabled={running}
            onChange={(e) => handleInputChange(hours, minutes, Number(e.target.value))}
            className="wda-input text-center font-mono tabular-nums"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          disabled={remaining === 0}
          className="wda-btn-primary min-w-32 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              {remaining < initialTotal && remaining > 0 ? 'Resume' : 'Start'}
            </>
          )}
        </button>

        <button type="button" onClick={handleReset} className="wda-btn-secondary">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled((v) => !v)}
          className="wda-btn-secondary"
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute chime' : 'Enable chime'}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
          {soundEnabled ? 'Chime On' : 'Muted'}
        </button>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { formatCountdown, playChime } from '@/lib/utils/formatters';
import { useLocalState } from '@/lib/utils/useLocalState';

const DEFAULT_STATE = {
  completedSessions: 0,
  durations: { focus: 25, short: 5, long: 15 },
};

const MODES = [
  { id: 'focus', label: 'Focus', color: 'var(--wda-blue)' },
  { id: 'short', label: 'Short Break', color: 'var(--wda-green)' },
  { id: 'long', label: 'Long Break', color: 'var(--wda-brown)' },
];

/**
 * Pomodoro Focus Timer with local session counter (JavaScript JSX).
 */
export default function PomodoroTimer() {
  const [saved, setSaved] = useLocalState('wda-prog-pomodoro', DEFAULT_STATE);
  const durations = saved?.durations ?? DEFAULT_STATE.durations;
  const completedSessions = Number(saved?.completedSessions) || 0;

  const [modeId, setModeId] = useState('focus');
  const [remaining, setRemaining] = useState(durations.focus * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          playChime();
          if (modeId === 'focus') {
            setSaved((curr) => ({
              ...(curr ?? DEFAULT_STATE),
              completedSessions: (Number(curr?.completedSessions) || 0) + 1,
            }));
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, modeId, setSaved]);

  const activeMode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  const switchMode = (nextId) => {
    setRunning(false);
    setModeId(nextId);
    setRemaining((durations[nextId] || 25) * 60);
  };

  const updateDuration = (id, minutes) => {
    const clean = Math.max(1, Math.min(120, Number(minutes) || 1));
    setSaved((curr) => ({
      ...(curr ?? DEFAULT_STATE),
      durations: {
        ...(curr?.durations ?? DEFAULT_STATE.durations),
        [id]: clean,
      },
    }));
    if (id === modeId && !running) {
      setRemaining(clean * 60);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6 py-4 text-center">
      {/* Mode Selector */}
      <div
        className="inline-flex flex-wrap justify-center gap-2 rounded-lg border p-1.5"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      >
        {MODES.map((mode) => {
          const active = mode.id === modeId;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => switchMode(mode.id)}
              className="cursor-pointer rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm"
              style={{
                backgroundColor: active ? mode.color : 'transparent',
                color: active ? '#ffffff' : 'var(--ink-secondary)',
              }}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Timer Readout */}
      <div
        className="rounded-xl border px-4 py-10 sm:py-12"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
          borderTop: `4px solid ${activeMode.color}`,
        }}
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
          {activeMode.label} Session
        </p>
        <p className="mt-3 font-mono text-6xl font-bold tracking-tight tabular-nums sm:text-7xl" style={{ color: 'var(--ink)' }}>
          {formatCountdown(remaining)}
        </p>
        <p className="mt-4 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
          Completed focus sessions (local):{' '}
          <strong className="font-mono tabular-nums" style={{ color: 'var(--wda-blue-text)' }}>
            {completedSessions}
          </strong>
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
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
              Start
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setRemaining((durations[modeId] || 25) * 60);
          }}
          className="wda-btn-secondary"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Duration Settings */}
      <div className="grid grid-cols-3 gap-3 border-t pt-5 text-left" style={{ borderColor: 'var(--border-subtle)' }}>
        {MODES.map((mode) => (
          <div key={mode.id}>
            <label
              htmlFor={`pomo-${mode.id}`}
              className="mb-1 block text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              {mode.label} (min)
            </label>
            <input
              id={`pomo-${mode.id}`}
              type="number"
              min={1}
              max={120}
              value={durations[mode.id] ?? 25}
              disabled={running}
              onChange={(e) => updateDuration(mode.id, e.target.value)}
              className="wda-input font-mono tabular-nums"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Flag, Pause, Play, RotateCcw } from 'lucide-react';
import { formatStopwatch } from '@/lib/utils/formatters';

/**
 * Precision Stopwatch with lap recording and keyboard shortcuts (JavaScript JSX).
 */
export default function Stopwatch() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const startRef = useRef(0);
  const accumulatedRef = useRef(0);
  const rafRef = useRef(0);

  const tick = useCallback(() => {
    setElapsedMs(accumulatedRef.current + (performance.now() - startRef.current));
  }, []);

  useEffect(() => {
    if (!running) return;
    let active = true;
    const loop = () => {
      if (!active) return;
      tick();
      rafRef.current = window.requestAnimationFrame(loop);
    };
    rafRef.current = window.requestAnimationFrame(loop);
    return () => {
      active = false;
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [running, tick]);

  const handleToggle = useCallback(() => {
    if (running) {
      window.cancelAnimationFrame(rafRef.current);
      accumulatedRef.current += performance.now() - startRef.current;
      setElapsedMs(accumulatedRef.current);
      setRunning(false);
    } else {
      startRef.current = performance.now();
      setRunning(true);
    }
  }, [running]);

  const handleLap = useCallback(() => {
    if (!running) return;
    const total = accumulatedRef.current + (performance.now() - startRef.current);
    setLaps((prev) => {
      const prevTotal = prev.length > 0 ? prev[0].totalMs : 0;
      const splitMs = total - prevTotal;
      return [{ number: prev.length + 1, splitMs, totalMs: total }, ...prev];
    });
  }, [running]);

  const handleReset = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);
    accumulatedRef.current = 0;
    startRef.current = 0;
    setElapsedMs(0);
    setRunning(false);
    setLaps([]);
  }, []);

  useEffect(() => {
    return () => window.cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleToggle();
      } else if (e.key.toLowerCase() === 'l' && running) {
        handleLap();
      } else if (e.key.toLowerCase() === 'r' && !running && elapsedMs > 0) {
        handleReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggle, handleLap, handleReset, running, elapsedMs]);

  const fastest = laps.length >= 2 ? Math.min(...laps.map((l) => l.splitMs)) : null;
  const slowest = laps.length >= 2 ? Math.max(...laps.map((l) => l.splitMs)) : null;

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <div
        className="rounded-xl border px-4 py-10 text-center sm:px-8"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <p
          className="font-mono text-5xl font-bold tracking-tight tabular-nums sm:text-7xl"
          style={{ color: 'var(--ink)' }}
        >
          {formatStopwatch(elapsedMs)}
        </p>
        <p className="mt-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          Shortcuts: <kbd className="rounded border px-1 font-mono" style={{ borderColor: 'var(--border-strong)' }}>Space</kbd> start/pause ·{' '}
          <kbd className="rounded border px-1 font-mono" style={{ borderColor: 'var(--border-strong)' }}>L</kbd> lap ·{' '}
          <kbd className="rounded border px-1 font-mono" style={{ borderColor: 'var(--border-strong)' }}>R</kbd> reset
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={handleToggle} className="wda-btn-primary min-w-32">
          {running ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              {elapsedMs > 0 ? 'Resume' : 'Start'}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleLap}
          disabled={!running}
          className="wda-btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Flag className="h-4 w-4" aria-hidden="true" />
          Lap
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={elapsedMs === 0 && laps.length === 0}
          className="wda-btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--border)' }}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr
                className="border-b text-xs uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink-muted)',
                }}
              >
                <th className="px-4 py-2.5 font-semibold">Lap</th>
                <th className="px-4 py-2.5 font-semibold">Split Time</th>
                <th className="px-4 py-2.5 text-right font-semibold">Total Time</th>
              </tr>
            </thead>
            <tbody>
              {laps.map((lap) => {
                const isFastest = fastest !== null && lap.splitMs === fastest;
                const isSlowest = slowest !== null && lap.splitMs === slowest;
                return (
                  <tr
                    key={lap.number}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <td className="px-4 py-2.5 font-mono font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                      #{lap.number}
                    </td>
                    <td
                      className="px-4 py-2.5 font-mono font-semibold tabular-nums"
                      style={{
                        color: isFastest
                          ? 'var(--wda-green-text)'
                          : isSlowest
                            ? 'var(--negative)'
                            : 'var(--ink)',
                      }}
                    >
                      {formatStopwatch(lap.splitMs)}
                      {isFastest && <span className="ml-2 text-[11px] uppercase">Fastest</span>}
                      {isSlowest && <span className="ml-2 text-[11px] uppercase">Slowest</span>}
                    </td>
                    <td
                      className="px-4 py-2.5 text-right font-mono tabular-nums"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {formatStopwatch(lap.totalMs)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

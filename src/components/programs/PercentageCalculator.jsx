'use client';

import { useState } from 'react';
import { formatNumber } from '@/lib/utils/formatters';

/**
 * Percentage Calculator with 3 everyday modes and visible formulas (JavaScript JSX).
 */
export default function PercentageCalculator() {
  const [p1, setP1] = useState('15');
  const [v1, setV1] = useState('240');

  const [x2, setX2] = useState('45');
  const [y2, setY2] = useState('180');

  const [from3, setFrom3] = useState('120');
  const [to3, setTo3] = useState('150');

  const nP1 = Number(p1);
  const nV1 = Number(v1);
  const result1 = p1 !== '' && v1 !== '' && Number.isFinite(nP1) && Number.isFinite(nV1) ? (nP1 / 100) * nV1 : null;

  const nX2 = Number(x2);
  const nY2 = Number(y2);
  const result2 = x2 !== '' && y2 !== '' && Number.isFinite(nX2) && Number.isFinite(nY2) && nY2 !== 0 ? (nX2 / nY2) * 100 : null;

  const nFrom3 = Number(from3);
  const nTo3 = Number(to3);
  const result3 =
    from3 !== '' && to3 !== '' && Number.isFinite(nFrom3) && Number.isFinite(nTo3) && nFrom3 !== 0
      ? ((nTo3 - nFrom3) / Math.abs(nFrom3)) * 100
      : null;

  return (
    <div className="space-y-5">
      {/* Mode 1 */}
      <div className="rounded-lg border p-5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <h2 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
          1. Percentage of a number
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
          <span>What is</span>
          <input
            type="number"
            value={p1}
            onChange={(e) => setP1(e.target.value)}
            aria-label="Percentage value"
            className="wda-input w-24 font-mono tabular-nums"
          />
          <span>% of</span>
          <input
            type="number"
            value={v1}
            onChange={(e) => setV1(e.target.value)}
            aria-label="Base number"
            className="wda-input w-32 font-mono tabular-nums"
          />
          <span>?</span>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
            Formula: ({p1 || 'x'} ÷ 100) × {v1 || 'y'}
          </span>
          <span className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--wda-blue-text)' }}>
            {result1 !== null ? formatNumber(result1, 4) : '—'}
          </span>
        </div>
      </div>

      {/* Mode 2 */}
      <div className="rounded-lg border p-5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <h2 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
          2. One number as a percentage of another
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
          <input
            type="number"
            value={x2}
            onChange={(e) => setX2(e.target.value)}
            aria-label="Part value"
            className="wda-input w-28 font-mono tabular-nums"
          />
          <span>is what % of</span>
          <input
            type="number"
            value={y2}
            onChange={(e) => setY2(e.target.value)}
            aria-label="Whole value"
            className="wda-input w-28 font-mono tabular-nums"
          />
          <span>?</span>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
            Formula: ({x2 || 'x'} ÷ {y2 || 'y'}) × 100
          </span>
          <span className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--wda-green-text)' }}>
            {result2 !== null ? `${formatNumber(result2, 4)}%` : '—'}
          </span>
        </div>
      </div>

      {/* Mode 3 */}
      <div className="rounded-lg border p-5" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}>
        <h2 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
          3. Percentage change (increase / decrease)
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
          <span>From</span>
          <input
            type="number"
            value={from3}
            onChange={(e) => setFrom3(e.target.value)}
            aria-label="Starting value"
            className="wda-input w-28 font-mono tabular-nums"
          />
          <span>to</span>
          <input
            type="number"
            value={to3}
            onChange={(e) => setTo3(e.target.value)}
            aria-label="Ending value"
            className="wda-input w-28 font-mono tabular-nums"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
            Formula: (({to3 || 'new'} − {from3 || 'old'}) ÷ |{from3 || 'old'}|) × 100
          </span>
          <span
            className="font-mono text-2xl font-bold tabular-nums"
            style={{
              color:
                result3 === null
                  ? 'var(--ink-muted)'
                  : result3 >= 0
                    ? 'var(--wda-green-text)'
                    : 'var(--negative)',
            }}
          >
            {result3 !== null ? `${result3 > 0 ? '+' : ''}${formatNumber(result3, 4)}%` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}

'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Clock, ListChecks } from 'lucide-react';
import type { Program } from '@/lib/types';

function ProgramLoadingFallback() {
  return (
    <div
      className="flex min-h-60 items-center justify-center rounded-lg border p-8 text-sm"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-subtle)',
        color: 'var(--ink-muted)',
      }}
    >
      Loading program workspace...
    </div>
  );
}

/**
 * Lazy-loaded program module registry.
 * Ensures visiting one program never downloads code for unrelated programs.
 */
const PROGRAM_COMPONENTS: Record<string, React.ComponentType> = {
  'digital-clock': dynamic(() => import('./DigitalClock'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'world-clock': dynamic(() => import('./WorldClock'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  stopwatch: dynamic(() => import('./Stopwatch'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'countdown-timer': dynamic(() => import('./CountdownTimer'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'pomodoro-timer': dynamic(() => import('./PomodoroTimer'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'to-do-list': dynamic(() => import('./TodoList'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'scientific-calculator': dynamic(() => import('./ScientificCalculator'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'percentage-calculator': dynamic(() => import('./PercentageCalculator'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'word-counter': dynamic(() => import('./WordCounter'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'json-formatter': dynamic(() => import('./JsonFormatter'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'base64-encoder': dynamic(() => import('./Base64Encoder'), {
    loading: () => <ProgramLoadingFallback />,
  }),
  'tic-tac-toe': dynamic(() => import('./TicTacToe'), {
    loading: () => <ProgramLoadingFallback />,
  }),
};

export function ProgramLoader({ program }: { program: Program }) {
  const ProgramComponent = PROGRAM_COMPONENTS[program.slug];

  if (program.status === 'active' && ProgramComponent) {
    return <ProgramComponent />;
  }

  return (
    <div className="mx-auto max-w-xl py-8 text-center">
      <div
        className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
          color: 'var(--wda-blue-text)',
        }}
      >
        <Clock className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
        {program.status === 'coming-soon' ? 'Coming Soon' : 'Planned Program'}
      </h2>
      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        <strong>{program.name}</strong> is registered in the WDA Web Programs catalog architecture,
        but its interactive implementation is not live yet. We only mark applications as active
        once they are complete and tested.
      </p>

      {program.plannedFeatures && program.plannedFeatures.length > 0 && (
        <div
          className="mt-6 rounded-lg border p-5 text-left"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
        >
          <p className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            Planned Scope
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {program.plannedFeatures.map((feat, idx) => (
              <li key={idx}>{feat}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/programs?status=active" className="wda-btn-primary">
          Explore Active Programs
        </Link>
        <Link href="/contact" className="wda-btn-secondary">
          Request Priority
        </Link>
      </div>
    </div>
  );
}

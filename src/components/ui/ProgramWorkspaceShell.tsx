'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Maximize2, Minimize2, ShieldCheck } from 'lucide-react';
import { ACCENT_TOKENS } from '@/lib/constants/brand';
import { AppIcon } from '@/lib/utils/icons';
import { Breadcrumbs, StatusBadge } from '@/components/ui/Primitives';
import type { Category, Program } from '@/lib/types';

export function ProgramWorkspaceShell({
  program,
  category,
  children,
}: {
  program: Program;
  category?: Category;
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const token = ACCENT_TOKENS[category?.accent ?? 'blue'];

  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen API restrictions
    }
  };

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <section
        className="border-b py-6 sm:py-8"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <Breadcrumbs
            items={[
              { label: 'Programs', href: '/programs' },
              ...(category
                ? [{ label: category.name, href: `/categories/${category.slug}` }]
                : []),
              { label: program.name },
            ]}
          />

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border"
                style={{
                  backgroundColor: token.soft,
                  borderColor: 'var(--border)',
                  color: token.text,
                }}
              >
                <AppIcon name={program.iconName} className="h-6 w-6" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1
                    className="font-editorial text-2xl font-bold tracking-tight sm:text-3xl"
                    style={{ color: 'var(--ink)' }}
                  >
                    {program.name}
                  </h1>
                  <StatusBadge status={program.status} />
                  {program.version && (
                    <span
                      className="font-mono text-[11px] font-medium"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      v{program.version}
                    </span>
                  )}
                </div>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                  {program.description}
                </p>
              </div>
            </div>

            {program.status === 'active' && (
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {program.instructions && program.instructions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowInstructions((v) => !v)}
                    aria-expanded={showInstructions}
                    className="wda-btn-secondary py-2 text-xs"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {showInstructions ? 'Hide guide' : 'Instructions'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="wda-btn-secondary py-2 text-xs"
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Exit Fullscreen
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Fullscreen
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Collapsible Instructions */}
      {showInstructions && program.instructions && program.instructions.length > 0 && (
        <div className="wda-container">
          <div
            className="wda-card p-5"
            style={{ backgroundColor: 'var(--surface)', borderLeft: `3px solid ${token.color}` }}
          >
            <h2 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              How to use {program.name}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {program.instructions.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Primary Workspace */}
      <div className="wda-container">
        <div
          ref={stageRef}
          className="wda-workspace-stage wda-card p-5 sm:p-8"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          {children}
        </div>

        {/* Local-first note & back link */}
        <div className="mt-4 flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between" style={{ color: 'var(--ink-muted)' }}>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1 font-medium hover:underline"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to all programs
          </Link>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
            Runs entirely in your browser.
            {program.localStorageKey
              ? ' Saved preferences stay locally on this device only.'
              : ' No input data is uploaded to any server.'}
          </p>
        </div>
      </div>
    </div>
  );
}

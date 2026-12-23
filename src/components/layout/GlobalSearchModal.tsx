'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { getCategoryBySlug, searchAndFilterPrograms } from '@/lib/registry';
import { AppIcon } from '@/lib/utils/icons';
import { StatusBadge } from '@/components/ui/Primitives';
import { ACCENT_TOKENS } from '@/lib/constants/brand';

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    return searchAndFilterPrograms({ query, sort: 'active-first' }).slice(0, 8);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search programs"
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-lg border shadow-2xl"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs by name, category, or keyword..."
            aria-label="Search web programs"
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              No programs matched &ldquo;{query}&rdquo;. Try searching for clock, calculator, JSON, or game.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((program) => {
                const category = getCategoryBySlug(program.categorySlug);
                const token = ACCENT_TOKENS[category?.accent ?? 'blue'];
                return (
                  <li key={program.id}>
                    <Link
                      href={program.route}
                      onClick={() => {
                        setQuery('');
                        onClose();
                      }}
                      className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border"
                          style={{
                            backgroundColor: token.soft,
                            borderColor: 'var(--border)',
                            color: token.text,
                          }}
                        >
                          <AppIcon name={program.iconName} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                            {program.name}
                          </p>
                          <p className="truncate text-xs" style={{ color: 'var(--ink-muted)' }}>
                            {category?.name}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={program.status} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2.5 text-xs"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          <span>Press Esc to close</span>
          <Link
            href={query.trim() ? `/programs?q=${encodeURIComponent(query.trim())}` : '/programs'}
            onClick={onClose}
            className="inline-flex items-center gap-1 font-semibold hover:underline"
            style={{ color: 'var(--wda-blue-text)' }}
          >
            Browse full directory
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

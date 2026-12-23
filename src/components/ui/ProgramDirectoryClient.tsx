'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  getAllCategories,
  getCategoryBySlug,
  searchAndFilterPrograms,
} from '@/lib/registry';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { EmptyState } from '@/components/ui/Primitives';
import type { ProgramSortOption, ProgramStatus } from '@/lib/types';

export function ProgramDirectoryClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'all';
  const initialStatus = (searchParams.get('status') as ProgramStatus | 'all') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [categorySlug, setCategorySlug] = useState(initialCategory);
  const [status, setStatus] = useState<ProgramStatus | 'all'>(initialStatus);
  const [sort, setSort] = useState<ProgramSortOption>('active-first');

  const categories = useMemo(() => getAllCategories(), []);

  const results = useMemo(
    () => searchAndFilterPrograms({ query, categorySlug, status, sort }),
    [query, categorySlug, status, sort],
  );

  const hasFilters = query.trim() !== '' || categorySlug !== 'all' || status !== 'all';

  const clearFilters = () => {
    setQuery('');
    setCategorySlug('all');
    setStatus('all');
    setSort('active-first');
  };

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div
        className="wda-card p-4 sm:p-5"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, keyword, or tag..."
              aria-label="Search programs"
              className="wda-input pl-9"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              aria-label="Filter by category"
              className="wda-input"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProgramStatus | 'all')}
              aria-label="Filter by status"
              className="wda-input"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="coming-soon">Coming Soon</option>
              <option value="planned">Planned</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as ProgramSortOption)}
              aria-label="Sort programs"
              className="wda-input"
            >
              <option value="active-first">Active First</option>
              <option value="name-asc">Name (A–Z)</option>
              <option value="name-desc">Name (Z–A)</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
        >
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Showing {results.length} {results.length === 1 ? 'program' : 'programs'}
          </span>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold hover:underline"
              style={{ color: 'var(--wda-blue-text)' }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <EmptyState
          title="No matching programs found"
          description="Try a broader keyword, switch to All Categories, or clear your status filter."
          action={
            <button type="button" onClick={clearFilters} className="wda-btn-secondary">
              Reset search &amp; filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              category={getCategoryBySlug(program.categorySlug)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

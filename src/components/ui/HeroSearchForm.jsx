'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

/**
 * Hero program search bar component (JavaScript JSX).
 * Redirects queries straight into the programs directory.
 */
export function HeroSearchForm() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/programs?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/programs');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl flex-col gap-2 sm:flex-row"
      role="search"
      aria-label="Search web programs"
    >
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          style={{ color: 'var(--ink-muted)' }}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search clocks, calculators, JSON tools, games..."
          aria-label="Search web programs by name or keyword"
          className="wda-input h-11 pl-10 pr-4"
        />
      </div>
      <button type="submit" className="wda-btn-primary h-11 shrink-0 px-5">
        Search
      </button>
    </form>
  );
}

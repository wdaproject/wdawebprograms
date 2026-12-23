import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ACCENT_TOKENS } from '@/lib/constants/brand';
import { AppIcon } from '@/lib/utils/icons';

/**
 * Reusable category card component (JavaScript JSX).
 */
export function CategoryCard({ category }) {
  const token = ACCENT_TOKENS[category.accent] ?? ACCENT_TOKENS.blue;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="wda-card-interactive group flex h-full flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border"
          style={{
            backgroundColor: token.soft,
            borderColor: 'var(--border)',
            color: token.text,
          }}
        >
          <AppIcon name={category.iconName} className="h-5 w-5" />
        </span>
        <span
          className="rounded border px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          {category.activeCount > 0
            ? `${category.activeCount} active / ${category.totalCount}`
            : `${category.totalCount} planned`}
        </span>
      </div>

      <h3
        className="mt-4 text-base font-semibold tracking-tight group-hover:underline"
        style={{ color: 'var(--ink)' }}
      >
        {category.name}
      </h3>
      <p
        className="mt-1.5 flex-1 text-sm leading-relaxed"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {category.description}
      </p>

      <div
        className="mt-4 inline-flex items-center gap-1 text-xs font-semibold"
        style={{ color: token.text }}
      >
        View category
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
    </Link>
  );
}

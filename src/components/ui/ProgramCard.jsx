import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ACCENT_TOKENS } from '@/lib/constants/brand';
import { AppIcon } from '@/lib/utils/icons';
import { StatusBadge } from '@/components/ui/Primitives';

/**
 * Reusable program card component (JavaScript JSX).
 * Powered strictly by registry metadata.
 */
export function ProgramCard({ program, category }) {
  const accent = category?.accent ?? 'blue';
  const token = ACCENT_TOKENS[accent] ?? ACCENT_TOKENS.blue;
  const isActive = program.status === 'active';

  return (
    <Link
      href={program.route}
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
          <AppIcon name={program.iconName} className="h-5 w-5" />
        </span>
        <StatusBadge status={program.status} />
      </div>

      <h3
        className="mt-4 text-base font-semibold tracking-tight group-hover:underline"
        style={{ color: 'var(--ink)' }}
      >
        {program.name}
      </h3>
      <p
        className="mt-1.5 flex-1 text-sm leading-relaxed"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {program.description}
      </p>

      <div
        className="mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
      >
        <span className="truncate font-medium">{category?.name ?? 'Utility'}</span>
        <span
          className="inline-flex shrink-0 items-center gap-0.5 font-semibold"
          style={{ color: isActive ? 'var(--wda-blue-text)' : 'var(--ink-muted)' }}
        >
          {isActive ? 'Open' : 'Details'}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

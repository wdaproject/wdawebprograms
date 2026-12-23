import Link from 'next/link';
import { ChevronRight, SearchX } from 'lucide-react';
import { ACCENT_TOKENS, STATUS_STYLES } from '@/lib/constants/brand';
import type { BrandAccent, ProgramStatus } from '@/lib/types';

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Shared geometric WDA Triad emblem */}
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <rect x="2" y="18" width="8" height="11" rx="1.5" fill="var(--wda-green)" />
        <rect x="12" y="11" width="8" height="18" rx="1.5" fill="var(--wda-brown)" />
        <rect x="22" y="4" width="8" height="25" rx="1.5" fill="var(--wda-blue)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-editorial text-[1.05rem] font-bold tracking-tight sm:text-[1.15rem]"
          style={{ color: 'var(--ink)' }}
        >
          WDA Web Programs
        </span>
        {!compact && (
          <span
            className="mt-0.5 font-mono text-[9.5px] font-medium tracking-[0.12em] uppercase"
            style={{ color: 'var(--ink-muted)' }}
          >
            World Data Analysis
          </span>
        )}
      </span>
    </span>
  );
}

export function StatusBadge({ status }: { status: ProgramStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className="inline-flex items-center rounded border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] whitespace-nowrap"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        borderColor: style.border,
      }}
    >
      {style.label}
    </span>
  );
}

export function AccentPill({ label, accent = 'blue' }: { label: string; accent?: BrandAccent }) {
  const token = ACCENT_TOKENS[accent];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
      style={{
        backgroundColor: token.soft,
        color: token.text,
        borderColor: 'var(--border)',
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: token.color }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-1 text-xs"
      style={{ color: 'var(--ink-muted)' }}
    >
      <Link href="/" className="hover:underline">
        Home
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ) : (
              <span style={{ color: 'var(--ink-secondary)' }} className="font-medium">
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  accent = 'blue',
  breadcrumbs,
  badge,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  accent?: BrandAccent;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  actions?: React.ReactNode;
}) {
  const token = ACCENT_TOKENS[accent];
  return (
    <section
      className="border-b py-9 sm:py-11"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="wda-container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-2.5 flex flex-wrap items-center gap-2">
              {eyebrow && (
                <span
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em]"
                  style={{ color: token.text }}
                >
                  {eyebrow}
                </span>
              )}
              {badge && <span className="wda-demo-pill">{badge}</span>}
            </div>
            <h1
              className="font-editorial text-3xl font-bold tracking-tight sm:text-4xl lg:leading-[1.14]"
              style={{ color: 'var(--ink)' }}
            >
              {title}
            </h1>
            <p
              className="mt-2.5 text-base leading-relaxed sm:text-[1.02rem]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {description}
            </p>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  accent = 'blue',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  accent?: BrandAccent;
}) {
  const token = ACCENT_TOKENS[accent];
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.09em]"
            style={{ color: token.text }}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className="font-editorial text-2xl font-bold tracking-tight sm:text-[1.72rem]"
          style={{ color: 'var(--ink)' }}
        >
          {title}
        </h2>
        {description && (
          <p
            className="mt-1.5 text-sm leading-relaxed sm:text-[0.95rem]"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className="wda-card flex flex-col items-center justify-center px-6 py-14 text-center"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div
        className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
          color: 'var(--ink-muted)',
        }}
      >
        <SearchX className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
        {title}
      </h3>
      <p className="mt-1 max-w-md text-sm" style={{ color: 'var(--ink-secondary)' }}>
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="wda-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--wda-blue-text)' }}>
        404 · Not Found
      </p>
      <h1 className="mt-2 font-editorial text-3xl font-bold sm:text-4xl" style={{ color: 'var(--ink)' }}>
        Page or program not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        The route you requested does not exist in the WDA Web Programs catalog. Try browsing the
        directory or heading back to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="wda-btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link href="/programs" className="wda-btn-secondary">
          <Search className="h-4 w-4" aria-hidden="true" />
          Programs Directory
        </Link>
      </div>
    </div>
  );
}

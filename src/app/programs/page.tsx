import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/Primitives';
import { ProgramDirectoryClient } from '@/components/ui/ProgramDirectoryClient';
import { getCatalogSummary } from '@/lib/registry';

export const metadata: Metadata = {
  title: 'Programs Directory',
  description:
    'Search, filter, and browse every active, coming-soon, and planned browser-based application in WDA Web Programs.',
};

function DirectoryFallback() {
  return (
    <div
      className="wda-card p-10 text-center text-sm"
      style={{ color: 'var(--ink-muted)' }}
    >
      Loading programs directory...
    </div>
  );
}

export default function ProgramsPage() {
  const summary = getCatalogSummary();

  return (
    <div>
      <PageHeader
        eyebrow="Complete Catalog"
        title="Programs Directory"
        description={`Browse ${summary.totalPrograms} registered web programs across ${summary.totalCategories} categories. ${summary.activePrograms} applications are active and ready to run in your browser right now.`}
        breadcrumbs={[{ label: 'Programs' }]}
        accent="blue"
      />
      <section className="py-8 sm:py-10">
        <div className="wda-container">
          <Suspense fallback={<DirectoryFallback />}>
            <ProgramDirectoryClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

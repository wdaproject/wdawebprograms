import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllCategories,
  getCategoryBySlug,
  getProgramsByCategory,
} from '@/lib/registry';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { EmptyState, PageHeader } from '@/components/ui/Primitives';

export function generateStaticParams() {
  return getAllCategories().map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const programs = getProgramsByCategory(category.slug);
  const activeCount = programs.filter((p) => p.status === 'active').length;

  return (
    <div>
      <PageHeader
        eyebrow={`${activeCount} active · ${programs.length} total`}
        title={category.name}
        description={category.description}
        accent={category.accent}
        breadcrumbs={[
          { label: 'Categories', href: '/categories' },
          { label: category.name },
        ]}
        actions={
          <Link href="/programs" className="wda-btn-secondary">
            Browse all programs
          </Link>
        }
      />

      <section className="py-10">
        <div className="wda-container">
          {programs.length === 0 ? (
            <EmptyState
              title="No programs in this category yet"
              description="This category is ready to accept new browser-based programs as they are added to the registry."
              action={
                <Link href="/programs" className="wda-btn-primary">
                  Explore other programs
                </Link>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <ProgramCard key={program.id} program={program} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { PageHeader } from '@/components/ui/Primitives';
import { getCategoriesWithCounts } from '@/lib/registry';

export const metadata: Metadata = {
  title: 'Categories',
  description:
    'Explore all 12 categories in WDA Web Programs — from clocks, calendars, and productivity tools to games, calculators, and developer utilities.',
};

export default function CategoriesPage() {
  const categories = getCategoriesWithCounts();

  return (
    <div>
      <PageHeader
        eyebrow="Program Taxonomy"
        title="All Categories"
        description="Browse web applications organized by purpose. New categories and programs can be added cleanly through the central registry."
        breadcrumbs={[{ label: 'Categories' }]}
        accent="green"
      />
      <section className="py-10">
        <div className="wda-container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

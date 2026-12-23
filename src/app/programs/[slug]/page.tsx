import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getAllPrograms,
  getCategoryBySlug,
  getProgramBySlug,
  getRelatedPrograms,
} from '@/lib/registry';
import { ProgramLoader } from '@/components/programs/ProgramLoader';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { ProgramWorkspaceShell } from '@/components/ui/ProgramWorkspaceShell';
import { SectionHeader } from '@/components/ui/Primitives';

export function generateStaticParams() {
  return getAllPrograms().map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) {
    return { title: 'Program Not Found' };
  }
  return {
    title: program.name,
    description: program.description,
    openGraph: {
      title: `${program.name} | WDA Web Programs`,
      description: program.description,
      type: 'website',
    },
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const category = getCategoryBySlug(program.categorySlug);
  const related = getRelatedPrograms(program, 3);

  return (
    <div className="pb-10">
      <ProgramWorkspaceShell program={program} category={category}>
        <ProgramLoader program={program} />
      </ProgramWorkspaceShell>

      {related.length > 0 && (
        <section className="mt-14 border-t pt-10" style={{ borderColor: 'var(--border)' }}>
          <div className="wda-container">
            <SectionHeader
              eyebrow="Keep Exploring"
              title="Related Programs"
              accent={category?.accent ?? 'blue'}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProgramCard
                  key={item.id}
                  program={item}
                  category={getCategoryBySlug(item.categorySlug)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

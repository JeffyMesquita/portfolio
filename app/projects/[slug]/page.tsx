import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Navbar } from '@/components/Navbar';
import { BackNavigation } from '@/components/ProjectDetails/BackNavigation';
import { ProblemSection } from '@/components/ProjectDetails/ProblemSection';
import { ProjectHeader } from '@/components/ProjectDetails/ProjectHeader';
import { ProjectLinks } from '@/components/ProjectDetails/ProjectLinks';
import { SolutionSection } from '@/components/ProjectDetails/SolutionSection';
import { TechStackGrid } from '@/components/ProjectDetails/TechStackGrid';
import { fetchProjectBySlug, getAllProjects } from '@/lib/projects';
import { getProjectJsonLd } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface PageProps {
  params: { slug: string };
}

export const revalidate = 60;

export function generateStaticParams(): { slug: string }[] {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const project = await fetchProjectBySlug(params.slug);

  if (!project) {
    return { title: 'Projeto não encontrado' };
  }

  const title = `${project.title} — Projeto`;
  const description = project.subtitle;
  const canonical = `/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Jeferson Mesquita`,
      description,
      url: canonical,
      type: 'article',
      images: project.image ? [{ url: project.image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Jeferson Mesquita`,
      description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const project = await fetchProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={getProjectJsonLd(project)} />
      <Navbar />
      <main className="min-h-screen bg-[#131316] text-gray-100 antialiased">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <ProjectHeader project={project} />
          <div className="space-y-16">
            <ProblemSection body={project.problem} />
            <SolutionSection solution={project.solution} />
            <TechStackGrid tags={project.tags} />
            <ProjectLinks project={project} />
          </div>
          <BackNavigation section={project.section} />
        </div>
      </main>
      <Footer />
    </>
  );
}

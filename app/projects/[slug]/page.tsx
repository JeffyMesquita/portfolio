import { BackNavigation } from '@/components/ProjectDetails/BackNavigation';
import { ProblemSection } from '@/components/ProjectDetails/ProblemSection';
import { ProjectHeader } from '@/components/ProjectDetails/ProjectHeader';
import { ProjectLinks } from '@/components/ProjectDetails/ProjectLinks';
import { SolutionSection } from '@/components/ProjectDetails/SolutionSection';
import { TechStackGrid } from '@/components/ProjectDetails/TechStackGrid';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams(): { slug: string }[] {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { title: 'Projeto não encontrado' };
  }
  const title = `${project.title} | Projeto`;
  const description = project.subtitle;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }

  return (
    <>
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

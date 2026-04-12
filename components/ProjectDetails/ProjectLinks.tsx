import type { ProjectType } from '@/constants/projects/types';
import { Code2, ExternalLink, Rocket } from 'lucide-react';

interface ProjectLinksProps {
  project: ProjectType;
}

export function ProjectLinks({ project }: ProjectLinksProps) {
  const repoUrl =
    project.repository.type === '@PUBLIC' ? project.repository.link : null;
  const deployUrl = project.deploy?.trim() ? project.deploy : null;

  if (!repoUrl && !deployUrl) {
    return null;
  }

  return (
    <section className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
      {repoUrl ? (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl border border-transparent bg-neutral-800 px-8 py-4 font-bold text-white transition-colors hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-auto"
        >
          <Code2 className="h-5 w-5 text-gray-400" aria-hidden />
          Repositório
          <ExternalLink className="h-4 w-4 opacity-50" aria-hidden />
        </a>
      ) : null}
      {deployUrl ? (
        <a
          href={deployUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl border border-transparent bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
        >
          <Rocket className="h-5 w-5 text-blue-100" aria-hidden />
          Deploy
          <ExternalLink className="h-4 w-4 opacity-70" aria-hidden />
        </a>
      ) : null}
    </section>
  );
}

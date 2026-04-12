import type { ProjectType } from '@/constants/projects/types';
import { getStackLabel } from '@/lib/projects';
import { Layers } from 'lucide-react';
import Image from 'next/image';

interface ProjectHeaderProps {
  project: ProjectType;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const cover = project.logo ?? project.image;
  const stackLabel = getStackLabel(project.stack);

  return (
    <header className="mb-16 text-center">
      <div className="mb-6 inline-block rounded-2xl border border-purple-800/80 bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-2">
        <Image
          src={cover}
          alt={`Imagem do projeto ${project.title}`}
          width={128}
          height={128}
          className="h-32 w-32 rounded-xl border border-white/10 object-cover shadow-lg"
          priority
        />
      </div>
      <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
        {project.title}
      </h1>
      <div className="mb-6 flex items-center justify-center gap-2 font-medium text-blue-500">
        <span>{stackLabel}</span>
        <Layers className="h-4 w-4" aria-hidden />
      </div>
      <p className="mx-auto max-w-2xl text-xl italic text-gray-400">
        {project.subtitle}
      </p>
    </header>
  );
}

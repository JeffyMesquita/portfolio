import type { ProjectSolution } from '@/constants/projects/types';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Image from 'next/image';

interface SolutionSectionProps {
  solution: ProjectSolution;
}

export function SolutionSection({ solution }: SolutionSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(34,34,34,0.35)] p-8 shadow-lg backdrop-blur-sm">
      <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />
      <h2 className="relative mb-6 flex items-center gap-3 text-2xl font-bold">
        <Sparkles className="h-7 w-7 shrink-0 text-purple-400" aria-hidden />
        A Solução
      </h2>
      {solution.description ? (
        <p className="relative mb-8 text-gray-300">{solution.description}</p>
      ) : null}
      <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-200">
            Funcionalidades chave
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {solution.features.map((line) => (
              <li key={line} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-green-500"
                  aria-hidden
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
        {solution.previewImage ? (
          <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-inner">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={solution.previewImage}
                alt=""
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4">
              <span className="text-sm text-white">Prévia do projeto</span>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

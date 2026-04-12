import type { Tags } from '@/constants/projects/types';
import { getTagPillClasses } from '@/lib/tagColors';
import { Code2 } from 'lucide-react';

interface TechStackGridProps {
  tags: Tags[];
}

export function TechStackGrid({ tags }: TechStackGridProps) {
  const unique = Array.from(new Set(tags));

  return (
    <section className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(34,34,34,0.35)] p-8 shadow-lg backdrop-blur-sm">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent" />
      <h2 className="relative z-10 mb-6 flex items-center gap-3 text-2xl font-bold">
        <Code2 className="h-7 w-7 shrink-0 text-blue-400" aria-hidden />
        Tecnologias utilizadas
      </h2>
      <div className="relative z-10 flex flex-wrap gap-3">
        {unique.map((tag) => (
          <span key={tag} className={getTagPillClasses(tag)}>
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}

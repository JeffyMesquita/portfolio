import { Lightbulb } from 'lucide-react';

interface ProblemSectionProps {
  title?: string;
  body: string;
}

export function ProblemSection({
  title = 'O Problema & Contexto',
  body,
}: ProblemSectionProps) {
  const paragraphs = body.split(/\n\n+/).filter(Boolean);

  return (
    <section className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(34,34,34,0.35)] p-8 shadow-lg backdrop-blur-sm">
      <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />
      <h2 className="relative mb-6 flex items-center gap-3 text-2xl font-bold">
        <Lightbulb className="h-7 w-7 shrink-0 text-blue-500" aria-hidden />
        {title}
      </h2>
      <div className="relative max-w-none space-y-4 leading-relaxed text-gray-300">
        {paragraphs.map((p, i) => (
          <p key={i}>{p.trim()}</p>
        ))}
      </div>
    </section>
  );
}

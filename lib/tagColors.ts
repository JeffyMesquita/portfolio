import { cn } from '@/lib/utils';

/** Pill styles for tech stack tags (dark UI). */
export const tagPillColors: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  React: {
    bg: 'bg-teal-500/10',
    text: 'text-teal-300',
    border: 'border-teal-500/30',
  },
  'Next.js': {
    bg: 'bg-neutral-500/10',
    text: 'text-neutral-200',
    border: 'border-neutral-500/30',
  },
  TypeScript: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-300',
    border: 'border-blue-500/30',
  },
  JavaScript: {
    bg: 'bg-yellow-500/10',
    text: 'text-yellow-200',
    border: 'border-yellow-500/30',
  },
  Vercel: {
    bg: 'bg-indigo-500/10',
    text: 'text-indigo-300',
    border: 'border-indigo-500/30',
  },
  Redis: {
    bg: 'bg-red-500/10',
    text: 'text-red-300',
    border: 'border-red-500/30',
  },
  'Tailwind CSS': {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-300',
    border: 'border-cyan-500/30',
  },
  'Shadcn/UI': {
    bg: 'bg-zinc-500/10',
    text: 'text-zinc-200',
    border: 'border-zinc-500/30',
  },
  PostgreSQL: {
    bg: 'bg-blue-950/40',
    text: 'text-blue-200',
    border: 'border-blue-800/40',
  },
  Supabase: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    border: 'border-emerald-500/30',
  },
  default: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-200',
    border: 'border-blue-500/30',
  },
};

export function getTagPillClasses(tag: string): string {
  const c = tagPillColors[tag] ?? tagPillColors.default;
  return cn(
    'rounded-full border px-4 py-2 text-sm transition-colors hover:bg-opacity-20',
    c.bg,
    c.text,
    c.border,
  );
}

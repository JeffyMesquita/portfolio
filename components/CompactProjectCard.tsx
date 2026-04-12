import type { RepositoryType } from '@/constants/projects/types';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  Layers,
  Monitor,
  Radio,
  Terminal,
  MoveRight,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export type NeonAccent = 'cyan' | 'purple' | 'pink';

const NEON_BORDER: Record<NeonAccent, string> = {
  cyan: 'neon-border-cyan',
  purple: 'neon-border-purple',
  pink: 'neon-border-pink',
};

const ACCENT_TEXT: Record<NeonAccent, string> = {
  cyan: 'text-cyber-cyan',
  purple: 'text-cyber-purple',
  pink: 'text-cyber-pink',
};

const ACCENT_BG_BADGE: Record<NeonAccent, string> = {
  cyan: 'border-cyber-cyan/50 bg-cyber-cyan/20 text-cyber-cyan',
  purple: 'border-cyber-purple/50 bg-cyber-purple/20 text-cyber-purple',
  pink: 'border-cyber-pink/50 bg-cyber-pink/20 text-cyber-pink',
};

const BADGE_ICON: Record<NeonAccent, typeof Monitor> = {
  cyan: Monitor,
  purple: Layers,
  pink: BarChart3,
};

const ACCENT_BAR: Record<NeonAccent, string> = {
  cyan: 'bg-cyber-cyan',
  purple: 'bg-cyber-purple',
  pink: 'bg-cyber-pink',
};

export interface CompactProjectCardProps {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
  repositoryType: RepositoryType;
  repositoryLink: string | null;
  deployLink: string;
  accent: NeonAccent;
  cardIndex: number;
  staggerClass?: string;
  className?: string;
}

function formatIdBadge(slug: string, cardIndex: number): string {
  const n = String(cardIndex + 1).padStart(3, '0');
  const short = slug.replace(/-/g, '_').toUpperCase().slice(0, 12);
  return `ID: ${n}_${short}`;
}

function formatTagLabel(tag: string): string {
  return tag.replace(/\s+/g, '_').toUpperCase();
}

export function CompactProjectCard({
  slug,
  title,
  subtitle,
  image,
  tags,
  repositoryType,
  repositoryLink,
  deployLink,
  accent,
  cardIndex,
  staggerClass,
  className,
}: CompactProjectCardProps) {
  const borderClass = NEON_BORDER[accent];
  const accentText = ACCENT_TEXT[accent];
  const badgeBg = ACCENT_BG_BADGE[accent];
  const BadgeIcon = BADGE_ICON[accent];
  const barClass = ACCENT_BAR[accent];
  const detailHref = `/projects/${slug}`;
  const showRepo = repositoryType === '@PUBLIC' && repositoryLink;
  const showDeploy = Boolean(deployLink?.trim());

  return (
    <div
      className={cn(
        'group relative transition-transform duration-300 ease-out hover:-translate-y-2',
        staggerClass,
        className,
      )}
    >
      <div
        className={cn(
          'flex h-full min-h-[420px] flex-col bg-card-dark p-1 clip-path-cyber',
          borderClass,
        )}
      >
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-black">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
            />
            <div
              className={cn(
                'absolute bottom-2 left-2 flex items-center gap-2 border px-3 py-1 backdrop-blur-md',
                badgeBg,
              )}
            >
              <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {formatIdBadge(slug, cardIndex)}
              </span>
            </div>
          </div>

          <div className="relative flex flex-1 flex-col p-6">
            <div className="pointer-events-none">
              <div className="mb-4">
                <h2 className="mb-2 text-3xl font-black uppercase italic leading-none text-white">
                  {title}
                </h2>
                <div className={cn('h-1 w-12', barClass)} />
              </div>
              <p className="mb-8 text-sm font-medium text-text-muted-dark">
                {subtitle}
              </p>
              <div className="mb-8 flex flex-wrap gap-2">
                {tags.slice(0, 8).map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 px-2 py-1 text-[10px] font-bold uppercase text-white/60 transition-colors hover:border-white/20"
                  >
                    {formatTagLabel(tag)}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-20 mt-auto flex flex-col gap-4 border-t border-white/5 pt-6">
              <span
                className={cn(
                  'pointer-events-none flex items-center gap-2 text-sm font-black uppercase italic transition-transform group-hover:translate-x-1',
                  accentText,
                )}
              >
                Ver detalhes
                <MoveRight className="h-5 w-5" aria-hidden />
              </span>

              <div className="flex flex-wrap gap-6">
                {showRepo ? (
                  <a
                    href={repositoryLink!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] min-w-[44px] items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 transition-colors hover:text-cyber-cyan"
                  >
                    <Terminal className="h-[18px] w-[18px] shrink-0" aria-hidden />
                    Repo
                  </a>
                ) : (
                  <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/25">
                    <Terminal className="h-[18px] w-[18px]" aria-hidden />
                    Repo
                  </span>
                )}
                {showDeploy ? (
                  <a
                    href={deployLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] min-w-[44px] items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 transition-colors hover:text-cyber-cyan"
                  >
                    <Radio className="h-[18px] w-[18px] shrink-0" aria-hidden />
                    Live
                  </a>
                ) : (
                  <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/25">
                    <Radio className="h-[18px] w-[18px]" aria-hidden />
                    Live
                  </span>
                )}
              </div>
            </div>
          </div>

          <Link
            href={detailHref}
            className="absolute inset-0 z-10 rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyber-cyan"
            aria-label={`Ver detalhes do projeto ${title}`}
          />
        </div>
      </div>
    </div>
  );
}

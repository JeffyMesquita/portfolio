import { getBackLinkForSection } from '@/lib/projects';
import type { ProjectHubSection } from '@/constants/projects/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface BackNavigationProps {
  section: ProjectHubSection;
}

export function BackNavigation({ section }: BackNavigationProps) {
  const { href, label } = getBackLinkForSection(section);

  return (
    <footer className="mt-24 border-t border-white/10 pt-8 text-center">
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-sm font-medium text-gray-400 transition-colors hover:text-blue-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {label}
      </Link>
    </footer>
  );
}

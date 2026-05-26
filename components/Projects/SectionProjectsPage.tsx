'use client';

import {
  CompactProjectCard,
  type NeonAccent,
} from '@/components/CompactProjectCard';
import type {
  ProjectHubSection,
  ProjectType,
} from '@/constants/projects/types';
import { useProjectsBySection } from '@/hooks/useProjects';
import { PROJECT_SECTION_CONTENT } from '@/lib/projects';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const ACCENTS: NeonAccent[] = ['cyan', 'purple', 'pink'];
const STAGGER = ['lg:mt-0', 'lg:mt-12', 'lg:mt-6'];
const PAGE_SIZE = 6;

interface SectionProjectsPageProps {
  section: ProjectHubSection;
}

export function SectionProjectsPage({ section }: SectionProjectsPageProps) {
  const [page, setPage] = useState(1);
  const { data, isError, isLoading } = useProjectsBySection({
    page,
    pageSize: PAGE_SIZE,
    section,
  });
  const content = PROJECT_SECTION_CONTENT[section];
  const projects: ProjectType[] = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <main className="min-h-screen bg-[#131316] text-gray-100 antialiased">
      <div className="mx-auto w-10/12 py-16">
        <LazyMotion features={domAnimation}>
          <m.div
            className="projects-hub-surface mb-12 rounded-sm px-2 py-10 sm:px-4 sm:py-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <Link
              className="mb-6 inline-flex min-h-[44px] items-center text-sm font-bold uppercase tracking-widest text-cyber-cyan transition-colors hover:text-white"
              href="/#projetos"
            >
              Voltar para Projects Hub
            </Link>
            <h1 className="text-5xl font-semibold uppercase italic tracking-tighter md:text-7xl">
              {content.title}
            </h1>
            <p className="mt-6 max-w-3xl border-b border-cyber-purple bg-white/5 px-5 py-3 text-lg font-medium text-text-muted-dark backdrop-blur-sm">
              {content.description}
            </p>
          </m.div>
        </LazyMotion>

        {isLoading ? (
          <SectionState label="Carregando projetos..." />
        ) : isError && projects.length === 0 ? (
          <SectionState label="Não foi possível carregar os projetos." />
        ) : projects.length === 0 ? (
          <SectionState label="Nenhum projeto publicado nesta seção." />
        ) : (
          <>
            <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <CompactProjectCard
                  key={project.slug}
                  slug={project.slug}
                  title={project.title}
                  subtitle={project.subtitle}
                  image={project.image}
                  tags={project.tags as string[]}
                  repositoryType={project.repository.type}
                  repositoryLink={
                    project.repository.type === '@PUBLIC'
                      ? project.repository.link
                      : null
                  }
                  deployLink={project.deploy}
                  accent={ACCENTS[index % 3]}
                  staggerClass={STAGGER[index % 3]}
                  cardIndex={(page - 1) * PAGE_SIZE + index}
                />
              ))}
            </div>

            {pagination ? (
              <div className="mt-12 flex flex-col items-center justify-between gap-4 border border-white/10 bg-white/5 p-4 sm:flex-row">
                <p className="text-sm font-medium text-text-muted-dark">
                  Página {pagination.page} de {pagination.totalPages} ·{' '}
                  {pagination.total} projetos
                </p>
                <div className="flex items-center gap-3">
                  <PaginationButton
                    disabled={!pagination.hasPreviousPage}
                    label="Anterior"
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    icon="previous"
                  />
                  <PaginationButton
                    disabled={!pagination.hasNextPage}
                    label="Próxima"
                    onClick={() => setPage((current) => current + 1)}
                    icon="next"
                  />
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </main>
  );
}

function PaginationButton({
  disabled,
  icon,
  label,
  onClick,
}: {
  disabled: boolean;
  icon: 'next' | 'previous';
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className="inline-flex min-h-[44px] items-center gap-2 border border-cyber-cyan/50 px-4 text-xs font-bold uppercase tracking-widest text-cyber-cyan transition-colors hover:bg-cyber-cyan/10 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/30 disabled:hover:bg-transparent"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {icon === 'previous' ? (
        <ChevronLeft className="size-4" aria-hidden />
      ) : null}
      {label}
      {icon === 'next' ? <ChevronRight className="size-4" aria-hidden /> : null}
    </button>
  );
}

function SectionState({ label }: { label: string }) {
  return (
    <div className="border border-white/10 bg-white/5 px-4 py-12 text-center text-sm font-medium text-text-muted-dark">
      {label}
    </div>
  );
}

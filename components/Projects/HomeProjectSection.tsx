import {
  CompactProjectCard,
  type NeonAccent,
} from '@/components/CompactProjectCard';
import type {
  ProjectHubSection,
  ProjectType,
} from '@/constants/projects/types';
import { PROJECT_SECTION_CONTENT } from '@/lib/projects';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import Link from 'next/link';

const ACCENTS: NeonAccent[] = ['cyan', 'purple', 'pink'];
const STAGGER = ['lg:mt-0', 'lg:mt-12', 'lg:mt-6'];

interface HomeProjectSectionProps {
  isError: boolean;
  isLoading: boolean;
  projects: ProjectType[];
  section: ProjectHubSection;
}

export function HomeProjectSection({
  isError,
  isLoading,
  projects,
  section,
}: HomeProjectSectionProps) {
  const content = PROJECT_SECTION_CONTENT[section];

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        id={content.homeId}
        className="mb-16 scroll-mt-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <m.h2
              className="text-2xl font-semibold md:text-3xl lg:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {content.title}
            </m.h2>
            <m.p
              className="mt-6 max-w-3xl text-neutral-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {content.description}
            </m.p>
          </div>
          <Link
            className="inline-flex min-h-[44px] items-center justify-center border border-cyber-cyan/50 px-4 text-xs font-bold uppercase tracking-widest text-cyber-cyan transition-colors hover:bg-cyber-cyan/10"
            href={`/projects/${section}`}
          >
            Ver mais
          </Link>
        </div>

        {isLoading ? (
          <ProjectSectionState label="Carregando projetos..." />
        ) : isError && projects.length === 0 ? (
          <ProjectSectionState label="Não foi possível carregar esta seção." />
        ) : projects.length === 0 ? (
          <ProjectSectionState label="Nenhum projeto publicado nesta seção." />
        ) : (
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
                cardIndex={index}
              />
            ))}
          </div>
        )}
      </m.section>
    </LazyMotion>
  );
}

function ProjectSectionState({ label }: { label: string }) {
  return (
    <div className="border border-white/10 bg-white/5 px-4 py-8 text-center text-sm font-medium text-text-muted-dark">
      {label}
    </div>
  );
}

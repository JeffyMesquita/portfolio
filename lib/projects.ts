import { LANDING_PAGES } from '@/constants/projects/landing-pages';
import { PERSONAL_PROJECTS } from '@/constants/projects/personal-projects';
import { TESTS_AND_STUDIES } from '@/constants/projects/tests-and-studies';
import type { ProjectHubSection, ProjectType, StackType } from '@/constants/projects/types';

export function getProjectsByCategory(): {
  personal: ProjectType[];
  landingPages: ProjectType[];
  testsAndStudies: ProjectType[];
} {
  return {
    personal: PERSONAL_PROJECTS,
    landingPages: LANDING_PAGES,
    testsAndStudies: TESTS_AND_STUDIES,
  };
}

export function getAllProjects(): ProjectType[] {
  return [...PERSONAL_PROJECTS, ...LANDING_PAGES, ...TESTS_AND_STUDIES];
}

export function getProjectBySlug(slug: string): ProjectType | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

const STACK_LABEL: Record<StackType, string> = {
  '@FRONTEND': 'Frontend',
  '@BACKEND': 'Backend',
  '@FULLSTACK': 'Fullstack',
  '@MOBILE': 'Mobile',
  '@DESIGN': 'Design',
  '@DEVOPS': 'DevOps',
  '@OTHERS': 'Outros',
};

export function getStackLabel(stack: StackType): string {
  return STACK_LABEL[stack];
}

const SECTION_BACK: Record<
  ProjectHubSection,
  { href: string; label: string }
> = {
  personal: { href: '/#projetos-pessoais', label: 'Voltar para Projetos Pessoais' },
  landing: { href: '/#landing-pages', label: 'Voltar para Landing Pages' },
  tests: { href: '/#testes-e-estudos', label: 'Voltar para Testes e Estudos' },
};

export function getBackLinkForSection(section: ProjectHubSection): {
  href: string;
  label: string;
} {
  return SECTION_BACK[section];
}

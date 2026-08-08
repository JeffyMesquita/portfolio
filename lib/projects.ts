import { LANDING_PAGES } from '../constants/projects/landing-pages';
import { PERSONAL_PROJECTS } from '../constants/projects/personal-projects';
import { TESTS_AND_STUDIES } from '../constants/projects/tests-and-studies';
import type {
  ProjectHubSection,
  ProjectType,
  RepositoryType,
  StackType,
  Tags,
} from '../constants/projects/types';

export type PublicProjectSection = ProjectHubSection;

export type PublicProjectsPagination = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PublicProjectsPage = {
  data: ProjectType[];
  pagination: PublicProjectsPagination;
};

export type SectionedProjects = Record<ProjectHubSection, PublicProjectsPage>;

type CrmProject = {
  slug: string;
  title: string;
  subtitle: string;
  stack: string;
  section: ProjectHubSection;
  description: string;
  problem: string;
  solution: ProjectType['solution'];
  image: string;
  logo?: string;
  deploy: string;
  repository: {
    type: 'private' | 'public';
    link: string | null;
  };
  tags: string[];
};

type CrmProjectsPageResponse = {
  status: 'success';
  data: CrmProject[];
  pagination: PublicProjectsPagination;
};

type CrmSectionedProjectsResponse = {
  status: 'success';
  sections: Record<ProjectHubSection, Omit<CrmProjectsPageResponse, 'status'>>;
};

type CrmProjectResponse = {
  status: 'success';
  project: CrmProject;
};

const CRM_REQUEST_TIMEOUT_MS = 5000;

class CrmRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

const fallbackProjectsBySection: Record<ProjectHubSection, ProjectType[]> = {
  personal: PERSONAL_PROJECTS,
  landing: LANDING_PAGES,
  tests: TESTS_AND_STUDIES,
};

const STACK_FROM_CRM: Record<string, StackType> = {
  backend: '@BACKEND',
  design: '@DESIGN',
  devops: '@DEVOPS',
  frontend: '@FRONTEND',
  fullstack: '@FULLSTACK',
  mobile: '@MOBILE',
  others: '@OTHERS',
};

const REPOSITORY_FROM_CRM: Record<string, RepositoryType> = {
  private: '@PRIVATE',
  public: '@PUBLIC',
};

const STACK_LABEL: Record<StackType, string> = {
  '@FRONTEND': 'Frontend',
  '@BACKEND': 'Backend',
  '@FULLSTACK': 'Fullstack',
  '@MOBILE': 'Mobile',
  '@DESIGN': 'Design',
  '@DEVOPS': 'DevOps',
  '@OTHERS': 'Outros',
};

const SECTION_BACK: Record<ProjectHubSection, { href: string; label: string }> =
  {
    personal: {
      href: '/projects/personal',
      label: 'Voltar para Projetos Pessoais',
    },
    landing: { href: '/projects/landing', label: 'Voltar para Landing Pages' },
    tests: { href: '/projects/tests', label: 'Voltar para Testes e Estudos' },
  };

export const PROJECT_SECTION_CONTENT: Record<
  ProjectHubSection,
  {
    description: string;
    homeId: string;
    label: string;
    title: string;
  }
> = {
  personal: {
    description:
      'Projetos desenvolvidos por iniciativa própria, explorando novas tecnologias e solucionando problemas do dia a dia.',
    homeId: 'projetos-pessoais',
    label: 'Projetos Pessoais',
    title: 'Projetos Pessoais',
  },
  landing: {
    description:
      'Sites institucionais e landing pages desenvolvidos para clientes, focando em conversão e experiência do usuário.',
    homeId: 'landing-pages',
    label: 'Landing Pages',
    title: 'Landing Pages',
  },
  tests: {
    description:
      'Projetos desenvolvidos para testes técnicos e estudos de novas tecnologias, demonstrando capacidade de adaptação e aprendizado.',
    homeId: 'testes-e-estudos',
    label: 'Testes e Estudos',
    title: 'Testes e Estudos',
  },
};

export const PROJECT_SECTIONS: ProjectHubSection[] = [
  'personal',
  'landing',
  'tests',
];

export async function fetchSectionedProjects(
  pageSize = 3,
): Promise<SectionedProjects> {
  try {
    const payload = await fetchCrm<CrmSectionedProjectsResponse>(
      `/api/public/v1/projects?groupBy=section&page=1&pageSize=${pageSize}`,
    );

    return PROJECT_SECTIONS.reduce((sections, section) => {
      const sectionPage = payload.sections[section];
      sections[section] = {
        data: sectionPage.data.map(toProjectType),
        pagination: sectionPage.pagination,
      };

      return sections;
    }, {} as SectionedProjects);
  } catch {
    return getFallbackSectionedProjects(pageSize);
  }
}

export async function fetchProjectsBySection({
  page,
  pageSize,
  section,
}: {
  page: number;
  pageSize: number;
  section: ProjectHubSection;
}): Promise<PublicProjectsPage> {
  try {
    const payload = await fetchCrm<CrmProjectsPageResponse>(
      `/api/public/v1/projects?section=${section}&page=${page}&pageSize=${pageSize}`,
    );

    return {
      data: payload.data.map(toProjectType),
      pagination: payload.pagination,
    };
  } catch {
    return paginateFallbackProjects(
      fallbackProjectsBySection[section],
      page,
      pageSize,
    );
  }
}

export async function fetchProjectBySlug(
  slug: string,
): Promise<ProjectType | undefined> {
  try {
    const payload = await fetchCrm<CrmProjectResponse>(
      `/api/public/v1/projects/${encodeURIComponent(slug)}`,
    );

    return toProjectType(payload.project);
  } catch (error) {
    if (error instanceof CrmRequestError && error.status === 404) {
      return undefined;
    }

    return getFallbackProjectBySlug(slug);
  }
}

export function getAllProjects(): ProjectType[] {
  return [...PERSONAL_PROJECTS, ...LANDING_PAGES, ...TESTS_AND_STUDIES];
}

function getFallbackProjectBySlug(slug: string): ProjectType | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getStackLabel(stack: StackType): string {
  return STACK_LABEL[stack];
}

export function getBackLinkForSection(section: ProjectHubSection): {
  href: string;
  label: string;
} {
  return SECTION_BACK[section];
}

function toProjectType(project: CrmProject): ProjectType {
  const repositoryType = REPOSITORY_FROM_CRM[project.repository.type];

  return {
    slug: project.slug,
    title: project.title,
    subtitle: project.subtitle,
    stack: STACK_FROM_CRM[project.stack] ?? '@OTHERS',
    description: project.description,
    problem: project.problem,
    solution: project.solution,
    image: project.image,
    logo: project.logo,
    deploy: project.deploy,
    repository:
      repositoryType === '@PUBLIC' && project.repository.link
        ? { type: '@PUBLIC', link: project.repository.link }
        : { type: '@PRIVATE', link: null },
    tags: project.tags as Tags[],
    section: project.section,
  };
}

async function fetchCrm<T>(path: string): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_CRM_API_URL?.replace(/\/$/, '');

  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_CRM_API_URL is not configured.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CRM_REQUEST_TIMEOUT_MS);

  let response: Response;

  try {
    response = await fetch(`${baseUrl}${path}`, {
      next: { revalidate: 60 },
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new CrmRequestError('CRM projects request timed out.');
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    throw new CrmRequestError('CRM projects request failed.', response.status);
  }

  return response.json() as Promise<T>;
}

function getFallbackSectionedProjects(pageSize: number): SectionedProjects {
  return PROJECT_SECTIONS.reduce((sections, section) => {
    sections[section] = paginateFallbackProjects(
      fallbackProjectsBySection[section],
      1,
      pageSize,
    );

    return sections;
  }, {} as SectionedProjects);
}

function paginateFallbackProjects(
  projects: ProjectType[],
  page: number,
  pageSize: number,
): PublicProjectsPage {
  const total = projects.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    data: projects.slice(start, start + pageSize),
    pagination: {
      page: currentPage,
      pageSize,
      total,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

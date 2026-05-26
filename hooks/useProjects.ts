'use client';

import { useQuery } from '@tanstack/react-query';
import type { ProjectHubSection } from '@/constants/projects/types';
import { fetchProjectsBySection, fetchSectionedProjects } from '@/lib/projects';

const projectsQueryKeys = {
  all: ['projects'] as const,
  section: (section: ProjectHubSection, page: number, pageSize: number) =>
    [...projectsQueryKeys.all, 'section', section, page, pageSize] as const,
  sectioned: (pageSize: number) =>
    [...projectsQueryKeys.all, 'sectioned', pageSize] as const,
};

export function useSectionedProjects(pageSize = 3) {
  return useQuery({
    queryKey: projectsQueryKeys.sectioned(pageSize),
    queryFn: () => fetchSectionedProjects(pageSize),
  });
}

export function useProjectsBySection({
  page,
  pageSize,
  section,
}: {
  page: number;
  pageSize: number;
  section: ProjectHubSection;
}) {
  return useQuery({
    queryKey: projectsQueryKeys.section(section, page, pageSize),
    queryFn: () => fetchProjectsBySection({ page, pageSize, section }),
  });
}

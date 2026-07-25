'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchPublicResumes } from '@/lib/resumes';

const resumeQueryKeys = {
  public: ['resumes', 'public'] as const,
};

export function usePublicResumes() {
  return useQuery({
    queryKey: resumeQueryKeys.public,
    queryFn: fetchPublicResumes,
    retry: 1,
    staleTime: 60_000,
  });
}

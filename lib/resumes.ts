export const RESUME_LOCALES = ['pt-BR', 'en'] as const;
export const RESUME_FORMATS = ['pdf', 'docx'] as const;

export type ResumeLocale = (typeof RESUME_LOCALES)[number];
export type ResumeFormat = (typeof RESUME_FORMATS)[number];

export interface PublicResumeAsset {
  id: string;
  locale: ResumeLocale;
  format: ResumeFormat;
  title: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  downloadUrl: string;
  updatedAt: string;
}

export type PublicResumeLookup = Record<
  ResumeLocale,
  Partial<Record<ResumeFormat, PublicResumeAsset>>
>;

interface PublicResumesResponse {
  status: 'success';
  data: PublicResumeAsset[];
}

const CRM_REQUEST_TIMEOUT_MS = 5000;

class CrmResumeRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly cause?: unknown,
  ) {
    super(message);
  }
}

export async function fetchPublicResumes(): Promise<PublicResumeLookup> {
  const baseUrl = process.env.NEXT_PUBLIC_CRM_API_URL?.replace(/\/$/, '');

  if (!baseUrl) {
    throw new CrmResumeRequestError(
      'NEXT_PUBLIC_CRM_API_URL is not configured.',
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CRM_REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${baseUrl}/api/public/v1/resumes`, {
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new CrmResumeRequestError(
        'CRM resumes request failed.',
        response.status,
      );
    }

    const payload: unknown = await response.json();
    return buildPublicResumeLookup(parsePublicResumesResponse(payload).data);
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new CrmResumeRequestError(
        'CRM resumes request timed out.',
        undefined,
        error,
      );
    }

    if (error instanceof CrmResumeRequestError) {
      throw error;
    }

    throw new CrmResumeRequestError(
      'CRM resumes request failed.',
      undefined,
      error,
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function parsePublicResumesResponse(
  payload: unknown,
): PublicResumesResponse {
  if (
    !isRecord(payload) ||
    payload.status !== 'success' ||
    !Array.isArray(payload.data) ||
    !payload.data.every(isPublicResumeAsset)
  ) {
    throw new CrmResumeRequestError('CRM resumes response is invalid.');
  }

  return {
    status: 'success',
    data: payload.data,
  };
}

export function buildPublicResumeLookup(
  resumes: PublicResumeAsset[],
): PublicResumeLookup {
  const lookup: PublicResumeLookup = {
    'pt-BR': {},
    en: {},
  };

  for (const resume of resumes) {
    const current = lookup[resume.locale][resume.format];
    if (
      !current ||
      Date.parse(resume.updatedAt) > Date.parse(current.updatedAt)
    ) {
      lookup[resume.locale][resume.format] = resume;
    }
  }

  return lookup;
}

function isPublicResumeAsset(value: unknown): value is PublicResumeAsset {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    isResumeLocale(value.locale) &&
    isResumeFormat(value.format) &&
    typeof value.title === 'string' &&
    typeof value.fileName === 'string' &&
    typeof value.mimeType === 'string' &&
    typeof value.sizeBytes === 'number' &&
    Number.isSafeInteger(value.sizeBytes) &&
    value.sizeBytes > 0 &&
    isHttpUrl(value.downloadUrl) &&
    typeof value.updatedAt === 'string' &&
    !Number.isNaN(Date.parse(value.updatedAt))
  );
}

function isResumeLocale(value: unknown): value is ResumeLocale {
  return RESUME_LOCALES.includes(value as ResumeLocale);
}

function isResumeFormat(value: unknown): value is ResumeFormat {
  return RESUME_FORMATS.includes(value as ResumeFormat);
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

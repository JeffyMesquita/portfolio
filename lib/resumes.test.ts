import { describe, expect, it } from 'vitest';
import {
  buildPublicResumeLookup,
  parsePublicResumesResponse,
  type PublicResumeAsset,
} from './resumes';

describe('public resumes client', () => {
  it('parses all four locale and format variants', () => {
    const data = [
      resume('pt-pdf', 'pt-BR', 'pdf'),
      resume('pt-docx', 'pt-BR', 'docx'),
      resume('en-pdf', 'en', 'pdf'),
      resume('en-docx', 'en', 'docx'),
    ];

    expect(
      parsePublicResumesResponse({ status: 'success', data }).data,
    ).toEqual(data);
  });

  it('maps resumes by locale and format', () => {
    const lookup = buildPublicResumeLookup([
      resume('pt-pdf', 'pt-BR', 'pdf'),
      resume('en-docx', 'en', 'docx'),
    ]);

    expect(lookup['pt-BR'].pdf?.id).toBe('pt-pdf');
    expect(lookup.en.docx?.id).toBe('en-docx');
    expect(lookup['pt-BR'].docx).toBeUndefined();
    expect(lookup.en.pdf).toBeUndefined();
  });

  it('keeps the newest API item when a variant is duplicated', () => {
    const lookup = buildPublicResumeLookup([
      {
        ...resume('older', 'pt-BR', 'pdf'),
        updatedAt: '2026-07-24T00:00:00.000Z',
      },
      {
        ...resume('newest', 'pt-BR', 'pdf'),
        updatedAt: '2026-07-25T00:00:00.000Z',
      },
      {
        ...resume('oldest', 'pt-BR', 'pdf'),
        updatedAt: '2026-07-23T00:00:00.000Z',
      },
    ]);

    expect(lookup['pt-BR'].pdf?.id).toBe('newest');
  });

  it.each([
    null,
    {},
    { status: 'error', data: [] },
    { status: 'success', data: null },
    {
      status: 'success',
      data: [{ ...resume('invalid', 'pt-BR', 'pdf'), downloadUrl: 'invalid' }],
    },
    {
      status: 'success',
      data: [{ ...resume('invalid', 'pt-BR', 'pdf'), sizeBytes: 0 }],
    },
    {
      status: 'success',
      data: [{ ...resume('invalid', 'pt-BR', 'pdf'), updatedAt: 'invalid' }],
    },
  ])('rejects an invalid API response', (payload) => {
    expect(() => parsePublicResumesResponse(payload)).toThrow(
      'CRM resumes response is invalid.',
    );
  });
});

function resume(
  id: string,
  locale: PublicResumeAsset['locale'],
  format: PublicResumeAsset['format'],
): PublicResumeAsset {
  return {
    id,
    locale,
    format,
    title: `Resume ${locale} ${format}`,
    fileName: `${id}.${format}`,
    mimeType:
      format === 'pdf'
        ? 'application/pdf'
        : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    sizeBytes: 1024,
    downloadUrl: `https://crm.example/api/public/v1/resumes/${id}/download`,
    updatedAt: '2026-07-25T00:00:00.000Z',
  };
}

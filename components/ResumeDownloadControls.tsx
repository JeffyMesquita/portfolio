'use client';

import { useState } from 'react';
import { Download, LoaderCircle } from 'lucide-react';
import { usePublicResumes } from '@/hooks/useResumes';
import type {
  PublicResumeAsset,
  ResumeFormat,
  ResumeLocale,
} from '@/lib/resumes';

const localeOptions = [
  { label: 'PT', value: 'pt-BR' },
  { label: 'EN', value: 'en' },
] satisfies Array<{ label: string; value: ResumeLocale }>;

const formatLabels: Record<ResumeFormat, string> = {
  pdf: 'PDF',
  docx: 'DOCX',
};

const formatStyles: Record<ResumeFormat, string> = {
  pdf: 'border-red-600 bg-red-950/40 hover:bg-red-700',
  docx: 'border-green-600 bg-green-950/40 hover:bg-green-700',
};

export function ResumeDownloadControls() {
  const [locale, setLocale] = useState<ResumeLocale>('pt-BR');
  const { data, isError, isLoading } = usePublicResumes();
  const selectedResumes = data?.[locale];

  return (
    <div className="flex min-h-[3.25rem] flex-col justify-center gap-1">
      <div className="flex flex-wrap items-center gap-2">
        <div
          className="inline-flex h-8 items-center rounded-lg border border-blue-700/60 bg-blue-950/50 p-0.5"
          role="group"
          aria-label={'Idioma do curr\u00edculo'}
        >
          {localeOptions.map((option) => {
            const isSelected = option.value === locale;

            return (
              <button
                key={option.value}
                type="button"
                className={`h-7 min-w-9 rounded-md px-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-900/80 hover:text-white'
                }`}
                aria-pressed={isSelected}
                onClick={() => setLocale(option.value)}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {(['pdf', 'docx'] as const).map((format) => (
          <ResumeDownloadButton
            key={format}
            asset={selectedResumes?.[format]}
            format={format}
            isLoading={isLoading}
            locale={locale}
          />
        ))}
      </div>

      <p
        className="min-h-4 text-[11px] leading-4 text-red-300"
        aria-live="polite"
      >
        {isError ? 'Curr\u00edculos indispon\u00edveis no momento.' : ''}
      </p>
    </div>
  );
}

interface ResumeDownloadButtonProps {
  asset?: PublicResumeAsset;
  format: ResumeFormat;
  isLoading: boolean;
  locale: ResumeLocale;
}

function ResumeDownloadButton({
  asset,
  format,
  isLoading,
  locale,
}: ResumeDownloadButtonProps) {
  const label = formatLabels[format];
  const localeLabel = locale === 'pt-BR' ? 'portugu\u00eas' : 'ingl\u00eas';
  const className = `inline-flex h-8 min-w-[4.5rem] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border-[0.5px] px-2.5 text-xs transition duration-150 ease-in sm:gap-2 sm:px-3 sm:text-sm ${formatStyles[format]}`;

  if (asset) {
    return (
      <a
        href={asset.downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${className} hover:text-white`}
        aria-label={`Baixar curr\u00edculo em ${localeLabel}, formato ${label}`}
      >
        <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span
      className={`${className} cursor-not-allowed opacity-45`}
      aria-disabled="true"
      aria-label={
        isLoading
          ? `Carregando curr\u00edculo em ${localeLabel}, formato ${label}`
          : `Curr\u00edculo em ${localeLabel}, formato ${label} indispon\u00edvel`
      }
    >
      {isLoading ? (
        <LoaderCircle
          className="h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4"
          aria-hidden="true"
        />
      ) : (
        <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}

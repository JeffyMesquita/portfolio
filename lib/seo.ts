import type { ProjectType } from '../constants/projects/types';
import { SERVICE_FAQS, SERVICE_OFFERINGS } from '../constants/services';

export const SITE_URL = 'https://jeffymesquita.dev';
export const SITE_NAME = 'Jeferson Mesquita';
export const PERSON_ID = `${SITE_URL}/#person`;
export const SITE_DESCRIPTION =
  'Jeferson Mesquita é engenheiro de software em Bebedouro, SP. Criação de sites, landing pages, sistemas web e aplicativos para empresas e profissionais.';

const SOCIAL_PROFILES = [
  'https://www.linkedin.com/in/jeffymesquita/',
  'https://github.com/JeffyMesquita',
  'https://www.instagram.com/jeferson.mesquita/',
];

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_NAME,
        givenName: 'Jeferson',
        familyName: 'Mesquita',
        alternateName: 'Jeffy Mesquita',
        jobTitle: 'Engenheiro de Software',
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: absoluteUrl('/me.png'),
        sameAs: SOCIAL_PROFILES,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bebedouro',
          addressRegion: 'São Paulo',
          addressCountry: 'BR',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'Sys House',
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Centro Universitário Unifafibe',
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'Faculdade Anhanguera',
          },
        ],
        knowsAbout: [
          'Engenharia de software',
          'Desenvolvimento full stack',
          'Criação de sites',
          'Landing pages',
          'Sistemas web',
          'Aplicativos mobile',
          'React',
          'Next.js',
          'TypeScript',
          'Node.js',
          'C#',
          'Delphi',
          'SQL Server',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: `Portfólio de ${SITE_NAME}`,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'pt-BR',
        author: { '@id': PERSON_ID },
      },
    ],
  };
}

export function getProfilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile-page`,
    name: `Jeferson Mesquita — Engenheiro de Software`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    inLanguage: 'pt-BR',
    dateModified: '2026-08-07',
    mainEntity: { '@id': PERSON_ID },
  };
}

export function getServicesPageJsonLd() {
  const pageUrl = absoluteUrl('/servicos');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: 'Criação de sites, landing pages, sistemas e aplicativos',
        description:
          'Serviços de desenvolvimento de software oferecidos por Jeferson Mesquita em Bebedouro, SP, com atendimento remoto no Brasil.',
        url: pageUrl,
        inLanguage: 'pt-BR',
        about: { '@id': PERSON_ID },
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#services`,
        name: 'Serviços de desenvolvimento de software',
        itemListElement: SERVICE_OFFERINGS.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            provider: { '@id': PERSON_ID },
            areaServed: [
              { '@type': 'City', name: 'Bebedouro' },
              { '@type': 'Country', name: 'Brasil' },
            ],
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: SERVICE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Serviços',
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function getProjectJsonLd(project: ProjectType) {
  const pageUrl = absoluteUrl(`/projects/${project.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.subtitle,
    url: pageUrl,
    image: absoluteUrl(project.image),
    author: { '@id': PERSON_ID },
    programmingLanguage: project.tags,
    ...(project.repository.type === '@PUBLIC'
      ? { codeRepository: project.repository.link }
      : {}),
    ...(project.deploy ? { sameAs: [project.deploy] } : {}),
  };
}

import { LANDING_PAGES } from '../constants/projects/landing-pages';
import { PERSONAL_PROJECTS } from '../constants/projects/personal-projects';
import { SERVICE_FAQS } from '../constants/services';
import { getAllProjects } from './projects';
import {
  absoluteUrl,
  getProjectJsonLd,
  getServicesPageJsonLd,
  getSiteJsonLd,
  serializeJsonLd,
  SITE_URL,
} from './seo';
import { describe, expect, it } from 'vitest';
import sitemap from '../app/sitemap';

describe('SEO foundations', () => {
  it('builds canonical absolute URLs', () => {
    expect(absoluteUrl('/servicos')).toBe(`${SITE_URL}/servicos`);
    expect(absoluteUrl('https://example.com/page')).toBe(
      'https://example.com/page',
    );
  });

  it('escapes HTML openings in JSON-LD payloads', () => {
    expect(serializeJsonLd({ value: '</script>' })).toContain(
      '\\u003c/script>',
    );
  });

  it('describes the portfolio owner as a person and website author', () => {
    const graph = getSiteJsonLd()['@graph'];

    expect(graph).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          '@type': 'Person',
          name: 'Jeferson Mesquita',
          jobTitle: 'Engenheiro de Software',
        }),
        expect.objectContaining({
          '@type': 'WebSite',
          author: { '@id': `${SITE_URL}/#person` },
        }),
      ]),
    );
  });

  it('keeps visible service FAQs aligned with FAQPage schema', () => {
    const graph = getServicesPageJsonLd()['@graph'];
    const faqPage = graph.find((item) => item['@type'] === 'FAQPage');

    expect(faqPage).toBeDefined();
    expect('mainEntity' in faqPage! ? faqPage.mainEntity : []).toHaveLength(
      SERVICE_FAQS.length,
    );
  });

  it('publishes repositories only for public projects', () => {
    expect(getProjectJsonLd(PERSONAL_PROJECTS[0])).toHaveProperty(
      'codeRepository',
      PERSONAL_PROJECTS[0].repository.type === '@PUBLIC'
        ? PERSONAL_PROJECTS[0].repository.link
        : undefined,
    );
    expect(getProjectJsonLd(LANDING_PAGES[0])).not.toHaveProperty(
      'codeRepository',
    );
  });

  it('includes services, hubs and every static project in the sitemap', () => {
    const entries = sitemap();
    const urls = entries.map(({ url }) => url);

    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toEqual(
      expect.arrayContaining([
        `${SITE_URL}/servicos`,
        `${SITE_URL}/projects/personal`,
        `${SITE_URL}/projects/landing`,
        `${SITE_URL}/projects/tests`,
        ...getAllProjects().map(({ slug }) => `${SITE_URL}/projects/${slug}`),
      ]),
    );
  });
});

export default async function sitemap() {
  const baseUrl = 'https://jeffymesquita.dev';
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now },
    { url: `${baseUrl}/politica-de-privacidade`, lastModified: now },
  ];
}

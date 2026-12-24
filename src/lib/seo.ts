import { ORG_NAME, SITE_TITLE } from '../consts';

export const organizationId = 'https://martianrover.com/#organization';

// Prevent content from terminating the surrounding script element.
export const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

export function siteSchema(
  url: URL,
  title: string,
  description: string,
  published?: Date,
  headline?: string,
) {
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: ORG_NAME,
      url: 'https://martianrover.com/',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://martianrover.com/#website',
      name: SITE_TITLE,
      url: 'https://martianrover.com/',
      publisher: { '@id': organizationId },
    },
  ];

  if (url.pathname === '/') {
    graph.push({
      '@type': 'Service',
      name: 'AI software consulting',
      serviceType: 'Software consulting for apps and websites built with coding agents',
      description,
      provider: { '@id': organizationId },
      url: url.href,
    });
  }
  if (url.pathname === '/contact/' || url.pathname === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      url: url.href,
      name: title,
      description,
      about: { '@id': organizationId },
    });
  }
  if (published) {
    graph.push({
      '@type': 'Article',
      headline: headline ?? title,
      url: url.href,
      description,
      datePublished: published.toISOString(),
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
      mainEntityOfPage: url.href,
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

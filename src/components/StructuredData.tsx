import type { Schema } from '../types/schema';

export function JsonLd({ data }: { data: Schema }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getOrganizationSchema(): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VANTAIR',
    url: 'https://vantair.io',
    logo: 'https://vantair.io/logo.png',
    description:
      'AI-native intelligence layer that reads, interprets, and translates on-chain activity into clear insight.',
    sameAs: [
      'https://twitter.com/vantair',
      'https://github.com/vantair',
    ],
  };
}

export function getWebSiteSchema(): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'VANTAIR',
    url: 'https://vantair.io',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://vantair.io/docs?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getFAQSchema(
  faqs: { question: string; answer: string }[]
): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

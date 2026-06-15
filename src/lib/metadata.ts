import type { Metadata } from 'next';

export function getPageMetadata(
  page: 'technology' | 'ai-engine' | 'ecosystem' | 'docs' | 'about' | 'app'
): Metadata {
  const pages: Record<typeof page, Metadata> = {
    technology: {
      title: 'Technology',
      description:
        'VANTAIR\'s technical architecture — six layers of on-chain intelligence. Real-time data ingestion, signal processing, risk modeling, and multi-chain context.',
      openGraph: {
        title: 'Technology | VANTAIR',
        description:
          'Six layers of on-chain intelligence. Real-time data ingestion, signal processing, risk modeling, and multi-chain context.',
      },
    },
    'ai-engine': {
      title: 'AI Engine',
      description:
        'Six interconnected modules that transform raw on-chain data into human-readable insight. Signal Engine, Intent Layer, Risk Memory, Context Graph, Autonomous Briefing, and Model Boundaries.',
      openGraph: {
        title: 'AI Engine | VANTAIR',
        description:
          'Six interconnected modules that transform raw on-chain data into human-readable insight.',
      },
    },
    ecosystem: {
      title: 'Ecosystem',
      description:
        'VANTAIR serves operators across the digital value ecosystem. Wallet intelligence, DAO intelligence, treasury monitoring, risk analysis, portfolio context, and developer API.',
      openGraph: {
        title: 'Ecosystem | VANTAIR',
        description:
          'One intelligence layer. Many surfaces of value. Wallet intelligence, DAO intelligence, treasury monitoring, and more.',
      },
    },
    docs: {
      title: 'Documentation',
      description:
        'Everything you need to understand, integrate, and build on VANTAIR. Getting started, core concepts, API reference, and integration guides.',
      openGraph: {
        title: 'Documentation | VANTAIR',
        description:
          'Everything you need to understand, integrate, and build on VANTAIR.',
      },
    },
    about: {
      title: 'About',
      description:
        'VANTAIR was founded on a simple premise: the next era of digital value needs an intelligence layer, not another dashboard. Built for the age of invisible markets.',
      openGraph: {
        title: 'About | VANTAIR',
        description:
          'Built for the age of invisible markets. The intelligence beneath digital value.',
      },
    },
    app: {
      title: 'Dashboard',
      description: 'VANTAIR Intelligence Terminal — your on-chain command center.',
      openGraph: {
        title: 'Dashboard | VANTAIR',
        description: 'VANTAIR Intelligence Terminal — your on-chain command center.',
      },
    },
  };

  return pages[page];
}

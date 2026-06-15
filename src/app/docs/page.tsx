export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const docSections = [
  {
    title: 'Getting Started',
    items: [
      { label: 'What is VANTAIR?', href: '#' },
      { label: 'Connect Your Wallet', href: '#' },
      { label: 'Your First Query', href: '#' },
      { label: 'Understanding Risk Scores', href: '#' },
    ],
  },
  {
    title: 'Core Concepts',
    items: [
      { label: 'Signal Engine', href: '#' },
      { label: 'Risk Memory', href: '#' },
      { label: 'Context Graph', href: '#' },
      { label: 'Autonomous Briefing', href: '#' },
    ],
  },
  {
    title: 'API Reference',
    items: [
      { label: 'Authentication', href: '#' },
      { label: 'Query Endpoint', href: '#' },
      { label: 'Risk Scoring API', href: '#' },
      { label: 'Webhook Events', href: '#' },
    ],
  },
  {
    title: 'Integration Guide',
    items: [
      { label: 'SDK Installation', href: '#' },
      { label: 'React Integration', href: '#' },
      { label: 'Python SDK', href: '#' },
      { label: 'Webhook Setup', href: '#' },
    ],
  },
  {
    title: 'FAQ',
    items: [
      { label: 'How does VANTAIR read on-chain data?', href: '#' },
      { label: 'What chains are supported?', href: '#' },
      { label: 'Is my wallet data private?', href: '#' },
      { label: 'How accurate are risk scores?', href: '#' },
    ],
  },
];

export default function DocsPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-16">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              Documentation
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Build with<br />
              <span className="text-gradient-amber">intelligence.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              Everything you need to understand, integrate, and build on VANTAIR.
            </p>
          </div>

          {/* Search bar */}
          <div className="mb-16">
            <div className="glass-panel rounded-xl px-5 py-4 flex items-center gap-3 border border-white/5">
              <span className="text-smoked text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search documentation…"
                className="flex-1 bg-transparent text-ivory text-sm outline-none placeholder:text-white/20"
              />
              <span className="text-xs text-smoked/40 font-mono">⌘K</span>
            </div>
          </div>

          {/* Doc sections grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {docSections.map((section) => (
              <div key={section.title} className="glass-panel rounded-2xl p-6">
                <h3 className="font-display font-semibold text-ivory mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-sm text-smoked hover:text-amber transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* SDK Example */}
          <div className="mt-20">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-6">
              Quick Start
            </h2>
            <div className="glass-panel rounded-2xl p-6 md:p-8 font-mono text-sm">
              <pre className="text-smoked overflow-x-auto">
{`import { Vantair } from '@vantair/sdk';

const client = new Vantair({
  apiKey: process.env.VANTAIR_API_KEY,
});

// Query portfolio risk
const briefing = await client.query({
  type: 'portfolio_risk',
  wallet: '0x...',
  timeframe: '7d',
});

console.log(briefing.summary);
// "Three shifts detected. Liquidity concentration increased..."`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

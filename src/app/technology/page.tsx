export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const architectureLayers = [
  {
    num: 'I',
    title: 'Data Ingestion',
    desc: 'Real-time ingestion across EVM chains, Solana, and L2s. Normalized into a unified schema for signal processing.',
    status: 'Active',
    color: 'amber',
  },
  {
    num: 'II',
    title: 'Signal Processing',
    desc: 'Anomaly detection, pattern recognition, and behavioral analysis. Filters noise from meaningful on-chain events.',
    status: 'Active',
    color: 'amber',
  },
  {
    num: 'III',
    title: 'Risk Modeling',
    desc: 'Temporal risk models that evolve with market conditions. Tracks concentration, exposure shifts, and behavioral anomalies.',
    status: 'Active',
    color: 'mint',
  },
  {
    num: 'IV',
    title: 'Governance Interpretation',
    desc: 'Reads governance proposals, voting patterns, and quorum dynamics. Detects unusual activity before it becomes mainstream.',
    status: 'Beta',
    color: 'mint',
  },
  {
    num: 'V',
    title: 'Context Graph',
    desc: 'Connects wallets, protocols, liquidity pools, and governance into a unified relationship map.',
    status: 'Beta',
    color: 'mint',
  },
  {
    num: 'VI',
    title: 'Security Assumptions',
    desc: 'Zero-knowledge proof verification, adversarial resistance testing, and permission-bounded execution.',
    status: 'Active',
    color: 'rose',
  },
];

const colorMap: Record<string, { text: string; bg: string; border: string }> = {
  amber: { text: 'text-amber', bg: 'bg-amber/10', border: 'border-amber/20' },
  mint: { text: 'text-mint', bg: 'bg-mint/10', border: 'border-mint/20' },
  rose: { text: 'text-rose', bg: 'bg-rose/10', border: 'border-rose/20' },
};

export default function TechnologyPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-20">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              Technology
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Architecture designed for<br />
              <span className="text-gradient-amber">machine interpretation.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              VANTAIR&apos;s technical infrastructure is built to ingest, process, and
              translate on-chain data into structured intelligence.
            </p>
          </div>

          {/* Architecture Overview */}
          <div className="mb-24">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8">
              Architecture Layers
            </h2>
            <div className="space-y-4">
              {architectureLayers.map((layer) => {
                const colors = colorMap[layer.color];
                return (
                  <div
                    key={layer.num}
                    className={`glass-panel rounded-2xl p-6 md:p-8 border ${colors.border}`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                      <div className="flex items-center gap-4 md:w-48 flex-shrink-0">
                        <span className={`text-3xl font-display font-bold ${colors.text}`}>
                          {layer.num}
                        </span>
                        <span className={`text-xs font-mono ${colors.text} ${colors.bg} px-3 py-1 rounded-full`}>
                          {layer.status}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-ivory mb-2">
                          {layer.title}
                        </h3>
                        <p className="text-sm text-smoked leading-relaxed">
                          {layer.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Multi-chain */}
          <div className="glass-panel rounded-2xl p-8 md:p-12 mb-24">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-6">
              Multi-Chain Context
            </h2>
            <h3 className="font-display text-2xl font-bold text-ivory mb-4">
              One lens. Multiple chains.
            </h3>
            <p className="text-smoked leading-relaxed max-w-2xl mb-8">
              VANTAIR reads across Ethereum, Solana, and major L2s. Each chain contributes
              its own signal signature. The intelligence layer normalizes these into a
              unified context graph.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Ethereum', 'Solana', 'Arbitrum', 'Base', 'Optimism', 'Polygon'].map((chain) => (
                <span
                  key={chain}
                  className="px-4 py-2 glass-panel rounded-lg text-sm text-smoked"
                >
                  {chain}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="/docs"
              className="inline-flex px-8 py-4 bg-amber text-obsidian font-semibold rounded-xl hover:brightness-110 transition-all"
            >
              Read Documentation
            </a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

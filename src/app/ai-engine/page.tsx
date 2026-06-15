export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const engineModules = [
  {
    num: 'I',
    title: 'Signal Engine',
    desc: 'The continuous ingestion layer. Reads on-chain activity across multiple blockchains in real time. Normalizes raw transactions into structured events, identifies anomalies, and generates the first layer of signal data.',
    details: [
      'Multi-chain event ingestion (EVM + Solana)',
      'Real-time anomaly detection',
      'Liquidity movement tracking',
      'Governance activity monitoring',
      'Wallet behavior classification',
    ],
  },
  {
    num: 'II',
    title: 'Intent Layer',
    desc: 'Understands what the user is trying to accomplish. Maps queries to intelligence domains. Adapts response depth based on context.',
    details: [
      'Natural language query parsing',
      'Intent classification across 12 domains',
      'Context-aware response structuring',
      'Learning from user interaction patterns',
    ],
  },
  {
    num: 'III',
    title: 'Risk Memory',
    desc: 'A temporal risk model that evolves over time. Tracks concentration shifts, behavioral anomalies, and pattern recurrence.',
    details: [
      'Concentration risk tracking',
      'Behavioral anomaly detection',
      'Temporal risk scoring',
      'Cross-protocol exposure mapping',
    ],
  },
  {
    num: 'IV',
    title: 'Context Graph',
    desc: 'Connects entities — wallets, protocols, governance, liquidity — into a navigable relationship map.',
    details: [
      'Entity resolution across chains',
      'Relationship strength scoring',
      'Temporal edge weighting',
      'Subgraph extraction for queries',
    ],
  },
  {
    num: 'V',
    title: 'Autonomous Briefing',
    desc: 'Turns machine interpretation into structured human-readable output. Answers: What changed? Why does it matter? What should I do?',
    details: [
      'Structured signal briefings',
      'Risk scoring with explanation',
      'Action suggestion with trade-offs',
      'Confidence levels on every claim',
    ],
  },
  {
    num: 'VI',
    title: 'Model Boundaries',
    desc: 'Ensures the AI knows what it does not know. Every output includes confidence scores, data source attribution, and known limitations.',
    details: [
      'Confidence scoring on every output',
      'Source attribution for every claim',
      'Explicit uncertainty communication',
      'Human override at every decision point',
    ],
  },
];

export default function AIEnginePage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-20">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              AI Engine
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              The intelligence behind<br />
              <span className="text-gradient-amber">the intelligence.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              Six interconnected modules that transform raw on-chain data into
              human-readable insight with full transparency and verifiable provenance.
            </p>
          </div>

          {/* Modules */}
          <div className="space-y-8">
            {engineModules.map((mod) => (
              <div key={mod.num} className="glass-panel rounded-2xl p-8 md:p-10 border border-white/5">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="lg:w-16 flex-shrink-0">
                    <span className="text-4xl font-display font-bold text-amber/40">
                      {mod.num}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl font-bold text-ivory mb-3">
                      {mod.title}
                    </h3>
                    <p className="text-smoked leading-relaxed mb-6">
                      {mod.desc}
                    </p>
                    <div className="grid md:grid-cols-2 gap-2">
                      {mod.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-smoked/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber/50 flex-shrink-0" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Human Override */}
          <div className="mt-20 glass-panel rounded-2xl p-8 md:p-12 border border-mint/10 text-center">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-mint/60 mb-4">
              Human Override
            </h2>
            <p className="font-display text-2xl font-bold text-ivory mb-4">
              The machine interprets. The human decides.
            </p>
            <p className="text-smoked max-w-xl mx-auto leading-relaxed">
              VANTAIR never executes without permission. Every insight is a suggestion.
              Every suggestion is transparent about its confidence, sources, and limitations.
              You remain in control.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

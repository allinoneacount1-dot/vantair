export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const ecosystemAreas = [
  {
    title: 'Wallet Intelligence',
    desc: 'Track wallet behavior, exposure shifts, and risk changes across chains. Understand what the biggest holders are doing before it becomes public knowledge.',
    color: 'amber',
  },
  {
    title: 'DAO Intelligence',
    desc: 'Read governance activity, proposal impact, and treasury movement. Detect unusual voting patterns. Anticipate decisions before they pass.',
    color: 'mint',
  },
  {
    title: 'Treasury Monitoring',
    desc: 'Monitor concentration risk, volatility exposure, and protocol dependencies. Structure diversified positions with real-time context.',
    color: 'amber',
  },
  {
    title: 'Risk Analysis',
    desc: 'Detect anomalies, behavioral changes, and cascade risks before they materialize. Multi-dimensional risk scoring with temporal context.',
    color: 'rose',
  },
  {
    title: 'Portfolio Context',
    desc: 'Understand exposure, correlations, and hidden dependencies across your holdings. See beyond surface-level diversification.',
    color: 'mint',
  },
  {
    title: 'Developer API',
    desc: 'Build context-aware Web3 products on top of VANTAIR intelligence. Structured APIs for wallet analysis, risk scoring, and signal detection.',
    color: 'amber',
  },
  {
    title: 'Signal Network',
    desc: 'Share and receive structured intelligence across trusted operators. Participate in collective signal discovery without exposing raw data.',
    color: 'rose',
  },
];

const colorMap: Record<string, { text: string; border: string }> = {
  amber: { text: 'text-amber', border: 'border-amber/20' },
  mint: { text: 'text-mint', border: 'border-mint/20' },
  rose: { text: 'text-rose', border: 'border-rose/20' },
};

export default function EcosystemPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-20 text-center mx-auto">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              Ecosystem
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              One intelligence layer.<br />
              <span className="text-gradient-amber">Many surfaces of value.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              VANTAIR serves operators across the digital value ecosystem.
              From individual holders to DAO treasuries.
            </p>
          </div>

          {/* Areas grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
            {ecosystemAreas.map((area) => {
              const colors = colorMap[area.color];
              return (
                <div
                  key={area.title}
                  className={`glass-panel rounded-2xl p-8 border ${colors.border} glass-panel-hover`}
                >
                  <h3 className={`font-display font-bold text-xl mb-3 ${colors.text}`}>
                    {area.title}
                  </h3>
                  <p className="text-sm text-smoked leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Partner integrations */}
          <div className="text-center">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8">
              Partner Integrations
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
              {['Helius', 'Alchemy', 'QuickNode', 'The Graph', 'Chainlink', 'Pyth'].map((partner) => (
                <div
                  key={partner}
                  className="px-6 py-3 glass-panel rounded-xl text-sm text-smoked"
                >
                  {partner}
                </div>
              ))}
            </div>
            <p className="text-sm text-smoked/60">
              More integrations coming in Phase II.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

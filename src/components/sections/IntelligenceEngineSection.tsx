import GlassCard from '../ui/GlassCard';

const modules = [
  {
    number: 'I',
    title: 'Signal Engine',
    desc: 'Continuously ingests and normalizes on-chain data across multiple chains. Detects anomalies, liquidity shifts, governance movements, and wallet behavior patterns in real time.',
    color: 'amber',
    glow: 'amber' as const,
  },
  {
    number: 'II',
    title: 'Intent Layer',
    desc: 'Understands what users are trying to do before showing the right action. Context-aware interpretation that adapts to each query.',
    color: 'mint',
    glow: 'mint' as const,
  },
  {
    number: 'III',
    title: 'Risk Memory',
    desc: 'Tracks anomalies, repeated patterns, concentration risk, and behavioral changes. Builds a temporal model of risk that evolves with the market.',
    color: 'rose',
    glow: 'rose' as const,
  },
  {
    number: 'IV',
    title: 'Context Graph',
    desc: 'Connects wallets, protocols, governance, liquidity, and time-based events into a unified relationship map.',
    color: 'amber',
    glow: 'amber' as const,
  },
  {
    number: 'V',
    title: 'Autonomous Briefing',
    desc: 'Turns machine interpretation into human-readable intelligence. Structured briefings that answer what changed, why it matters, and what to do.',
    color: 'mint',
    glow: 'mint' as const,
  },
  {
    number: 'VI',
    title: 'Execution Gateway',
    desc: 'Connects insight to guided action with user-defined boundaries. Never acts without permission. Always transparent about intent.',
    color: 'rose',
    glow: 'rose' as const,
  },
];

const colorMap: Record<string, { text: string; border: string; number: string }> = {
  amber: { text: 'text-amber', border: 'border-amber/20 hover:border-amber/40', number: 'text-amber/60' },
  mint: { text: 'text-mint', border: 'border-mint/20 hover:border-mint/40', number: 'text-mint/60' },
  rose: { text: 'text-rose', border: 'border-rose/20 hover:border-rose/40', number: 'text-rose/60' },
};

export default function IntelligenceEngineSection() {
  return (
    <section className="section-pad relative">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            Intelligence Engine
          </span>
        </div>

        <div className="mb-16 max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
            Six layers of machine interpretation.
          </h2>
          <p className="text-lg text-smoked leading-relaxed">
            Each module handles a different dimension of on-chain intelligence.
            Together, they form a complete signal-to-understanding pipeline.
          </p>
        </div>

        {/* Module grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => (
            <GlassCard key={mod.number} hover={true} glow={mod.glow}>
              <div className="flex items-start gap-4">
                <span className={`text-3xl font-display font-bold ${colorMap[mod.color].number} leading-none`}>
                  {mod.number}
                </span>
                <div>
                  <h3 className={`font-display font-semibold text-lg mb-2 ${colorMap[mod.color].text}`}>
                    {mod.title}
                  </h3>
                  <p className="text-sm text-smoked leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Connecting line visual */}
        <div className="mt-12 flex items-center justify-center gap-2 opacity-30">
          {modules.map((mod, i) => (
            <div key={mod.number} className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${mod.color === 'amber' ? 'bg-amber' : mod.color === 'mint' ? 'bg-mint' : 'bg-rose'}`} />
              {i < modules.length - 1 && (
                <div className="w-8 h-px bg-white/10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

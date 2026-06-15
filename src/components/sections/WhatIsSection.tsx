import GlassCard from '../ui/GlassCard';

const principles = [
  {
    title: 'Not a wallet',
    desc: 'VANTAIR does not store or manage assets.',
  },
  {
    title: 'Not an exchange',
    desc: 'VANTAIR does not facilitate trades.',
  },
  {
    title: 'Not a dashboard',
    desc: 'VANTAIR does not just display data.',
  },
  {
    title: 'Not a token',
    desc: 'VANTAIR is not a crypto hype page.',
  },
];

const capabilities = [
  {
    title: 'Reads patterns beneath the surface',
    desc: 'AI models trained to detect signal in on-chain noise.',
    icon: 'radar',
  },
  {
    title: 'Filters noise, detects signals',
    desc: 'Context-aware filtering that learns what matters to you.',
    icon: 'filter',
  },
  {
    title: 'Turns complexity into understanding',
    desc: 'Raw on-chain data translated into human-readable insight.',
    icon: 'brain',
  },
];

export default function WhatIsSection() {
  return (
    <section className="section-pad relative bg-charcoal/30">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            What VANTAIR is
          </span>
        </div>

        <div className="mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6 max-w-3xl">
            A machine interpretation layer for a digital economy that is too fast, too complex, and too noisy for humans to read manually.
          </h2>
          <p className="text-lg text-smoked max-w-2xl leading-relaxed">
            Not to make humans chase the market faster.
            But to help humans see deeper.
          </p>
        </div>

        {/* Not / Is grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* What it is NOT */}
          <div>
            <h3 className="text-xs font-mono tracking-[0.2em] uppercase text-rose/60 mb-6">
              What it is not
            </h3>
            <div className="space-y-3">
              {principles.map((p) => (
                <div
                  key={p.title}
                  className="flex items-start gap-4 text-sm"
                >
                  <span className="text-rose/40 mt-0.5 text-lg">✕</span>
                  <div>
                    <span className="text-ivory/60">{p.title}</span>
                    <span className="text-smoked/50 ml-2">— {p.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What it IS */}
          <div>
            <h3 className="text-xs font-mono tracking-[0.2em] uppercase text-mint/60 mb-6">
              What it is
            </h3>
            <div className="space-y-3">
              {capabilities.map((c) => (
                <GlassCard key={c.title} hover={true} glow="mint">
                  <div className="flex items-start gap-4">
                    <span className="text-mint text-lg">◆</span>
                    <div>
                      <h4 className="text-ivory font-semibold text-sm mb-1">{c.title}</h4>
                      <p className="text-smoked text-xs leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        {/* Emotional hook */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-2xl md:text-3xl font-display text-ivory leading-snug">
            In a digital world that never stops moving,{' '}
            <span className="text-gradient-amber">calm becomes an advantage</span>.
          </p>
          <div className="mt-8 space-y-2 text-sm text-smoked">
            <p>VANTAIR does not shout. VANTAIR observes.</p>
            <p>VANTAIR reads. VANTAIR signals before the world reacts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

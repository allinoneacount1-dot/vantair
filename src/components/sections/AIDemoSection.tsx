import CommandInterface from '../ui/CommandInterface';

export default function AIDemoSection() {
  return (
    <section id="ai-demo" className="section-pad relative bg-charcoal/20">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-mint/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-mint/60">
            Live Preview
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Left: Copy */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
              Ask the market<br />
              <span className="text-gradient-mint">what changed.</span>
            </h2>
            <p className="text-lg text-smoked leading-relaxed mb-6">
              VANTAIR&apos;s intelligence engine can be queried in natural language.
              Ask about wallet movement, portfolio risk, protocol behavior, or governance signals.
            </p>
            <p className="text-sm text-smoked/60 font-mono">
              Try the terminal →
            </p>
          </div>

          {/* Right: Terminal */}
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
            <CommandInterface />
          </div>
        </div>
      </div>
    </section>
  );
}

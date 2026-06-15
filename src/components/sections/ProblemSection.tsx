import GlassCard from '../ui/GlassCard';

const problems = [
  {
    number: '01',
    text: 'Too much data, too little meaning.',
  },
  {
    number: '02',
    text: 'Blockchain transparency does not equal clarity.',
  },
  {
    number: '03',
    text: 'Users forced to become analysts, traders, engineers, and risk managers at the same time.',
  },
  {
    number: '04',
    text: 'Dashboards show activity, not context.',
  },
  {
    number: '05',
    text: 'Risk appears faster than notifications.',
  },
  {
    number: '06',
    text: 'Opportunities disappear before users understand why they matter.',
  },
];

export default function ProblemSection() {
  return (
    <section className="section-pad relative">
      {/* Subtle atmospheric line */}
      <div className="absolute left-1/2 top-0 w-px h-32 bg-gradient-to-b from-transparent via-amber/20 to-transparent -translate-x-1/2" />

      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            The problem
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Narrative */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-6">
              The chain is visible.
              <br />
              <span className="text-smoked">The intelligence is hidden.</span>
            </h2>

            <div className="space-y-4 text-smoked leading-relaxed">
              <p>
                Every day, millions of transactions move across blockchains. Wallets shift.
                Liquidity moves. Governance votes begin. Large holders change positions.
                Smart contracts interact. Risk forms before humans notice it.
              </p>
              <p>
                Blockchain made value visible. But visibility is not understanding.
              </p>
              <p>
                Today, crypto users drown in dashboards, charts, alerts, social threads,
                alpha calls, and market noise. They do not lack data.{' '}
                <span className="text-ivory">They lack interpretation.</span>
              </p>
            </div>
          </div>

          {/* Right: Problem cards */}
          <div className="space-y-3">
            {problems.map((problem) => (
              <div
                key={problem.number}
                className="glass-panel glass-panel-hover rounded-xl px-6 py-4 flex items-center gap-5 transition-all duration-300"
              >
                <span className="text-xs font-mono text-amber/40 flex-shrink-0">
                  {problem.number}
                </span>
                <p className="text-sm text-ivory/80">{problem.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

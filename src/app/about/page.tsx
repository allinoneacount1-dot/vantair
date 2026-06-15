export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-20">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              About
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Built for the age of<br />
              <span className="text-gradient-amber">invisible markets.</span>
            </h1>
          </div>

          {/* Origin Story */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-4">
                Origin
              </h2>
              <h3 className="font-display text-3xl font-bold text-ivory mb-6 leading-tight">
                The chain grew faster than human comprehension.
              </h3>
            </div>
            <div className="space-y-4 text-smoked leading-relaxed">
              <p>
                Blockchain solved the trust problem. It made value transfer transparent,
                verifiable, and permanent. But it created a new problem: comprehensibility.
              </p>
              <p>
                Millions of transactions daily. Thousands of protocols. Hundreds of chains.
                Governance votes, liquidity shifts, whale movements, smart contract interactions —
                all visible, none of it understood.
              </p>
              <p>
                VANTAIR was founded on a simple premise: the next era of digital value
                needs an intelligence layer, not another dashboard.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/5 mb-24" />

          {/* Trust Philosophy */}
          <div className="max-w-2xl mx-auto text-center mb-24">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-4">
              Philosophy
            </h2>
            <p className="font-display text-2xl md:text-3xl text-ivory leading-snug mb-8">
              We believe clarity is a form of power. Not the power to exploit,
              but the power to understand before others react.
            </p>
            <div className="space-y-3 text-sm text-smoked">
              <p>VANTAIR does not trade for you. It helps you see.</p>
              <p>VANTAIR does not predict the future. It reads the present deeper.</p>
              <p>VANTAIR does not replace human judgment. It sharpens it.</p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/5 mb-24" />

          {/* Design Principles */}
          <div className="mb-24">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8 text-center">
              Design Principles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'Signal Over Noise',
                  desc: 'Every interface element serves intelligence. Nothing decorative without purpose.',
                },
                {
                  num: '02',
                  title: 'Calm Authority',
                  desc: 'The interface never shouts. It presents. The user decides.',
                },
                {
                  num: '03',
                  title: 'Transparent Intelligence',
                  desc: 'AI reasoning is always visible. No black boxes. No hidden logic.',
                },
              ].map((p) => (
                <div key={p.num} className="glass-panel rounded-2xl p-6">
                  <span className="text-amber/40 font-mono text-xs mb-3 block">{p.num}</span>
                  <h3 className="font-display font-semibold text-ivory mb-2">{p.title}</h3>
                  <p className="text-sm text-smoked leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-smoked mb-6">Ready to see what's hidden?</p>
            <a
              href="/#community"
              className="inline-flex px-8 py-4 bg-amber text-obsidian font-semibold rounded-xl hover:brightness-110 transition-all"
            >
              Request Access
            </a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

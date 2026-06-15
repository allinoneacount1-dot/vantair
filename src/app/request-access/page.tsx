export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

export default function RequestAccessPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-16 text-center mx-auto">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              Request Access
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              Enter the<br />
              <span className="text-gradient-amber">quiet layer.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              VANTAIR is currently in controlled access. Request your invitation
              to experience on-chain intelligence before the public launch.
            </p>
          </div>

          {/* Access Form */}
          <div className="max-w-xl mx-auto mb-24">
            <div className="glass-panel rounded-2xl p-8 md:p-10 border border-white/5">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-mono tracking-[0.15em] uppercase text-smoked/60 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory text-sm outline-none focus:border-amber/40 transition-colors placeholder:text-white/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-[0.15em] uppercase text-smoked/60 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory text-sm outline-none focus:border-amber/40 transition-colors placeholder:text-white/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-[0.15em] uppercase text-smoked/60 mb-2">
                    What describes you best?
                  </label>
                  <div className="relative">
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory text-sm outline-none focus:border-amber/40 transition-colors appearance-none">
                      <option value="" className="bg-obsidian">Select your role</option>
                      <option value="trader" className="bg-obsidian">Trader / Investor</option>
                      <option value="dao" className="bg-obsidian">DAO Operator</option>
                      <option value="treasury" className="bg-obsidian">Treasury Manager</option>
                      <option value="analyst" className="bg-obsidian">Analyst / Researcher</option>
                      <option value="builder" className="bg-obsidian">Builder / Developer</option>
                      <option value="other" className="bg-obsidian">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-[0.15em] uppercase text-smoked/60 mb-2">
                    Why do you want access?
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you're looking to understand on-chain..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory text-sm outline-none focus:border-amber/40 transition-colors placeholder:text-white/20 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-[0.15em] uppercase text-smoked/60 mb-2">
                    Wallet Address (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="0x... or Solana address"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-ivory text-sm outline-none focus:border-amber/40 transition-colors placeholder:text-white/20"
                  />
                </div>
                <button
                  type="button"
                  className="w-full px-8 py-4 bg-amber text-obsidian font-semibold rounded-xl hover:brightness-110 transition-all text-sm"
                >
                  Submit Request
                </button>
                <p className="text-xs text-smoked/40 text-center">
                  Access is granted in batches. You will receive an email when your invitation is ready.
                </p>
              </div>
            </div>
          </div>

          {/* What you get */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8 text-center">
              What You Get
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  num: '01',
                  title: 'Signal Dashboard',
                  desc: 'Real-time on-chain intelligence across Ethereum, Solana, and L2s.',
                },
                {
                  num: '02',
                  title: 'Risk Briefings',
                  desc: 'AI-generated portfolio risk assessments with actionable context.',
                },
                {
                  num: '03',
                  title: 'API Access',
                  desc: 'Structured endpoints for wallet analysis, risk scoring, and signal detection.',
                },
              ].map((item) => (
                <div key={item.num} className="glass-panel rounded-2xl p-6">
                  <span className="text-amber/40 font-mono text-xs mb-3 block">{item.num}</span>
                  <h3 className="font-display font-semibold text-ivory mb-2">{item.title}</h3>
                  <p className="text-sm text-smoked leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

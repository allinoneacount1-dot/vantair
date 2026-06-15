export const dynamic = 'force-static';

import PageLayout from '@/components/PageLayout';

const channels = [
  {
    name: 'Discord',
    desc: 'Real-time discussion with the VANTAIR community. Signal sharing, governance proposals, and builder support.',
    href: 'https://discord.gg/vantair',
    members: '2,400+',
    color: 'amber',
  },
  {
    name: 'Twitter / X',
    desc: 'Official announcements, signal briefings, and ecosystem updates.',
    href: 'https://x.com/vantair',
    members: '8,100+',
    color: 'mint',
  },
  {
    name: 'GitHub',
    desc: 'Open-source tooling, SDK contributions, and integration examples.',
    href: 'https://github.com/vantair',
    members: '340+',
    color: 'rose',
  },
  {
    name: 'Telegram',
    desc: 'Fast signal alerts and community updates.',
    href: 'https://t.me/vantair',
    members: '4,700+',
    color: 'amber',
  },
];

const colorMap: Record<string, { text: string; border: string; bg: string }> = {
  amber: { text: 'text-amber', border: 'border-amber/20', bg: 'bg-amber/10' },
  mint: { text: 'text-mint', border: 'border-mint/20', bg: 'bg-mint/10' },
  rose: { text: 'text-rose', border: 'border-rose/20', bg: 'bg-rose/10' },
};

const communityValues = [
  {
    num: '01',
    title: 'Signal Over Hype',
    desc: 'This community values insight over speculation. Share what you see, not what you hope.',
  },
  {
    num: '02',
    title: 'Constructive Challenge',
    desc: 'Disagree openly. Question signals. Pressure-test assumptions. Intelligence improves under scrutiny.',
  },
  {
    num: '03',
    title: 'Builder Mindset',
    desc: 'Come with problems, leave with solutions. Every member is a potential collaborator.',
  },
];

export default function CommunityPage() {
  return (
    <PageLayout>
      <div className="pt-32 pb-20">
        <div className="container-v">
          {/* Hero */}
          <div className="max-w-3xl mb-20 text-center mx-auto">
            <p className="text-xs font-mono tracking-[0.3em] uppercase text-amber/60 mb-4">
              Community
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-ivory leading-tight mb-6">
              The intelligence community.<br />
              <span className="text-gradient-amber">Not an audience.</span>
            </h1>
            <p className="text-lg text-smoked leading-relaxed">
              VANTAIR is built by operators, for operators. Join the people
              who read the chain before everyone else.
            </p>
          </div>

          {/* Community Channels */}
          <div className="grid md:grid-cols-2 gap-4 mb-24">
            {channels.map((ch) => {
              const colors = colorMap[ch.color];
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass-panel rounded-2xl p-8 border ${colors.border} glass-panel-hover block group`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className={`font-display font-bold text-xl ${colors.text}`}>
                      {ch.name}
                    </h3>
                    <span className="text-xs text-smoked/60 font-mono">{ch.members}</span>
                  </div>
                  <p className="text-sm text-smoked leading-relaxed mb-4">
                    {ch.desc}
                  </p>
                  <span className={`text-xs font-mono ${colors.text} opacity-60 group-hover:opacity-100 transition-opacity`}>
                    Join →
                  </span>
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/5 mb-24" />

          {/* Community Values */}
          <div className="mb-24">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-8 text-center">
              Community Principles
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {communityValues.map((v) => (
                <div key={v.num} className="glass-panel rounded-2xl p-6">
                  <span className="text-amber/40 font-mono text-xs mb-3 block">{v.num}</span>
                  <h3 className="font-display font-semibold text-ivory mb-2">{v.title}</h3>
                  <p className="text-sm text-smoked leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Governance CTA */}
          <div className="glass-panel rounded-2xl p-8 md:p-12 border border-amber/10 text-center">
            <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-amber/60 mb-4">
              Governance
            </h2>
            <p className="font-display text-2xl font-bold text-ivory mb-4">
              Your voice shapes the protocol.
            </p>
            <p className="text-smoked max-w-xl mx-auto leading-relaxed mb-8">
              VANTAIR governance is community-driven. Propose changes, vote on signal
              priorities, and help define how intelligence is shared across the ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://discord.gg/vantair"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-4 bg-amber text-obsidian font-semibold rounded-xl hover:brightness-110 transition-all"
              >
                Join the Discussion
              </a>
              <a
                href="/about"
                className="inline-flex px-8 py-4 border border-white/10 text-ivory font-semibold rounded-xl hover:bg-white/5 transition-all"
              >
                Learn Our Philosophy
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

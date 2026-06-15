'use client';

import { useState, type ComponentType } from 'react';
import GlassCard from '../ui/GlassCard';
import { UserIcon, DAOIcon, TreasuryIcon, ChartIcon, GearIcon, WrenchIcon } from '../ui/Icons';

type Segment = {
  id: string;
  title: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  content: string;
};

const segments: Segment[] = [
  {
    id: 'individual',
    title: 'Individual Holders',
    icon: UserIcon,
    content: 'Understand exposure, wallet behavior, and risk shifts. Know when your portfolio concentration drifts outside your comfort zone.',
  },
  {
    id: 'dao',
    title: 'DAO Operators',
    icon: DAOIcon,
    content: 'Read governance activity and treasury movement. Detect unusual voting patterns before proposals pass.',
  },
  {
    id: 'treasury',
    title: 'Treasury Managers',
    icon: TreasuryIcon,
    content: 'Monitor concentration, volatility, and protocol exposure. Structure diversified positions with real-time context.',
  },
  {
    id: 'analysts',
    title: 'Analysts',
    icon: ChartIcon,
    content: 'Turn on-chain movement into structured research. Build reports powered by AI-detected patterns.',
  },
  {
    id: 'protocol',
    title: 'Protocol Teams',
    icon: GearIcon,
    content: 'Understand user behavior, liquidity, and ecosystem health. See what your users are doing before they tell you.',
  },
  {
    id: 'builders',
    title: 'Builders',
    icon: WrenchIcon,
    content: 'Use intelligence APIs to build context-aware Web3 products. Integrate VANTAIR signals directly into your dApp.',
  },
];

export default function UseCasesSection() {
  const [active, setActive] = useState('individual');
  const current = segments.find((s) => s.id === active)!;

  return (
    <section className="section-pad relative bg-charcoal/20">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            Use Cases
          </span>
        </div>

        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-4">
            Built for people who cannot afford to miss the signal.
          </h2>
        </div>

        {/* Segment switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {segments.map((seg) => (
            <button
              key={seg.id}
              onClick={() => setActive(seg.id)}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${active === seg.id
                  ? 'bg-amber/10 text-amber border border-amber/30'
                  : 'text-smoked hover:text-ivory hover:bg-white/5 border border-transparent'
                }
              `}
            >
              {seg.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="glass-panel rounded-2xl p-8 md:p-12 border border-white/5">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-amber">
              <current.icon size={32} />
            </span>
            <h3 className="font-display text-2xl font-bold text-ivory">
              {current.title}
            </h3>
          </div>
          <p className="text-lg text-smoked leading-relaxed max-w-2xl">
            {current.content}
          </p>
        </div>
      </div>
    </section>
  );
}

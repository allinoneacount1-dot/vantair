'use client';

import { useState } from 'react';

const phases = [
  {
    id: 'I',
    title: 'Signal',
    status: 'active',
    statusLabel: 'In Progress',
    color: 'amber',
    items: [
      'AI briefing system',
      'Wallet intelligence core',
      'Risk summary engine',
      'Multi-chain data ingestion',
      'Natural language query interface',
    ],
  },
  {
    id: 'II',
    title: 'Context',
    status: 'upcoming',
    statusLabel: 'Coming Soon',
    color: 'mint',
    items: [
      'Multi-chain context graph',
      'Governance signal detection',
      'Protocol memory layer',
      'Behavioral pattern recognition',
      'Cross-protocol relationship mapping',
    ],
  },
  {
    id: 'III',
    title: 'Action',
    status: 'upcoming',
    statusLabel: 'Coming Soon',
    color: 'mint',
    items: [
      'Guided execution workflows',
      'Automation alerts',
      'Ecosystem integrations',
      'User-defined boundaries',
      'Strategy templates',
    ],
  },
  {
    id: 'IV',
    title: 'Autonomy',
    status: 'research',
    statusLabel: 'Research',
    color: 'rose',
    items: [
      'User-defined autonomous strategy agents',
      'Programmable intelligence workflows',
      'DAO treasury automation',
      'Multi-agent coordination',
      'Adaptive risk management',
    ],
  },
];

const colorMap = {
  amber: { dot: 'bg-amber', text: 'text-amber', border: 'border-amber/30', bg: 'bg-amber/10', status: 'text-amber/80' },
  mint: { dot: 'bg-mint', text: 'text-mint', border: 'border-mint/30', bg: 'bg-mint/10', status: 'text-mint/80' },
  rose: { dot: 'bg-rose', text: 'text-rose', border: 'border-rose/30', bg: 'bg-rose/10', status: 'text-rose/80' },
};

export default function RoadmapSection() {
  const [expanded, setExpanded] = useState<string | null>('I');

  return (
    <section className="section-pad relative">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            Roadmap
          </span>
        </div>

        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-4">
            A mission log for autonomous intelligence.
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-px" />

          <div className="space-y-8">
            {phases.map((phase, index) => {
              const isExpanded = expanded === phase.id;
              const colors = colorMap[phase.color as keyof typeof colorMap];
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={phase.id}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                    <div
                      className={`w-4 h-4 rounded-full ${colors.dot} border-2 border-obsidian ${
                        phase.status === 'active' ? 'animate-pulse' : ''
                      }`}
                      style={phase.status === 'active' ? { boxShadow: `0 0 12px rgba(255,176,0,0.4)` } : {}}
                    />
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-0' : 'md:pl-0'}`}>
                    <button
                      onClick={() => setExpanded(isExpanded ? null : phase.id)}
                      className={`w-full text-left glass-panel rounded-2xl p-6 border ${colors.border} glass-panel-hover transition-all duration-300`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className={`text-2xl font-display font-bold ${colors.text}`}>
                            {phase.id}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-ivory">
                            {phase.title}
                          </h3>
                        </div>
                        <span className={`text-xs font-mono ${colors.status} ${colors.bg} px-3 py-1 rounded-full`}>
                          {phase.statusLabel}
                        </span>
                      </div>

                      {isExpanded && (
                        <ul className="space-y-2 mt-4 pt-4 border-t border-white/5">
                          {phase.items.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-smoked">
                              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

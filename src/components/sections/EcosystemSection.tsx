'use client';

import { useState } from 'react';
import GlassCard from '../ui/GlassCard';

const nodes = [
  { id: 'wallet', label: 'Wallet Intelligence', x: 20, y: 30, color: 'amber', desc: 'Track wallet behavior, exposure shifts, and risk changes across chains.' },
  { id: 'dao', label: 'DAO Intelligence', x: 75, y: 25, color: 'mint', desc: 'Read governance activity, proposal impact, and treasury movement.' },
  { id: 'treasury', label: 'Treasury Monitoring', x: 50, y: 55, color: 'amber', desc: 'Monitor concentration, volatility, and protocol exposure.' },
  { id: 'risk', label: 'Risk Analysis', x: 80, y: 65, color: 'rose', desc: 'Detect anomalies and behavioral changes before they cascade.' },
  { id: 'portfolio', label: 'Portfolio Context', x: 25, y: 70, color: 'mint', desc: 'Understand exposure, correlations, and hidden dependencies.' },
  { id: 'api', label: 'Developer API', x: 60, y: 15, color: 'amber', desc: 'Build context-aware products on top of VANTAIR intelligence.' },
  { id: 'signal', label: 'Signal Network', x: 35, y: 50, color: 'rose', desc: 'Share and receive structured intelligence across operators.' },
];

const colorClasses = {
  amber: { dot: 'bg-amber', text: 'text-amber', glow: 'rgba(255,176,0,0.3)' },
  mint: { dot: 'bg-mint', text: 'text-mint', glow: 'rgba(124,255,212,0.3)' },
  rose: { dot: 'bg-rose', text: 'text-rose', glow: 'rgba(255,77,141,0.3)' },
};

export default function EcosystemSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const active = nodes.find((n) => n.id === activeNode);

  return (
    <section className="section-pad relative">
      <div className="container-v">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-amber/40" />
          <span className="text-xs font-mono tracking-[0.25em] uppercase text-amber/60">
            Ecosystem
          </span>
        </div>

        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory leading-tight mb-4">
            One intelligence layer. Many surfaces of value.
          </h2>
        </div>

        {/* Constellation map */}
        <div className="glass-panel rounded-2xl p-6 md:p-10 border border-white/5">
          <div className="relative h-80 md:h-96">
            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {nodes.map((node, i) =>
                nodes.slice(i + 1).map((other) => {
                  const isActive = activeNode === node.id || activeNode === other.id;
                  return (
                    <line
                      key={`${node.id}-${other.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={other.x}
                      y2={other.y}
                      stroke={isActive ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.04)'}
                      strokeWidth={isActive ? '0.3' : '0.15'}
                      strokeDasharray={isActive ? 'none' : '1 1'}
                    />
                  );
                })
              )}
            </svg>

            {/* Nodes */}
            {nodes.map((node) => {
              const isActive = activeNode === node.id;
              const colors = colorClasses[node.color as keyof typeof colorClasses];
              return (
                <button
                  key={node.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  onClick={() => setActiveNode(isActive ? null : node.id)}
                >
                  <div
                    className={`
                      w-3 h-3 rounded-full transition-all duration-300
                      ${colors.dot}
                      ${isActive ? 'scale-150 shadow-lg' : 'group-hover:scale-125'}
                    `}
                    style={isActive ? { boxShadow: `0 0 12px ${colors.glow}` } : {}}
                  />
                  <span
                    className={`
                      absolute top-4 left-1/2 -translate-x-1/2 text-xs font-mono whitespace-nowrap
                      transition-opacity duration-200
                      ${isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-80'}
                    `}
                  >
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          {active && (
            <div className="mt-6 pt-6 border-t border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-2 h-2 rounded-full ${colorClasses[active.color as keyof typeof colorClasses].dot}`} />
                <h3 className={`font-display font-semibold ${colorClasses[active.color as keyof typeof colorClasses].text}`}>
                  {active.label}
                </h3>
              </div>
              <p className="text-sm text-smoked">{active.desc}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
